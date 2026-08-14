import { useTranslation } from 'react-i18next'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { supabase } from '../lib/supabase'
import { EVENT_CATEGORIES, formatPrice, type EventCategory } from '../data/events'
import { fetchTierPricesForEvent } from '../data/eventPricing'
import {
  ADMIN_BUTTON_GHOST,
  ADMIN_BUTTON_PRIMARY,
  ADMIN_INPUT,
  Panel,
  StatCardView,
  StatusBadge,
  type StatCard,
} from './AdminUI'
import Footer from './Footer'
import TopNavBar from './TopNavBar'

const ADMIN_TEXTAREA = ADMIN_INPUT.replace('h-10', 'py-2')

type OrganizerRow = {
  id: string
  name: string
  approved: boolean
}

type OrganizerEvent = {
  id: string
  title: string
  description: string
  image: string
  category: EventCategory
  date_label: string
  start_date: string
  time_label: string
  location: string
  venue: string
  price: number
  attendees: number
  capacity: number
  organizer_message: string | null
  highlight: string | null
  published: boolean
  approved: boolean
  worker_limit: number
  worker_event_assignments: { worker_id: string }[]
}

type EventForm = {
  title: string
  description: string
  image: string
  category: EventCategory
  dateLabel: string
  startDate: string
  timeLabel: string
  location: string
  venue: string
  capacity: string
  workerLimit: string
  organizerMessage: string
  highlight: string
  priceFree: string
  priceDefault: string
  priceVip: string
  priceVipPlus: string
  enabledFree: boolean
  enabledDefault: boolean
  enabledVip: boolean
  enabledVipPlus: boolean
}

type PriceKey = 'priceFree' | 'priceDefault' | 'priceVip' | 'priceVipPlus'
type EnabledKey = 'enabledFree' | 'enabledDefault' | 'enabledVip' | 'enabledVipPlus'

/** Ties each price form field to the ticket_tiers row it maps to (id stays 'student' in the DB — see 0007 migration). */
const PRICE_TIER_FIELDS: { tierId: string; priceKey: PriceKey; enabledKey: EnabledKey; labelKey: string }[] = [
  { tierId: 'free', priceKey: 'priceFree', enabledKey: 'enabledFree', labelKey: 'organizerPanel.tierFree' },
  { tierId: 'student', priceKey: 'priceDefault', enabledKey: 'enabledDefault', labelKey: 'organizerPanel.tierDefault' },
  { tierId: 'vip', priceKey: 'priceVip', enabledKey: 'enabledVip', labelKey: 'organizerPanel.tierVip' },
  { tierId: 'vip-plus', priceKey: 'priceVipPlus', enabledKey: 'enabledVipPlus', labelKey: 'organizerPanel.tierVipPlus' },
]

const EMPTY_FORM: EventForm = {
  title: '',
  description: '',
  image: '',
  category: EVENT_CATEGORIES[0],
  dateLabel: '',
  startDate: '',
  timeLabel: '',
  location: '',
  venue: '',
  capacity: '100',
  workerLimit: '0',
  organizerMessage: '',
  highlight: '',
  priceFree: '0',
  priceDefault: '0',
  priceVip: '0',
  priceVipPlus: '0',
  enabledFree: true,
  enabledDefault: true,
  enabledVip: true,
  enabledVipPlus: true,
}

/** Turns a title into a slug matching the events table's id format, with a random suffix to dodge collisions. */
/** Supabase Storage bucket'ı — paneldeki adla birebir aynı olmalı. */
const EVENT_IMAGE_BUCKET = 'events-images'

function slugify(title: string) {
  const base = title
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  const suffix = Math.random().toString(36).slice(2, 6)
  return base ? `${base}-${suffix}` : `event-${suffix}`
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5">{label}</span>
      {children}
    </label>
  )
}

function SignInPrompt() {
  const { t } = useTranslation()
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <TopNavBar />
      <main className="flex-1 flex items-center justify-center px-6 py-20 text-center">
        <div>
          <span className="material-symbols-outlined text-[40px] text-outline">storefront</span>
          <p className="mt-4 font-body-md text-body-md text-on-surface-variant">
            {t('organizerPanel.signInPrompt')}
          </p>
          <Link to="/login" className={`${ADMIN_BUTTON_PRIMARY} inline-flex mt-6`}>
            {t('organizerPanel.logIn')}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}

function LoadingScreen({ label }: { label: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <p className="font-body-md text-body-md text-on-surface-variant">{label}</p>
    </div>
  )
}

function OrganizerPanel() {
  const { t } = useTranslation()
  const { session, loading } = useAuth()

  if (loading) return <LoadingScreen label={t('events.payment.loading')} />
  if (!session) return <SignInPrompt />

  return <OrganizerPanelContent userId={session.user.id} />
}

function OrganizerPanelContent({ userId }: { userId: string }) {
  const { t } = useTranslation()
  const [organizer, setOrganizer] = useState<OrganizerRow | null | undefined>(undefined)
  const [events, setEvents] = useState<OrganizerEvent[]>([])
  const [eventsLoading, setEventsLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<EventForm>(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [actionError, setActionError] = useState('')
  const [uploadingImage, setUploadingImage] = useState(false)
  const [imageUploadError, setImageUploadError] = useState('')

  useEffect(() => {
    let cancelled = false
    supabase
      .from('organizers')
      .select('id, name, approved')
      .eq('owner_id', userId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (cancelled) return
        setOrganizer(error ? null : (data as OrganizerRow | null))
      })
    return () => {
      cancelled = true
    }
  }, [userId])

  async function loadEvents(organizerId: string) {
    setEventsLoading(true)
    const { data, error } = await supabase
      .from('events')
      .select('*, worker_event_assignments(worker_id)')
      .eq('organizer_id', organizerId)
      .order('created_at', { ascending: false })
    if (!error && data) setEvents(data as OrganizerEvent[])
    setEventsLoading(false)
  }

  useEffect(() => {
    if (organizer) loadEvents(organizer.id)
  }, [organizer])

  function openCreateForm() {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setFormError('')
    setFormOpen(true)
  }

  async function openEditForm(event: OrganizerEvent) {
    setEditingId(event.id)
    setFormError('')

    const tierPrices = await fetchTierPricesForEvent({ id: event.id, price: event.price })
    const priceFor = (tierId: string) => String(tierPrices.find((tier) => tier.id === tierId)?.price ?? 0)
    const enabledFor = (tierId: string) => tierPrices.some((tier) => tier.id === tierId)

    setForm({
      title: event.title,
      description: event.description,
      image: event.image,
      category: event.category,
      dateLabel: event.date_label,
      startDate: event.start_date,
      timeLabel: event.time_label,
      location: event.location,
      venue: event.venue,
      capacity: String(event.capacity),
      workerLimit: String(event.worker_limit),
      organizerMessage: event.organizer_message ?? '',
      highlight: event.highlight ?? '',
      priceFree: priceFor('free'),
      priceDefault: priceFor('student'),
      priceVip: priceFor('vip'),
      priceVipPlus: priceFor('vip-plus'),
      enabledFree: enabledFor('free'),
      enabledDefault: enabledFor('student'),
      enabledVip: enabledFor('vip'),
      enabledVipPlus: enabledFor('vip-plus'),
    })
    setFormOpen(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!organizer) return

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.image.trim() ||
      !form.dateLabel.trim() ||
      !form.startDate ||
      !form.timeLabel.trim() ||
      !form.location.trim() ||
      !form.venue.trim()
    ) {
      setFormError(t('organizerPanel.errRequired'))
      return
    }

    const capacity = Number(form.capacity)
    if (!Number.isFinite(capacity) || capacity < 1) {
      setFormError(t('organizerPanel.errCapacity'))
      return
    }

    const workerLimit = Number(form.workerLimit)
    if (!Number.isFinite(workerLimit) || workerLimit < 0 || !Number.isInteger(workerLimit)) {
      setFormError(t('organizerPanel.errDoorStaff'))
      return
    }

    const enabledFields = PRICE_TIER_FIELDS.filter((field) => form[field.enabledKey])
    const disabledFields = PRICE_TIER_FIELDS.filter((field) => !form[field.enabledKey])

    if (enabledFields.length === 0) {
      setFormError(t('organizerPanel.errTicketType'))
      return
    }

    const tierPrices: Record<string, number> = {}
    for (const field of enabledFields) {
      const value = Number(form[field.priceKey])
      if (!Number.isFinite(value) || value < 0) {
        setFormError(t('organizerPanel.errTierPrice', { tier: t(field.labelKey) }))
        return
      }
      tierPrices[field.tierId] = value
    }

    setSaving(true)
    setFormError('')

    // "Default" is the headline price shown on cards/filters/sort — fall back
    // to the cheapest offered tier if Default itself isn't offered.
    const headlinePrice = tierPrices.student ?? Math.min(...Object.values(tierPrices))

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
      category: form.category,
      date_label: form.dateLabel.trim(),
      start_date: form.startDate,
      time_label: form.timeLabel.trim(),
      location: form.location.trim(),
      venue: form.venue.trim(),
      price: headlinePrice,
      capacity,
      worker_limit: workerLimit,
      organizer_message: form.organizerMessage.trim() || null,
      highlight: form.highlight.trim() || null,
    }

    const eventId = editingId ?? slugify(form.title)

    const { error } = editingId
      ? await supabase.from('events').update(payload).eq('id', editingId)
      : await supabase.from('events').insert({
          ...payload,
          id: eventId,
          organizer_id: organizer.id,
          published: false,
        })

    if (error) {
      setSaving(false)
      setFormError(error.message)
      return
    }

    const { error: priceError } = await supabase.from('event_ticket_prices').upsert(
      enabledFields.map((field) => ({ event_id: eventId, tier_id: field.tierId, price: tierPrices[field.tierId] })),
      { onConflict: 'event_id,tier_id' },
    )

    if (priceError) {
      setSaving(false)
      setFormError(priceError.message)
      return
    }

    if (disabledFields.length > 0) {
      const { error: removeError } = await supabase
        .from('event_ticket_prices')
        .delete()
        .eq('event_id', eventId)
        .in(
          'tier_id',
          disabledFields.map((field) => field.tierId),
        )

      if (removeError) {
        setSaving(false)
        setFormError(removeError.message)
        return
      }
    }

    setSaving(false)
    setFormOpen(false)
    loadEvents(organizer.id)
  }

  async function handleImageUpload(file: File) {
    setImageUploadError('')

    // Klasör adı etkinlik id'si. Düzenlemede id zaten var; yeni etkinlikte
    // kaydederken kullanılacak slug'ın aynısı başlıktan türetiliyor, böylece
    // görsel doğru klasöre düşüyor.
    const eventId = editingId ?? slugify(form.title)

    if (!eventId) {
      setImageUploadError(t('organizerPanel.titleBeforeImage'))
      return
    }

    setUploadingImage(true)

    const ext = file.name.split('.').pop() || 'jpg'
    // Yol: <etkinlik id>/<kullanıcı id>/<dosya> — ikinci parçanın kullanıcı
    // id'si olması Storage politikasının şartı (bkz. 0015 migration).
    const path = `${eventId}/${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`

    const { error } = await supabase.storage.from(EVENT_IMAGE_BUCKET).upload(path, file)
    setUploadingImage(false)

    if (error) {
      setImageUploadError(error.message)
      return
    }

    const { data } = supabase.storage.from(EVENT_IMAGE_BUCKET).getPublicUrl(path)
    setForm((f) => ({ ...f, image: data.publicUrl }))
  }

  async function togglePublished(event: OrganizerEvent) {
    setActionError('')
    const { error } = await supabase.from('events').update({ published: !event.published }).eq('id', event.id)
    if (error) {
      setActionError(error.message)
      return
    }
    if (organizer) loadEvents(organizer.id)
  }

  if (organizer === undefined) return <LoadingScreen label={t('organizerPanel.loading')} />

  if (!organizer) {
    return (
      <div className="min-h-screen flex flex-col bg-surface">
        <TopNavBar />
        <main className="flex-1 flex items-center justify-center px-6 py-20 text-center">
          <div className="max-w-md">
            <span className="material-symbols-outlined text-[40px] text-outline">storefront</span>
            <h1 className="mt-4 font-headline-md text-headline-md text-on-surface">{t('organizerPanel.noAccountTitle')}</h1>
            <p className="mt-2 font-body-md text-body-md text-on-surface-variant">
              {t('organizerPanel.noAccountBody')}
            </p>
            <Link to="/organizer-onboarding" className={`${ADMIN_BUTTON_PRIMARY} inline-flex mt-6`}>
              {t('organizerPanel.registerAsOrganizer')}
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const stats: StatCard[] = [
    { label: t('organizerPanel.totalEvents'), value: String(events.length), icon: 'event', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
    {
      label: t('organizerPanel.live'),
      value: String(events.filter((e) => e.published && e.approved).length),
      icon: 'visibility',
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-700',
    },
    {
      label: t('organizerPanel.pendingApproval'),
      value: String(events.filter((e) => e.published && !e.approved).length),
      icon: 'hourglass_top',
      iconBg: 'bg-tertiary-container/10',
      iconColor: 'text-tertiary',
    },
    {
      label: t('organizerPanel.totalAttendees'),
      value: String(events.reduce((sum, e) => sum + e.attendees, 0)),
      icon: 'group',
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <TopNavBar />

      <main className="flex-1 pt-24 pb-stack-xl px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto space-y-stack-xl">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">{organizer.name}</h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                {organizer.approved
                  ? t('organizerPanel.approvedOrganizer')
                  : "Pending admin approval — you can draft events now, but can't publish until approved."}
              </p>
            </div>
            <button
              type="button"
              onClick={openCreateForm}
              disabled={!organizer.approved}
              title={organizer.approved ? undefined : t('organizerPanel.waitForApproval')}
              className={`${ADMIN_BUTTON_PRIMARY} disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <span className="material-symbols-outlined text-[18px] align-middle mr-1">add</span>
              {t('organizerPanel.createEvent')}
            </button>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {stats.map((stat) => (
              <StatCardView key={stat.label} stat={stat} />
            ))}
          </section>

          {actionError && <p className="font-body-sm text-body-sm text-error">{actionError}</p>}

          <Panel title={t('organizerPanel.yourEvents')}>
            {eventsLoading ? (
              <div className="p-stack-lg text-center font-body-md text-body-md text-on-surface-variant">{t('organizerPanel.loadingEvents')}</div>
            ) : events.length === 0 ? (
              <div className="p-stack-lg text-center font-body-md text-body-md text-on-surface-variant">
                {t('organizerPanel.noEvents')}
              </div>
            ) : (
              <div className="divide-y divide-outline-variant">
                {events.map((event) => (
                  <div key={event.id} className="p-stack-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-14 h-14 rounded-lg object-cover border border-outline-variant shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-label-md text-label-md text-on-surface font-bold truncate">{event.title}</p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          {event.date_label} • {event.venue} • {formatPrice(event.price)} • {event.attendees}/{event.capacity}
                          {event.worker_limit > 0 && (
                            <> • Staff {event.worker_event_assignments.length}/{event.worker_limit}</>
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {!event.published ? (
                        <StatusBadge label={t('organizerPanel.draft')} tone="neutral" />
                      ) : event.approved ? (
                        <StatusBadge label={t('organizerPanel.live')} tone="success" />
                      ) : (
                        <StatusBadge label={t('organizerPanel.pendingApproval')} tone="warning" />
                      )}
                      <button type="button" onClick={() => togglePublished(event)} className={ADMIN_BUTTON_GHOST}>
                        {event.published ? t('organizerPanel.withdraw') : t('organizerPanel.submitForApproval')}
                      </button>
                      <button type="button" onClick={() => openEditForm(event)} className={ADMIN_BUTTON_GHOST}>
                        {t('organizerPanel.edit')}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Panel>
        </div>
      </main>

      {formOpen && (
        <div
          className="fixed inset-0 z-[200] bg-black/40 flex items-center justify-center p-4"
          onClick={() => setFormOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-modal p-stack-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-headline-md text-headline-md text-on-surface mb-4">
              {editingId ? t('organizerPanel.editEvent') : t('organizerPanel.createEvent')}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label={t('organizerPanel.title')}>
                  <input
                    className={`${ADMIN_INPUT} w-full`}
                    value={form.title}
                    onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  />
                </Field>
                <Field label={t('organizerPanel.category')}>
                  <select
                    className={`${ADMIN_INPUT} w-full`}
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as EventCategory }))}
                  >
                    {EVENT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label={t('organizerPanel.description')}>
                <textarea
                  rows={3}
                  className={`${ADMIN_TEXTAREA} w-full`}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                />
              </Field>

              <Field label={t('organizerPanel.image')}>
                <div className="flex items-start gap-4">
                  {form.image && (
                    <img
                      src={form.image}
                      alt=""
                      className="w-16 h-16 rounded-lg object-cover border border-outline-variant shrink-0"
                    />
                  )}
                  <div className="flex-1 space-y-2">
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploadingImage}
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) handleImageUpload(file)
                        e.target.value = ''
                      }}
                      className="block w-full font-body-sm text-body-sm text-on-surface-variant file:mr-3 file:px-3 file:py-1.5 file:rounded-lg file:border file:border-outline-variant file:bg-white file:font-label-sm file:text-label-sm file:cursor-pointer"
                    />
                    {uploadingImage && (
                      <p className="font-body-sm text-body-sm text-on-surface-variant">{t('organizerPanel.uploading')}</p>
                    )}
                    {imageUploadError && <p className="font-body-sm text-body-sm text-error">{imageUploadError}</p>}
                    <input
                      className={`${ADMIN_INPUT} w-full`}
                      value={form.image}
                      onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                      placeholder={t('organizerPanel.imageUrlPlaceholder')}
                    />
                  </div>
                </div>
              </Field>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label={t('organizerPanel.dateLabel')}>
                  <input
                    className={`${ADMIN_INPUT} w-full`}
                    value={form.dateLabel}
                    onChange={(e) => setForm((f) => ({ ...f, dateLabel: e.target.value }))}
                    placeholder={t('organizerPanel.dateLabelPlaceholder')}
                  />
                </Field>
                <Field label={t('organizerPanel.startDate')}>
                  <input
                    type="date"
                    className={`${ADMIN_INPUT} w-full`}
                    value={form.startDate}
                    onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))}
                  />
                </Field>
              </div>

              <Field label={t('organizerPanel.timeLabel')}>
                <input
                  className={`${ADMIN_INPUT} w-full`}
                  value={form.timeLabel}
                  onChange={(e) => setForm((f) => ({ ...f, timeLabel: e.target.value }))}
                  placeholder={t('organizerPanel.timeLabelPlaceholder')}
                />
              </Field>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label={t('organizerPanel.location')}>
                  <input
                    className={`${ADMIN_INPUT} w-full`}
                    value={form.location}
                    onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                    placeholder={t('organizerPanel.locationPlaceholder')}
                  />
                </Field>
                <Field label={t('organizerPanel.venue')}>
                  <input
                    className={`${ADMIN_INPUT} w-full`}
                    value={form.venue}
                    onChange={(e) => setForm((f) => ({ ...f, venue: e.target.value }))}
                    placeholder={t('organizerPanel.venuePlaceholder')}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md">
                <Field label={t('organizerPanel.capacity')}>
                  <input
                    type="number"
                    min="1"
                    className={`${ADMIN_INPUT} w-full`}
                    value={form.capacity}
                    onChange={(e) => setForm((f) => ({ ...f, capacity: e.target.value }))}
                  />
                </Field>
                <Field label={t('organizerPanel.doorStaff')}>
                  <input
                    type="number"
                    min="0"
                    className={`${ADMIN_INPUT} w-full`}
                    value={form.workerLimit}
                    onChange={(e) => setForm((f) => ({ ...f, workerLimit: e.target.value }))}
                    placeholder="0"
                  />
                </Field>
              </div>
              <p className="-mt-2 font-body-sm text-body-sm text-on-surface-variant">
                {t('organizerPanel.doorStaffHint')}
              </p>

              <div>
                <span className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5">
                  {t('organizerPanel.ticketTypes')}
                </span>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {PRICE_TIER_FIELDS.map((field) => {
                    const enabled = Boolean(form[field.enabledKey])
                    return (
                      <div key={field.tierId}>
                        <label className="flex items-center gap-2 mb-1.5">
                          <input
                            type="checkbox"
                            checked={enabled}
                            onChange={(e) => setForm((f) => ({ ...f, [field.enabledKey]: e.target.checked }))}
                          />
                          <span className="font-label-sm text-label-sm text-on-surface-variant">{t(field.labelKey)}</span>
                        </label>
                        <input
                          type="number"
                          min="0"
                          disabled={!enabled}
                          className={`${ADMIN_INPUT} w-full disabled:opacity-40 disabled:cursor-not-allowed`}
                          value={form[field.priceKey]}
                          onChange={(e) => setForm((f) => ({ ...f, [field.priceKey]: e.target.value }))}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>

              <Field label={t('organizerPanel.highlight')}>
                <input
                  className={`${ADMIN_INPUT} w-full`}
                  value={form.highlight}
                  onChange={(e) => setForm((f) => ({ ...f, highlight: e.target.value }))}
                  placeholder={t('organizerPanel.highlightPlaceholder')}
                />
              </Field>

              <Field label={t('organizerPanel.attendeeMessage')}>
                <textarea
                  rows={2}
                  className={`${ADMIN_TEXTAREA} w-full`}
                  value={form.organizerMessage}
                  onChange={(e) => setForm((f) => ({ ...f, organizerMessage: e.target.value }))}
                />
              </Field>

              {formError && <p className="font-body-sm text-body-sm text-error">{formError}</p>}

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setFormOpen(false)} className={ADMIN_BUTTON_GHOST}>
                  {t('organizerPanel.cancel')}
                </button>
                <button type="submit" disabled={saving} className={ADMIN_BUTTON_PRIMARY}>
                  {saving ? 'Saving…' : editingId ? t('organizerPanel.saveChanges') : t('organizerPanel.createEvent')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

export default OrganizerPanel
