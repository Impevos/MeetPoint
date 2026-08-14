import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'

import { ADMIN_BUTTON_GHOST, ADMIN_BUTTON_PRIMARY, ADMIN_INPUT, Avatar, EmptyState, Panel, StatusBadge, type Tone } from './AdminUI'
import { supabase } from '../lib/supabase'

type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected'

type Application = {
  id: string
  user_id: string
  full_name: string
  email: string
  phone: string | null
  city: string | null
  experience: string
  availability: string | null
  status: ApplicationStatus
  created_at: string
  reviewed_at: string | null
  review_note: string | null
}

const STATUS_LABEL_KEY: Record<ApplicationStatus, string> = {
  Pending: 'admin.applications.pending',
  Approved: 'admin.applications.approved',
  Rejected: 'admin.applications.rejected',
}

const STATUS_TONE: Record<ApplicationStatus, Tone> = {
  Pending: 'warning',
  Approved: 'success',
  Rejected: 'neutral',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

/**
 * Worker başvurularının incelendiği panel ve başvuruları açıp kapatan anahtar.
 *
 * Onay/ret `review_worker_application()` RPC'sinden geçiyor — tabloyu doğrudan
 * güncellemek yetmezdi, onay aynı zamanda worker kaydını da açıyor.
 */
function AdminWorkerApplications({ onApproved }: { onApproved: () => void }) {
  const { t } = useTranslation()
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notes, setNotes] = useState<Record<string, string>>({})
  const [busyId, setBusyId] = useState<string | null>(null)

  const [open, setOpen] = useState<boolean | null>(null)
  const [savingToggle, setSavingToggle] = useState(false)

  async function load() {
    setLoading(true)
    setError('')

    const [{ data: rows, error: rowsError }, { data: setting }] = await Promise.all([
      supabase
        .from('worker_applications')
        .select('id, user_id, full_name, email, phone, city, experience, availability, status, created_at, reviewed_at, review_note')
        .order('created_at', { ascending: false }),
      supabase.from('app_settings').select('value').eq('key', 'worker_applications_open').maybeSingle(),
    ])

    if (rowsError) {
      setError(rowsError.message)
      setLoading(false)
      return
    }

    setApplications((rows as Application[] | null) ?? [])
    setOpen((setting?.value as boolean | null) ?? false)
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  async function toggleOpen() {
    if (open === null) return

    setSavingToggle(true)
    setError('')

    const next = !open

    const { error: upsertError } = await supabase
      .from('app_settings')
      .upsert({ key: 'worker_applications_open', value: next }, { onConflict: 'key' })

    setSavingToggle(false)

    if (upsertError) {
      setError(upsertError.message)
      return
    }

    setOpen(next)
  }

  async function review(application: Application, approve: boolean) {
    setBusyId(application.id)
    setError('')

    const { error: rpcError } = await supabase.rpc('review_worker_application', {
      application_id: application.id,
      approve,
      note: notes[application.id]?.trim() || null,
    })

    setBusyId(null)

    if (rpcError) {
      setError(rpcError.message)
      return
    }

    await load()
    // Onay yeni bir worker kaydı açıyor; üstteki worker listesi tazelensin.
    if (approve) onApproved()
  }

  const pending = applications.filter((a) => a.status === 'Pending')
  const reviewed = applications.filter((a) => a.status !== 'Pending')

  return (
    <Panel
      title={loading ? 'Loading…' : t('admin.applications.pendingCount', { count: pending.length })}
      action={
        <div className="flex items-center gap-3">
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            {open === null ? '—' : open ? t('admin.applications.applicationsOpen') : t('admin.applications.applicationsClosed')}
          </span>

          <button
            type="button"
            onClick={toggleOpen}
            disabled={savingToggle || open === null}
            role="switch"
            aria-checked={open === true}
            aria-label={t('admin.applications.acceptAria')}
            className={`
              relative
              inline-flex
              h-6
              w-11
              shrink-0
              items-center
              rounded-full
              transition-colors
              duration-300
              disabled:opacity-60
              ${open ? 'bg-violet-600' : 'bg-slate-300'}
            `}
          >
            <span
              className={`
                inline-block
                h-4
                w-4
                transform
                rounded-full
                bg-white
                shadow
                transition-transform
                duration-300
                ${open ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>
      }
    >
      {error && <p className="px-stack-lg pt-stack-md font-body-sm text-body-sm text-error">{error}</p>}

      {!loading && applications.length === 0 ? (
        <EmptyState message="No one has applied to become a worker yet." />
      ) : (
        <div className="divide-y divide-outline-variant">
          {pending.map((application) => (
            <div key={application.id} className="p-stack-lg">
              <div className="flex flex-wrap items-start justify-between gap-stack-md">
                <div className="flex items-start gap-stack-sm">
                  <Avatar name={application.full_name} />
                  <div>
                    <p className="font-label-md text-label-md text-on-surface font-bold">{application.full_name}</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{application.email}</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      {[application.phone, application.city].filter(Boolean).join(' · ') || t('admin.applications.noPhoneCity')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <StatusBadge label={t('admin.applications.pending')} tone={STATUS_TONE.Pending} />
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {formatDate(application.created_at)}
                  </span>
                </div>
              </div>

              <p className="mt-stack-md font-body-sm text-body-sm text-on-surface whitespace-pre-wrap">
                {application.experience}
              </p>

              {application.availability && (
                <p className="mt-stack-sm font-body-sm text-body-sm text-on-surface-variant">
                  <span className="font-semibold">{t('admin.applications.availability')}</span> {application.availability}
                </p>
              )}

              <div className="mt-stack-md flex flex-wrap items-center gap-2">
                <input
                  className={`${ADMIN_INPUT} flex-1 min-w-[220px]`}
                  placeholder={t('admin.applications.notePlaceholder')}
                  value={notes[application.id] ?? ''}
                  onChange={(event) =>
                    setNotes((current) => ({ ...current, [application.id]: event.target.value }))
                  }
                  maxLength={500}
                />

                <button
                  type="button"
                  className={ADMIN_BUTTON_PRIMARY}
                  disabled={busyId === application.id}
                  onClick={() => review(application, true)}
                >
                  {t('admin.approve')}
                </button>

                <button
                  type="button"
                  className={ADMIN_BUTTON_GHOST}
                  disabled={busyId === application.id}
                  onClick={() => review(application, false)}
                >
                  {t('admin.decline')}
                </button>
              </div>
            </div>
          ))}

          {reviewed.length > 0 && (
            <div className="p-stack-lg">
              <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-stack-sm">
                {t('admin.applications.alreadyReviewed')}
              </p>

              <div className="space-y-stack-sm">
                {reviewed.map((application) => (
                  <div key={application.id} className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface">{application.full_name}</p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {application.email}
                        {application.review_note ? ` — ${application.review_note}` : ''}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <StatusBadge label={t(STATUS_LABEL_KEY[application.status])} tone={STATUS_TONE[application.status]} />
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        {application.reviewed_at ? formatDate(application.reviewed_at) : ''}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </Panel>
  )
}

export default AdminWorkerApplications
