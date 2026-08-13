import { useEffect, useMemo, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import TopNavBar from '../components/TopNavBar'
import Footer from '../components/Footer'
import { notifyThemeChange, resolveDark, SETTINGS_KEY, type ThemeMode } from '../theme/settings'
import { useLanguage, type Lang } from '../i18n/LanguageContext'
import './organizer-workspace.css'

type Section = 'dashboard' | 'profile' | 'settings'
type ProfileTab = 'personal' | 'organization'
type MetricId = 'events' | 'tickets' | 'attendees' | 'checkins'
type MetricRangeKey = '7' | '30' | '90' | '180' | '365' | 'all'

const METRIC_RANGES: MetricRangeKey[] = ['7', '30', '90', '180', '365', 'all']

const METRIC_COLORS: Record<MetricId, string> = {
  events: '#7C3AED',
  tickets: '#10b981',
  attendees: '#8B5CF6',
  checkins: '#F97316',
}

const INPUT =
  'mt-2 w-full h-12 rounded-lg border border-outline-variant bg-surface px-4 font-body-md text-body-md text-on-surface outline-none transition focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-outline'

const BTN_PRIMARY =
  'inline-flex h-12 items-center justify-center rounded-xl bg-primary px-5 font-label-md text-label-md text-on-primary transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-50'

const BTN_SECONDARY =
  'inline-flex h-12 items-center justify-center rounded-xl border border-outline-variant bg-surface-lowest px-5 font-label-md text-label-md text-on-surface transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-0.5 disabled:opacity-50'

type StatCard = {
  label: string
  value: string
  change?: string
  icon: string
  iconBg: string
  iconColor: string
}

function StatCardView({ stat }: { stat: StatCard }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-outline-variant bg-surface-lowest p-6 shadow-glow">
      <div className="mb-4 flex items-start justify-between">
        <div className={`rounded-lg p-2 ${stat.iconBg} ${stat.iconColor}`}>
          <span className="material-symbols-outlined">{stat.icon}</span>
        </div>
        {stat.change ? (
          <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-sm font-semibold text-emerald-600">
            <span className="material-symbols-outlined text-[14px]">arrow_upward</span> {stat.change}
          </span>
        ) : null}
      </div>
      <div>
        <p className="mb-1 font-label-sm text-label-sm uppercase tracking-[0.15em] text-on-surface-variant">{stat.label}</p>
        <p className="font-headline-md text-headline-md text-on-surface">{stat.value}</p>
      </div>
    </div>
  )
}

function Panel({
  title,
  padded = false,
  children,
}: {
  title?: string
  padded?: boolean
  children: React.ReactNode
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-outline-variant bg-surface-lowest shadow-glow">
      {title ? (
        <div className="flex items-center justify-between gap-4 border-b border-outline-variant p-6">
          <h2 className="font-headline-md text-headline-md text-on-surface">{title}</h2>
        </div>
      ) : null}
      <div className={padded ? 'p-6' : ''}>{children}</div>
    </section>
  )
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
      <span className="material-symbols-outlined text-[40px] text-slate-400">search_off</span>
      <p className="text-sm leading-6 text-slate-500">{message}</p>
    </div>
  )
}

type ProfileData = {
  fullName: string
  email: string
  phone: string
  address: string
  avatarUrl: string
  orgName: string
  orgEmail: string
  orgPhone: string
  orgAddress: string
  orgLogoUrl: string
}

type AppSettings = {
  theme: ThemeMode
  notifyEmail: boolean
  notifyPush: boolean
  notifyMarketing: boolean
  twoFactor: boolean
}

const STORAGE_KEY = 'meetpoint-mee6-profile'
const MAX_IMAGE_BYTES = 200 * 1024

const defaultProfile: ProfileData = {
  fullName: '',
  email: 'user@example.com',
  phone: '',
  address: '',
  avatarUrl: '',
  orgName: 'MeetPoint',
  orgEmail: 'org@example.com',
  orgPhone: '',
  orgAddress: '',
  orgLogoUrl: '',
}

const defaultSettings: AppSettings = {
  theme: 'light',
  notifyEmail: true,
  notifyPush: false,
  notifyMarketing: false,
  twoFactor: false,
}

function loadProfile(): ProfileData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultProfile
    return { ...defaultProfile, ...JSON.parse(raw) }
  } catch {
    return defaultProfile
  }
}

function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return defaultSettings
    return { ...defaultSettings, ...JSON.parse(raw) }
  } catch {
    return defaultSettings
  }
}

function initials(name: string, email: string) {
  if (name.trim()) {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? '')
      .join('')
  }
  return (email || 'US').slice(0, 2).toUpperCase()
}

function readImageAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (file.size > MAX_IMAGE_BYTES) {
      reject(new Error('too-large'))
      return
    }
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('read-failed'))
    reader.readAsDataURL(file)
  })
}

function OrganizerWorkspaceContent() {
  const location = useLocation()
  const navigate = useNavigate()
  const section: Section = location.pathname.includes('settings')
    ? 'settings'
    : location.pathname.includes('profile')
      ? 'profile'
      : 'dashboard'

  const { lang, setLang, organizer: c } = useLanguage()
  const [settings, setSettings] = useState<AppSettings>(loadSettings)
  const [baseline, setBaseline] = useState<ProfileData>(loadProfile)
  const [profile, setProfile] = useState<ProfileData>(baseline)
  const [profileTab, setProfileTab] = useState<ProfileTab>('personal')
  const [toast, setToast] = useState('')
  const [fieldError, setFieldError] = useState('')
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '', confirm: '' })
  const [isDark, setIsDark] = useState(() => resolveDark(loadSettings().theme))
  const [metricId, setMetricId] = useState<MetricId | null>(null)
  const [metricRange, setMetricRange] = useState<MetricRangeKey>('30')

  const dirty = useMemo(() => JSON.stringify(profile) !== JSON.stringify(baseline), [profile, baseline])

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    setIsDark(resolveDark(settings.theme))
    notifyThemeChange()
  }, [settings])

  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(''), 2200)
    return () => window.clearTimeout(id)
  }, [toast])

  useEffect(() => {
    if (!metricId) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMetricId(null)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [metricId])

  const metrics: {
    id: MetricId
    label: string
    icon: string
    color: string
    iconBg: string
    iconColor: string
  }[] = [
    {
      id: 'events',
      label: c.activeEvents,
      icon: 'calendar_month',
      color: METRIC_COLORS.events,
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-600',
    },
    {
      id: 'tickets',
      label: c.ticketsSold,
      icon: 'confirmation_number',
      color: METRIC_COLORS.tickets,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      id: 'attendees',
      label: c.attendees,
      icon: 'group',
      color: METRIC_COLORS.attendees,
      iconBg: 'bg-violet-50',
      iconColor: 'text-violet-600',
    },
    {
      id: 'checkins',
      label: c.todayCheckins,
      icon: 'qr_code_2',
      color: METRIC_COLORS.checkins,
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
  ]

  const selectedMetric = metrics.find((m) => m.id === metricId) ?? null

  function rangeLabel(range: MetricRangeKey) {
    switch (range) {
      case '7':
        return c.metricRange7
      case '30':
        return c.metricRange30
      case '90':
        return c.metricRange90
      case '180':
        return c.metricRange180
      case '365':
        return c.metricRange365
      case 'all':
        return c.metricRangeAll
    }
  }

  function openMetric(id: MetricId) {
    setMetricRange('30')
    setMetricId(id)
  }

  function patchSettings(patch: Partial<AppSettings>) {
    setSettings((prev) => ({ ...prev, ...patch }))
  }

  function saveProfile(event: FormEvent) {
    event.preventDefault()
    if (!profile.fullName.trim()) {
      setFieldError(c.nameRequired)
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
      setFieldError(c.emailRequired)
      return
    }
    if (profile.phone && !/^[+\d\s()-]{7,20}$/.test(profile.phone.trim())) {
      setFieldError(c.phoneInvalid)
      return
    }
    if (profile.orgPhone && !/^[+\d\s()-]{7,20}$/.test(profile.orgPhone.trim())) {
      setFieldError(c.phoneInvalid)
      return
    }
    setFieldError('')
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
    setBaseline(profile)
    setToast(c.saved)
  }

  function discard() {
    setProfile(baseline)
    setFieldError('')
    setToast(c.discarded)
  }

  async function onImagePick(
    event: ChangeEvent<HTMLInputElement>,
    field: 'avatarUrl' | 'orgLogoUrl',
  ) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      const dataUrl = await readImageAsDataUrl(file)
      setProfile((prev) => ({ ...prev, [field]: dataUrl }))
      setFieldError('')
    } catch {
      setFieldError(c.imageTooLarge)
    }
  }

  function savePassword(event: FormEvent) {
    event.preventDefault()
    if (!passwordForm.current || !passwordForm.next) {
      setToast(c.passwordRequired)
      return
    }
    if (passwordForm.next.length < 8) {
      setToast(c.passwordTooShort)
      return
    }
    if (passwordForm.next !== passwordForm.confirm) {
      setToast(c.passwordMismatch)
      return
    }
    setPasswordForm({ current: '', next: '', confirm: '' })
    setToast(c.passwordUpdated)
  }

  function exportProfile() {
    const blob = new Blob([JSON.stringify({ profile: baseline, settings, lang }, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'meetpoint-profile-export.json'
    a.click()
    URL.revokeObjectURL(url)
    setToast(c.exportDone)
  }

  function deleteAccount() {
    if (!window.confirm(c.deleteConfirm)) return
    setToast(c.deleteDone)
  }

  const inputClass = INPUT
  const labelClass = 'block font-label-md text-label-md text-on-surface'
  const btnPrimary = BTN_PRIMARY
  const btnSecondary = BTN_SECONDARY
  const navLinkClass = (isActive: boolean) =>
    isActive
      ? 'flex items-center gap-3 rounded-xl bg-primary/10 px-3 py-2.5 font-label-md text-label-md font-semibold text-primary transition-colors'
      : 'flex items-center gap-3 rounded-xl px-3 py-2.5 font-label-md text-label-md text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary'
  const themeBtn = (mode: ThemeMode) =>
    `rounded-xl border px-4 py-3 font-label-md text-label-md transition-all duration-300 ${
      settings.theme === mode
        ? 'border-primary bg-primary/10 text-primary'
        : 'border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary'
    }`

  const heroTitle =
    section === 'dashboard' ? c.overview : section === 'profile' ? c.profileTitle : c.settingsTitle
  const heroSubtitle =
    section === 'dashboard'
      ? `${c.overviewDesc} ${c.metricsWaiting}`
      : section === 'profile'
        ? c.profileDesc
        : c.settingsDesc

  function WorkspaceNav({ onNavigate }: { onNavigate?: () => void }) {
    return (
      <>
        <NavLink to="/organizer" end onClick={onNavigate} className={({ isActive }) => navLinkClass(isActive)}>
          {({ isActive }) => (
            <>
              <span
                className="material-symbols-outlined text-[20px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                dashboard
              </span>
              {c.overview}
            </>
          )}
        </NavLink>
        <NavLink to="/organizer/profile" onClick={onNavigate} className={({ isActive }) => navLinkClass(isActive)}>
          {({ isActive }) => (
            <>
              <span
                className="material-symbols-outlined text-[20px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                person
              </span>
              {c.profile}
            </>
          )}
        </NavLink>
        <NavLink to="/organizer/settings" onClick={onNavigate} className={({ isActive }) => navLinkClass(isActive)}>
          {({ isActive }) => (
            <>
              <span
                className="material-symbols-outlined text-[20px]"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                settings
              </span>
              {c.settings}
            </>
          )}
        </NavLink>
      </>
    )
  }


  function ImageSlot({
    label,
    url,
    field,
    fallback,
  }: {
    label: string
    url: string
    field: 'avatarUrl' | 'orgLogoUrl'
    fallback: string
  }) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        {url ? (
          <img src={url} alt="" className="h-16 w-16 rounded-2xl border border-violet-200 object-cover" />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-200 bg-slate-100 font-display text-headline-md text-violet-600">
            {fallback}
          </div>
        )}
        <div className="space-y-stack-sm">
          <p className="font-label-md text-label-md text-slate-900">{label}</p>
          <div className="flex flex-wrap gap-stack-sm">
            <label className={`${BTN_SECONDARY} !h-9 cursor-pointer !px-3`}>
              {c.uploadPhoto}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => void onImagePick(e, field)}
              />
            </label>
            {url ? (
              <button
                type="button"
                onClick={() => setProfile((prev) => ({ ...prev, [field]: '' }))}
                className="h-9 rounded-lg border border-slate-200 px-3 font-label-md text-label-md text-slate-500"
              >
                {c.removePhoto}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    )
  }

  function ToggleRow({
    label,
    checked,
    onChange,
  }: {
    label: string
    checked: boolean
    onChange: (v: boolean) => void
  }) {
    return (
      <label className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3">
        <span className="font-label-md text-label-md text-slate-900">{label}</span>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="h-4 w-4 accent-violet-600"
        />
      </label>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <TopNavBar />

      <main className="flex w-full flex-1 flex-col">
        <section className="relative flex w-full flex-col items-center overflow-hidden bg-surface-container-low px-margin-mobile pb-stack-lg pt-stack-xl md:px-margin-desktop">
          <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-50" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative z-10 w-full max-w-container-max space-y-stack-md">
            <div>
              <p className="font-label-sm text-label-sm uppercase tracking-wider text-primary">{c.workspace}</p>
              <h1 className="mt-1 font-headline-lg text-headline-lg text-on-surface">{heroTitle}</h1>
              <p className="mt-1 max-w-2xl font-body-md text-body-md text-on-surface-variant">{heroSubtitle}</p>
            </div>
            <nav className="flex flex-wrap gap-2 lg:hidden">
              <WorkspaceNav />
            </nav>
          </div>
        </section>

        <div className="mx-auto grid w-full max-w-container-max flex-1 grid-cols-1 items-start gap-gutter px-margin-mobile py-stack-lg md:px-margin-desktop lg:grid-cols-[280px_1fr]">
          <aside className="sticky top-24 hidden flex-col gap-stack-md rounded-2xl border border-outline-variant bg-surface-lowest p-6 shadow-glow lg:flex">
            <nav className="flex flex-col gap-1">
              <WorkspaceNav />
            </nav>
            <div className="mt-auto space-y-2 border-t border-outline-variant/60 pt-stack-md">
              <div className="rounded-xl border border-outline-variant bg-surface-container-low px-3 py-2.5">
                <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">{c.workspace}</p>
                <p className="mt-1 truncate font-label-md text-label-md text-on-surface">{profile.orgName || 'MeetPoint'}</p>
                <p className="mt-1 text-xs font-semibold text-emerald-600">{c.demoMode}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/')}
                className={`${navLinkClass(false)} w-full text-left`}
              >
                <span className="material-symbols-outlined text-[20px]">home</span>
                {c.signOut}
              </button>
            </div>
          </aside>

          <div className="min-w-0 space-y-stack-lg">
            <div className="rounded-2xl border border-outline-variant bg-surface-container-low px-4 py-3 font-body-sm text-body-sm text-on-surface-variant">
              {c.demoBanner}
            </div>

            {section === 'dashboard' && (
              <div className="space-y-stack-xl">
                <div className="flex flex-wrap items-center justify-end gap-3">
                  <Link to="/organizer/profile" className={`${BTN_PRIMARY} gap-2`}>
                    {c.goToProfile}
                    <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
                  </Link>
                  <Link to="/organizer/settings" className={BTN_SECONDARY}>
                    {c.settings}
                  </Link>
                </div>

                <section className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-4">
                  {metrics.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => openMetric(m.id)}
                      aria-label={c.openMetric}
                      className="interactive-card w-full text-left"
                    >
                      <StatCardView
                        stat={{
                          label: m.label,
                          value: '0',
                          icon: m.icon,
                          iconBg: m.iconBg,
                          iconColor: m.iconColor,
                        }}
                      />
                    </button>
                  ))}
                </section>

                <Panel title={c.recentActivity}>
                  <EmptyState message={c.activityEmpty} />
                </Panel>
              </div>
            )}

            {section === 'profile' && (
              <form id="organizer-profile-form" onSubmit={saveProfile} className="space-y-stack-xl pb-28">
                <Panel padded>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    {profile.avatarUrl ? (
                      <img
                        src={profile.avatarUrl}
                        alt=""
                        className="h-16 w-16 rounded-2xl border border-violet-200 object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-200 bg-slate-100 font-display text-headline-md text-violet-600">
                        {initials(profile.fullName, profile.email)}
                      </div>
                    )}
                    <div>
                      <h2 className="font-display text-headline-md text-slate-900">{profile.fullName || c.unnamed}</h2>
                      <p className="text-body-sm text-slate-500">{profile.email}</p>
                    </div>
                  </div>
                </Panel>

                <div className="grid gap-stack-sm sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setProfileTab('personal')}
                    className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-colors ${
                      profileTab === 'personal'
                        ? 'border-violet-300 bg-slate-100'
                        : 'border-slate-200 bg-white hover:border-violet-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-violet-600">
                      <span className="material-symbols-outlined">person</span>
                    </span>
                    <span>
                      <span className="block font-label-md text-label-md text-slate-900">{c.tabPersonal}</span>
                      <span className="block font-label-sm text-label-sm text-slate-500">{c.tabPersonalSub}</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfileTab('organization')}
                    className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 text-left transition-colors ${
                      profileTab === 'organization'
                        ? 'border-violet-300 bg-slate-100'
                        : 'border-slate-200 bg-white hover:border-violet-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-violet-600">
                      <span className="material-symbols-outlined">apartment</span>
                    </span>
                    <span>
                      <span className="block font-label-md text-label-md text-slate-900">{c.tabOrg}</span>
                      <span className="block font-label-sm text-label-sm text-slate-500">{c.tabOrgSub}</span>
                    </span>
                  </button>
                </div>

                <Panel padded>
                  {profileTab === 'personal' ? (
                    <div className="space-y-stack-md">
                      <div>
                        <h3 className="font-display text-headline-md text-slate-900">{c.personalTitle}</h3>
                        <p className="mt-stack-xs text-body-sm text-slate-500">{c.personalDesc}</p>
                      </div>
                      <ImageSlot
                        label={c.avatar}
                        url={profile.avatarUrl}
                        field="avatarUrl"
                        fallback={initials(profile.fullName, profile.email)}
                      />
                      <label className={labelClass}>
                        {c.fullName} <span className="text-violet-600">*</span>
                        <input
                          className={inputClass}
                          value={profile.fullName}
                          onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                          placeholder={c.fullName}
                        />
                      </label>
                      <label className={labelClass}>
                        {c.email} <span className="text-violet-600">*</span>
                        <input
                          className={inputClass}
                          type="email"
                          value={profile.email}
                          onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        />
                      </label>
                      <label className={labelClass}>
                        {c.phone}
                        <input
                          className={inputClass}
                          value={profile.phone}
                          onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                          placeholder={c.phone}
                        />
                      </label>
                      <label className={labelClass}>
                        {c.address}
                        <textarea
                          className={`${inputClass} h-24 resize-y py-2`}
                          value={profile.address}
                          onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                          placeholder={c.address}
                          rows={3}
                        />
                      </label>
                    </div>
                  ) : (
                    <div className="space-y-stack-md">
                      <div>
                        <h3 className="font-display text-headline-md text-slate-900">{c.orgTitle}</h3>
                        <p className="mt-stack-xs text-body-sm text-slate-500">{c.orgDesc}</p>
                      </div>
                      <ImageSlot
                        label={c.orgLogo}
                        url={profile.orgLogoUrl}
                        field="orgLogoUrl"
                        fallback={(profile.orgName || 'MP').slice(0, 2).toUpperCase()}
                      />
                      <label className={labelClass}>
                        {c.orgName}
                        <input
                          className={inputClass}
                          value={profile.orgName}
                          onChange={(e) => setProfile({ ...profile, orgName: e.target.value })}
                        />
                      </label>
                      <label className={labelClass}>
                        {c.orgEmail}
                        <input
                          className={inputClass}
                          type="email"
                          value={profile.orgEmail}
                          onChange={(e) => setProfile({ ...profile, orgEmail: e.target.value })}
                        />
                      </label>
                      <label className={labelClass}>
                        {c.orgPhone}
                        <input
                          className={inputClass}
                          value={profile.orgPhone}
                          onChange={(e) => setProfile({ ...profile, orgPhone: e.target.value })}
                        />
                      </label>
                      <label className={labelClass}>
                        {c.orgAddress}
                        <textarea
                          className={`${inputClass} h-24 resize-y py-2`}
                          value={profile.orgAddress}
                          onChange={(e) => setProfile({ ...profile, orgAddress: e.target.value })}
                          placeholder={c.orgAddress}
                          rows={3}
                        />
                      </label>
                    </div>
                  )}
                  {fieldError ? (
                    <p className="mt-stack-md rounded-lg bg-error-container px-3 py-2 text-body-sm font-medium text-on-error-container">
                      {fieldError}
                    </p>
                  ) : null}
                </Panel>
              </form>
            )}

            {section === 'settings' && (
              <div className="space-y-stack-xl">
                <Panel title={c.language} padded>
                  <select
                    className={`${inputClass} max-w-md`}
                    value={lang}
                    onChange={(e) => setLang(e.target.value as Lang)}
                  >
                    <option value="tr">Türkçe</option>
                    <option value="en">English</option>
                  </select>
                </Panel>

                <Panel title={c.theme} padded>
                  <div className="flex flex-wrap gap-stack-sm">
                    <button type="button" onClick={() => patchSettings({ theme: 'light' })} className={themeBtn('light')}>
                      {c.light}
                    </button>
                    <button type="button" onClick={() => patchSettings({ theme: 'dark' })} className={themeBtn('dark')}>
                      {c.dark}
                    </button>
                    <button type="button" onClick={() => patchSettings({ theme: 'system' })} className={themeBtn('system')}>
                      {c.system}
                    </button>
                  </div>
                </Panel>

                <Panel title={c.notifications} padded>
                  <div className="space-y-stack-md">
                    <ToggleRow
                      label={c.notifyEmail}
                      checked={settings.notifyEmail}
                      onChange={(v) => patchSettings({ notifyEmail: v })}
                    />
                    <ToggleRow
                      label={c.notifyPush}
                      checked={settings.notifyPush}
                      onChange={(v) => patchSettings({ notifyPush: v })}
                    />
                    <ToggleRow
                      label={c.notifyMarketing}
                      checked={settings.notifyMarketing}
                      onChange={(v) => patchSettings({ notifyMarketing: v })}
                    />
                  </div>
                </Panel>

                <Panel title={c.security} padded>
                  <p className="mb-stack-md text-body-sm text-slate-500">{c.changePassword}</p>
                  <form onSubmit={savePassword} className="grid max-w-md gap-stack-md">
                    <label className={labelClass}>
                      {c.currentPassword}
                      <input
                        className={inputClass}
                        type="password"
                        autoComplete="current-password"
                        value={passwordForm.current}
                        onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
                      />
                    </label>
                    <label className={labelClass}>
                      {c.newPassword}
                      <input
                        className={inputClass}
                        type="password"
                        autoComplete="new-password"
                        value={passwordForm.next}
                        onChange={(e) => setPasswordForm({ ...passwordForm, next: e.target.value })}
                      />
                    </label>
                    <label className={labelClass}>
                      {c.confirmPassword}
                      <input
                        className={inputClass}
                        type="password"
                        autoComplete="new-password"
                        value={passwordForm.confirm}
                        onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
                      />
                    </label>
                    <button type="submit" className={`${btnPrimary} w-fit`}>
                      {c.savePassword}
                    </button>
                  </form>
                  <div className="mt-stack-md">
                    <ToggleRow
                      label={`${c.twoFactor} — ${c.twoFactorHint}`}
                      checked={settings.twoFactor}
                      onChange={(v) => patchSettings({ twoFactor: v })}
                    />
                  </div>
                </Panel>

                <Panel title={c.privacy} padded>
                  <div className="flex flex-wrap gap-stack-sm">
                    <button type="button" onClick={exportProfile} className={btnSecondary}>
                      {c.exportData}
                    </button>
                    <button
                      type="button"
                      onClick={deleteAccount}
                      className="h-12 rounded-xl border border-red-200 bg-red-50 px-5 text-sm font-semibold text-red-600 transition-all duration-300 hover:bg-red-100"
                    >
                      {c.deleteAccount}
                    </button>
                  </div>
                </Panel>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />

      {toast ? (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-modal">
          {toast}
        </div>
      ) : null}

      {section === 'profile' && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="fixed z-[60] px-4 md:px-10"
              style={{ left: 0, right: 0, bottom: 16 }}
            >
              <div className="mx-auto w-full max-w-container-max lg:ml-[16rem]">
                <div
                  className={`flex flex-col items-stretch gap-3 rounded-2xl border p-4 shadow-lg sm:flex-row sm:items-center sm:justify-end sm:gap-4 sm:px-5 ${
                    isDark
                      ? 'border-slate-700 bg-slate-800 shadow-black/20'
                      : 'border-slate-200 bg-white shadow-[0_15px_45px_rgba(15,23,42,0.08)]'
                  }`}
                >
                  <p
                    className={`order-2 text-center text-sm sm:order-1 sm:mr-auto sm:text-left ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {dirty ? c.unsaved : c.noChanges}
                  </p>
                  <div className="order-1 flex justify-end gap-3 sm:order-2">
                    <button
                      type="button"
                      disabled={!dirty}
                      onClick={discard}
                      className={
                        isDark
                          ? 'inline-flex h-12 items-center justify-center rounded-xl border border-slate-600 bg-slate-700 px-5 text-sm font-semibold text-slate-200 transition-all duration-300 hover:border-violet-400 hover:text-violet-400 disabled:opacity-50'
                          : btnSecondary
                      }
                    >
                      {c.discard}
                    </button>
                    <button
                      type="submit"
                      form="organizer-profile-form"
                      disabled={!dirty}
                      className={btnPrimary}
                    >
                      {c.update}
                    </button>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}

      {selectedMetric ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4 sm:p-6">
          <button
            type="button"
            aria-label={c.metricModalClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
            onClick={() => setMetricId(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative z-[101] my-auto flex w-full max-w-3xl max-h-[min(90vh,52rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-modal"
          >
            <header className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
              <div className="flex min-w-0 items-start gap-3">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${selectedMetric.iconBg} ${selectedMetric.iconColor}`}>
                  <span className="material-symbols-outlined">{selectedMetric.icon}</span>
                </span>
                <div className="min-w-0">
                  <p className="font-label-sm text-label-sm uppercase tracking-wider text-violet-600">{rangeLabel(metricRange)}</p>
                  <h2 className="truncate font-display text-headline-md text-slate-900">{selectedMetric.label}</h2>
                  <p className="mt-stack-xs text-body-sm text-slate-500">{c.metricsWaiting}</p>
                </div>
              </div>
              <button
                type="button"
                aria-label={c.metricModalClose}
                onClick={() => setMetricId(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className="border-b border-slate-200 px-5 py-3 sm:px-6">
                <p className="text-sm font-medium">{c.metricRangeLabel}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {METRIC_RANGES.map((range) => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => setMetricRange(range)}
                      className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                        metricRange === range
                          ? 'border-violet-600 bg-violet-100 text-violet-600'
                          : 'border-slate-200 text-slate-500 hover:border-violet-300'
                      }`}
                    >
                      {rangeLabel(range)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 border-b border-slate-200 px-5 py-4 sm:grid-cols-3 sm:px-6">
                <div className="rounded-xl border border-violet-100 bg-slate-100/70 px-3 py-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">{c.metricModalSnapshot}</p>
                  <p className="mt-1 text-xl font-semibold tracking-tight">0</p>
                </div>
                <div className="rounded-xl border border-slate-200 px-3 py-2.5 sm:col-span-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {c.metricModalRangeTotal} — {rangeLabel(metricRange)}
                  </p>
                  <p className="mt-1 text-xl font-semibold tracking-tight">0</p>
                </div>
              </div>

              <div className="relative flex h-[14rem] w-full items-center justify-center px-6 py-3 sm:h-[18rem] sm:px-4 sm:py-4">
                <p className="text-center text-sm text-slate-500">{c.metricModalEmpty}</p>
              </div>
            </div>

            <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 px-5 py-3 sm:px-6">
              <p className="font-label-sm text-label-sm text-slate-500">{c.metricModalHint}</p>
              <button type="button" onClick={() => setMetricId(null)} className={`${btnSecondary} h-9 px-3`}>
                {c.metricModalClose}
              </button>
            </footer>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default OrganizerWorkspaceContent
