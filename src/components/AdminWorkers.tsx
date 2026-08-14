import { useTranslation } from 'react-i18next'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  ADMIN_BUTTON_GHOST,
  ADMIN_BUTTON_PRIMARY,
  ADMIN_INPUT,
  Avatar,
  EmptyState,
  PageHeader,
  Panel,
  StatCardView,
  StatusBadge,
  type StatCard,
  type Tone,
} from './AdminUI'
import AdminWorkerApplications from './AdminWorkerApplications'
import { supabase } from '../lib/supabase'

type WorkerStatus = 'Active' | 'Passive'
type WorkerType = 'Staff' | 'Organizer-provided'

type AdminWorker = {
  id: string
  name: string
  email: string
  status: WorkerStatus
  type: WorkerType
  temporary: boolean
  providedByOrganizer: string | null
  linked: boolean
  createdAt: string
  assignedEvents: { id: string; title: string }[]
}

type EventOption = { id: string; title: string; date_label: string }

const STATUS_TONE: Record<WorkerStatus, Tone> = {
  Active: 'success',
  Passive: 'neutral',
}

const TYPE_TONE: Record<WorkerType, Tone> = {
  Staff: 'primary',
  'Organizer-provided': 'warning',
}

const TYPE_FILTERS: (WorkerType | 'All')[] = ['All', 'Staff', 'Organizer-provided']
const STATUS_FILTERS: (WorkerStatus | 'All')[] = ['All', 'Active', 'Passive']

function AddWorkerForm({ onAdd }: { onAdd: (worker: { name: string; email: string; type: WorkerType; organizer: string }) => Promise<void> }) {
  const { t } = useTranslation()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [type, setType] = useState<WorkerType>('Staff')
  const [organizer, setOrganizer] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitting(true)
    setError('')
    try {
      await onAdd({ name: name.trim(), email: email.trim(), type, organizer: organizer.trim() })
      setName('')
      setEmail('')
      setOrganizer('')
    } catch (err) {
      setError(err instanceof Error ? err.message : t('admin.workers.couldNotCreate'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-stack-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
        <div className="flex flex-col gap-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">{t('admin.workers.name')}</label>
          <input className={ADMIN_INPUT} value={name} onChange={(e) => setName(e.target.value)} placeholder={t('admin.workers.namePlaceholder')} required />
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">{t('admin.workers.email')}</label>
          <input
            className={ADMIN_INPUT}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('admin.workers.emailPlaceholder')}
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">{t('admin.workers.accountType')}</label>
          <select className={ADMIN_INPUT} value={type} onChange={(e) => setType(e.target.value as WorkerType)}>
            <option value="Staff">{t('admin.workers.staff')}</option>
            <option value="Organizer-provided">{t('admin.workers.organizerProvidedTemp')}</option>
          </select>
        </div>
        {type === 'Organizer-provided' && (
          <div className="flex flex-col gap-1">
            <label className="font-label-sm text-label-sm text-on-surface-variant">{t('admin.workers.providedBy')}</label>
            <input
              className={ADMIN_INPUT}
              value={organizer}
              onChange={(e) => setOrganizer(e.target.value)}
              placeholder={t('admin.workers.providedByPlaceholder')}
            />
          </div>
        )}
      </div>
      <p className="font-body-sm text-body-sm text-on-surface-variant">
        {t('admin.inviteHintLead')}
        <span className="font-bold">Authentication → Users</span>
        {t('admin.inviteHintMid')}
        <span className="font-bold">supabase/README.md</span>
        {t('admin.inviteHintTail')}
      </p>
      {error && <p className="font-body-sm text-body-sm text-error">{error}</p>}
      <button type="submit" disabled={submitting} className={`${ADMIN_BUTTON_PRIMARY} self-start`}>
        {submitting ? t('admin.creating') : t('admin.workers.createWorkerRecord')}
      </button>
    </form>
  )
}

function AdminWorkers() {
  const { t } = useTranslation()
  const [workers, setWorkers] = useState<AdminWorker[]>([])
  const [events, setEvents] = useState<EventOption[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [search, setSearch] = useState('')
  const [type, setType] = useState<WorkerType | 'All'>('All')
  const [status, setStatus] = useState<WorkerStatus | 'All'>('All')
  const [assigningId, setAssigningId] = useState<string | null>(null)

  async function loadWorkers() {
    setLoading(true)
    setLoadError('')

    const [{ data: workerRows, error: workersErr }, { data: eventRows, error: eventsErr }] = await Promise.all([
      supabase
        .from('workers')
        .select('id, name, email, status, type, temporary, provided_by_organizer, user_id, created_at, worker_event_assignments(event_id, events(id, title))')
        .order('created_at', { ascending: false }),
      supabase.from('events').select('id, title, date_label').order('start_date', { ascending: true }),
    ])

    if (workersErr) {
      setLoadError(workersErr.message)
      setLoading(false)
      return
    }

    setEvents(eventsErr ? [] : ((eventRows as unknown as EventOption[]) ?? []))

    type RawAssignment = { event_id: string; events: { id: string; title: string } | null }
    type RawWorker = {
      id: string
      name: string
      email: string
      status: WorkerStatus
      type: WorkerType
      temporary: boolean
      provided_by_organizer: string | null
      user_id: string | null
      created_at: string
      worker_event_assignments: RawAssignment[]
    }

    const merged: AdminWorker[] = ((workerRows as unknown as RawWorker[]) ?? []).map((w) => ({
      id: w.id,
      name: w.name,
      email: w.email,
      status: w.status,
      type: w.type,
      temporary: w.temporary,
      providedByOrganizer: w.provided_by_organizer,
      linked: Boolean(w.user_id),
      createdAt: new Date(w.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      assignedEvents: (w.worker_event_assignments ?? [])
        .map((a) => (a.events ? { id: a.events.id, title: a.events.title } : { id: a.event_id, title: a.event_id }))
        .filter(Boolean),
    }))

    setWorkers(merged)
    setLoading(false)
  }

  useEffect(() => {
    loadWorkers()
  }, [])

  async function addWorker(input: { name: string; email: string; type: WorkerType; organizer: string }) {
    setActionError('')
    const { error } = await supabase.from('workers').insert({
      name: input.name,
      email: input.email,
      type: input.type,
      temporary: input.type === 'Organizer-provided',
      provided_by_organizer: input.type === 'Organizer-provided' ? input.organizer || null : null,
    })
    if (error) throw new Error(error.message)
    await loadWorkers()
  }

  async function toggleStatus(worker: AdminWorker) {
    setActionError('')
    const nextStatus: WorkerStatus = worker.status === 'Active' ? 'Passive' : 'Active'
    const { error } = await supabase.from('workers').update({ status: nextStatus }).eq('id', worker.id)
    if (error) {
      setActionError(error.message)
      return
    }
    loadWorkers()
  }

  async function assignEvent(worker: AdminWorker, eventId: string) {
    if (!eventId) return
    setActionError('')
    const { error } = await supabase.from('worker_event_assignments').insert({ worker_id: worker.id, event_id: eventId })
    if (error) {
      setActionError(error.message)
      return
    }
    setAssigningId(null)
    loadWorkers()
  }

  async function unassignEvent(worker: AdminWorker, eventId: string) {
    setActionError('')
    const { error } = await supabase
      .from('worker_event_assignments')
      .delete()
      .eq('worker_id', worker.id)
      .eq('event_id', eventId)
    if (error) {
      setActionError(error.message)
      return
    }
    loadWorkers()
  }

  const stats: StatCard[] = useMemo(() => {
    const active = workers.filter((w) => w.status === 'Active').length
    const passive = workers.filter((w) => w.status === 'Passive').length
    const unlinked = workers.filter((w) => !w.linked).length
    const assigned = workers.filter((w) => w.assignedEvents.length > 0).length
    return [
      { label: t('admin.workers.activeWorkers'), value: `${active}`, icon: 'badge', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
      { label: 'Passive', value: `${passive}`, icon: 'block', iconBg: 'bg-surface-variant', iconColor: 'text-on-surface-variant' },
      { label: t('admin.workers.awaitingLink'), value: `${unlinked}`, icon: 'link_off', iconBg: 'bg-tertiary-container/10', iconColor: 'text-tertiary' },
      { label: t('admin.workers.assignedToEvent'), value: `${assigned}`, icon: 'event_available', iconBg: 'bg-primary/10', iconColor: 'text-primary' },
    ]
  }, [workers])

  const visibleWorkers = useMemo(() => {
    const query = search.trim().toLowerCase()
    return workers.filter((worker) => {
      if (query && !`${worker.name} ${worker.email}`.toLowerCase().includes(query)) return false
      if (type !== 'All' && worker.type !== type) return false
      if (status !== 'All' && worker.status !== status) return false
      return true
    })
  }, [workers, search, type, status])

  return (
    <>
      <PageHeader title={t('admin.workers.title')} subtitle={t('admin.workers.subtitle')} />

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {stats.map((stat) => (
          <StatCardView key={stat.label} stat={stat} />
        ))}
      </section>

      {loadError && <p className="font-body-sm text-body-sm text-error">Couldn't load workers: {loadError}</p>}
      {actionError && <p className="font-body-sm text-body-sm text-error">{actionError}</p>}

      <AdminWorkerApplications onApproved={loadWorkers} />

      <Panel title={t('admin.workers.addWorker')} padded>
        <AddWorkerForm onAdd={addWorker} />
      </Panel>

      <Panel
        title={loading ? 'Loading…' : `${visibleWorkers.length} ${visibleWorkers.length === 1 ? 'worker' : 'workers'}`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <input
              className={`${ADMIN_INPUT} w-48`}
              placeholder={t('admin.workers.searchPlaceholder')}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <select className={ADMIN_INPUT} value={type} onChange={(event) => setType(event.target.value as WorkerType | 'All')}>
              {TYPE_FILTERS.map((option) => (
                <option key={option} value={option}>
                  {option === 'All' ? t('admin.workers.allTypes') : option}
                </option>
              ))}
            </select>
            <select className={ADMIN_INPUT} value={status} onChange={(event) => setStatus(event.target.value as WorkerStatus | 'All')}>
              {STATUS_FILTERS.map((option) => (
                <option key={option} value={option}>
                  {option === 'All' ? t('admin.workers.allStatuses') : option}
                </option>
              ))}
            </select>
          </div>
        }
      >
        {!loading && visibleWorkers.length === 0 ? (
          <EmptyState message="No workers match those filters." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left">
              <thead className="bg-surface-container-low border-b border-outline-variant">
                <tr className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  <th className="px-stack-md py-3">{t('admin.workers.worker')}</th>
                  <th className="px-stack-md py-3">{t('admin.workers.type')}</th>
                  <th className="px-stack-md py-3">{t('admin.status')}</th>
                  <th className="px-stack-md py-3">{t('admin.workers.assignedEvents')}</th>
                  <th className="px-stack-md py-3 text-right">{t('admin.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {visibleWorkers.map((worker) => (
                  <tr key={worker.id} className="hover:bg-surface-container-low transition-colors align-top">
                    <td className="px-stack-md py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={worker.name} />
                        <div>
                          <p className="font-label-md text-label-md text-on-surface font-bold">{worker.name}</p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">{worker.email}</p>
                          {worker.providedByOrganizer && (
                            <p className="font-body-sm text-body-sm text-on-surface-variant">via {worker.providedByOrganizer}</p>
                          )}
                          {!worker.linked && (
                            <p className="font-body-sm text-body-sm text-tertiary">{t('admin.workers.notLinked')}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-stack-md py-3">
                      <StatusBadge label={worker.temporary ? `${worker.type} • Temp` : worker.type} tone={TYPE_TONE[worker.type]} />
                    </td>
                    <td className="px-stack-md py-3">
                      <StatusBadge label={worker.status} tone={STATUS_TONE[worker.status]} />
                    </td>
                    <td className="px-stack-md py-3 max-w-xs">
                      {worker.assignedEvents.length === 0 ? (
                        <span className="font-body-sm text-body-sm text-on-surface-variant">{t('admin.workers.unassigned')}</span>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {worker.assignedEvents.map((event) => (
                            <span
                              key={event.id}
                              className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-1 rounded-full bg-surface-variant text-on-surface-variant font-label-sm text-label-sm"
                            >
                              {event.title}
                              <button
                                type="button"
                                onClick={() => unassignEvent(worker, event.id)}
                                aria-label={t('admin.workers.unassign')}
                                className="w-4 h-4 rounded-full hover:bg-outline-variant flex items-center justify-center"
                              >
                                <span className="material-symbols-outlined text-[14px]">close</span>
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                      {assigningId === worker.id ? (
                        <select
                          autoFocus
                          className={`${ADMIN_INPUT} mt-2 w-full`}
                          defaultValue=""
                          onChange={(e) => assignEvent(worker, e.target.value)}
                          onBlur={() => setAssigningId(null)}
                        >
                          <option value="" disabled>
                            {t('admin.workers.chooseEvent')}
                          </option>
                          {events
                            .filter((event) => !worker.assignedEvents.some((a) => a.id === event.id))
                            .map((event) => (
                              <option key={event.id} value={event.id}>
                                {event.title} ({event.date_label})
                              </option>
                            ))}
                        </select>
                      ) : (
                        <button type="button" onClick={() => setAssigningId(worker.id)} className="mt-2 font-label-sm text-label-sm text-primary hover:underline">
                          {t('admin.workers.assignToEvent')}
                        </button>
                      )}
                    </td>
                    <td className="px-stack-md py-3">
                      <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => toggleStatus(worker)} className={ADMIN_BUTTON_GHOST}>
                          {worker.status === 'Active' ? t('admin.workers.setPassive') : t('admin.workers.reactivate')}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </>
  )
}

export default AdminWorkers
