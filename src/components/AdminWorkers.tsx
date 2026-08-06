import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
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
import { EVENTS, getEventById } from '../data/events'
import { WORKERS, isWorkerAvailableForEvent, type WorkerAccount, type WorkerAccountType, type WorkerStatus } from '../data/workers'
import WorkerCalendar from './WorkerCalendar'

const STATUS_TONE: Record<WorkerStatus, Tone> = {
  Active: 'success',
  Passive: 'neutral',
}

const TYPE_TONE: Record<WorkerAccountType, Tone> = {
  Staff: 'primary',
  'Organizer-provided': 'warning',
}

const TYPE_FILTERS: (WorkerAccountType | 'All')[] = ['All', 'Staff', 'Organizer-provided']
const STATUS_FILTERS: (WorkerStatus | 'All')[] = ['All', 'Active', 'Passive']

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 px-margin-mobile" onClick={onClose}>
      <div
        className="w-full max-w-md bg-surface-lowest rounded-2xl shadow-modal border border-outline-variant overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-stack-lg border-b border-outline-variant flex items-center justify-between">
          <h2 className="font-headline-md text-headline-md text-on-surface">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="p-stack-lg">{children}</div>
      </div>
    </div>
  )
}

function AssignedEvents({
  worker,
  onRemove,
}: {
  worker: WorkerAccount
  onRemove: (eventId: string) => void
}) {
  if (worker.assignedEventIds.length === 0) {
    return <span className="font-body-sm text-body-sm text-on-surface-variant">Unassigned</span>
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {worker.assignedEventIds.map((eventId) => (
        <span
          key={eventId}
          className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-1 rounded-full bg-surface-variant text-on-surface-variant font-label-sm text-label-sm"
        >
          {getEventById(eventId)?.title ?? eventId}
          <button
            type="button"
            onClick={() => onRemove(eventId)}
            aria-label="Unassign"
            className="w-4 h-4 rounded-full hover:bg-outline-variant flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[14px]">close</span>
          </button>
        </span>
      ))}
    </div>
  )
}

function AddWorkerForm({ onAdd }: { onAdd: (worker: WorkerAccount) => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [type, setType] = useState<WorkerAccountType>('Staff')
  const [organizer, setOrganizer] = useState('')
  const [eventId, setEventId] = useState(EVENTS[0]?.id ?? '')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return

    onAdd({
      id: `w-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      accessCode: Math.random().toString(36).slice(2, 8),
      status: 'Active',
      type,
      assignedEventIds: eventId ? [eventId] : [],
      unavailableDates: [],
      temporary: type === 'Organizer-provided',
      providedByOrganizer: type === 'Organizer-provided' ? organizer.trim() || undefined : undefined,
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    })

    setName('')
    setEmail('')
    setOrganizer('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-stack-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
        <div className="flex flex-col gap-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">Name</label>
          <input className={ADMIN_INPUT} value={name} onChange={(e) => setName(e.target.value)} placeholder="Worker name" required />
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">Email</label>
          <input
            className={ADMIN_INPUT}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="worker@example.com"
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">Account type</label>
          <select className={ADMIN_INPUT} value={type} onChange={(e) => setType(e.target.value as WorkerAccountType)}>
            <option value="Staff">Staff</option>
            <option value="Organizer-provided">Organizer-provided (temporary)</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-label-sm text-label-sm text-on-surface-variant">Assign to event</label>
          <select className={ADMIN_INPUT} value={eventId} onChange={(e) => setEventId(e.target.value)}>
            {EVENTS.map((event) => (
              <option key={event.id} value={event.id}>
                {event.title}
              </option>
            ))}
          </select>
        </div>
        {type === 'Organizer-provided' && (
          <div className="flex flex-col gap-1 md:col-span-2">
            <label className="font-label-sm text-label-sm text-on-surface-variant">Provided by (organizer)</label>
            <input
              className={ADMIN_INPUT}
              value={organizer}
              onChange={(e) => setOrganizer(e.target.value)}
              placeholder="Organizer / team name"
            />
          </div>
        )}
      </div>
      {type === 'Organizer-provided' && (
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          This account will be marked temporary — remember to set it Passive once the event is over.
        </p>
      )}
      <button type="submit" className={`${ADMIN_BUTTON_PRIMARY} self-start`}>
        Create Worker Account
      </button>
    </form>
  )
}

function AdminWorkers() {
  const [workers, setWorkers] = useState<WorkerAccount[]>(WORKERS)
  const [search, setSearch] = useState('')
  const [type, setType] = useState<WorkerAccountType | 'All'>('All')
  const [status, setStatus] = useState<WorkerStatus | 'All'>('All')
  const [assigningId, setAssigningId] = useState<string | null>(null)
  const [calendarWorkerId, setCalendarWorkerId] = useState<string | null>(null)

  function toggleStatus(worker: WorkerAccount) {
    setWorkers((current) =>
      current.map((w) => (w.id === worker.id ? { ...w, status: w.status === 'Active' ? 'Passive' : 'Active' } : w)),
    )
  }

  function assignEvent(worker: WorkerAccount, eventId: string) {
    if (!eventId || worker.assignedEventIds.includes(eventId)) return
    if (!isWorkerAvailableForEvent(worker, eventId)) return
    setWorkers((current) =>
      current.map((w) => (w.id === worker.id ? { ...w, assignedEventIds: [...w.assignedEventIds, eventId] } : w)),
    )
    setAssigningId(null)
  }

  function unassignEvent(worker: WorkerAccount, eventId: string) {
    setWorkers((current) =>
      current.map((w) => (w.id === worker.id ? { ...w, assignedEventIds: w.assignedEventIds.filter((id) => id !== eventId) } : w)),
    )
  }

  function toggleUnavailable(worker: WorkerAccount, isoDate: string) {
    setWorkers((current) =>
      current.map((w) => {
        if (w.id !== worker.id) return w
        const isUnavailable = w.unavailableDates.includes(isoDate)
        return {
          ...w,
          unavailableDates: isUnavailable ? w.unavailableDates.filter((d) => d !== isoDate) : [...w.unavailableDates, isoDate],
        }
      }),
    )
  }

  const calendarWorker = calendarWorkerId ? workers.find((w) => w.id === calendarWorkerId) : undefined

  const stats: StatCard[] = useMemo(() => {
    const active = workers.filter((w) => w.status === 'Active').length
    const passive = workers.filter((w) => w.status === 'Passive').length
    const temporary = workers.filter((w) => w.temporary).length
    const assigned = workers.filter((w) => w.assignedEventIds.length > 0).length
    return [
      { label: 'Active Workers', value: `${active}`, icon: 'badge', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
      { label: 'Passive', value: `${passive}`, icon: 'block', iconBg: 'bg-surface-variant', iconColor: 'text-on-surface-variant' },
      { label: 'Organizer-provided', value: `${temporary}`, icon: 'group_add', iconBg: 'bg-tertiary-container/10', iconColor: 'text-tertiary' },
      { label: 'Assigned to an Event', value: `${assigned}`, icon: 'event_available', iconBg: 'bg-primary/10', iconColor: 'text-primary' },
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
      <PageHeader title="Workers" subtitle="Assign check-in staff to events and manage account access.">
      </PageHeader>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {stats.map((stat) => (
          <StatCardView key={stat.label} stat={stat} />
        ))}
      </section>

      <Panel title="Add a worker" padded>
        <AddWorkerForm onAdd={(worker) => setWorkers((current) => [worker, ...current])} />
      </Panel>

      <Panel
        title={`${visibleWorkers.length} ${visibleWorkers.length === 1 ? 'worker' : 'workers'}`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <input
              className={`${ADMIN_INPUT} w-48`}
              placeholder="Search name or email"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <select className={ADMIN_INPUT} value={type} onChange={(event) => setType(event.target.value as WorkerAccountType | 'All')}>
              {TYPE_FILTERS.map((option) => (
                <option key={option} value={option}>
                  {option === 'All' ? 'All types' : option}
                </option>
              ))}
            </select>
            <select className={ADMIN_INPUT} value={status} onChange={(event) => setStatus(event.target.value as WorkerStatus | 'All')}>
              {STATUS_FILTERS.map((option) => (
                <option key={option} value={option}>
                  {option === 'All' ? 'All statuses' : option}
                </option>
              ))}
            </select>
          </div>
        }
      >
        {visibleWorkers.length === 0 ? (
          <EmptyState message="No workers match those filters." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] text-left">
              <thead className="bg-surface-container-low border-b border-outline-variant">
                <tr className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  <th className="px-stack-md py-3">Worker</th>
                  <th className="px-stack-md py-3">Type</th>
                  <th className="px-stack-md py-3">Status</th>
                  <th className="px-stack-md py-3">Assigned Events</th>
                  <th className="px-stack-md py-3 text-right">Actions</th>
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
                      <AssignedEvents worker={worker} onRemove={(eventId) => unassignEvent(worker, eventId)} />
                      {assigningId === worker.id ? (
                        <select
                          autoFocus
                          className={`${ADMIN_INPUT} mt-2 w-full`}
                          defaultValue=""
                          onChange={(e) => assignEvent(worker, e.target.value)}
                          onBlur={() => setAssigningId(null)}
                        >
                          <option value="" disabled>
                            Choose event…
                          </option>
                          {EVENTS.filter((event) => !worker.assignedEventIds.includes(event.id)).map((event) => {
                            const available = isWorkerAvailableForEvent(worker, event.id)
                            return (
                              <option key={event.id} value={event.id} disabled={!available}>
                                {event.title} ({event.date}){available ? '' : ' — unavailable'}
                              </option>
                            )
                          })}
                        </select>
                      ) : (
                        <button type="button" onClick={() => setAssigningId(worker.id)} className="mt-2 font-label-sm text-label-sm text-primary hover:underline">
                          + Assign to event
                        </button>
                      )}
                    </td>
                    <td className="px-stack-md py-3">
                      <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => setCalendarWorkerId(worker.id)} className={ADMIN_BUTTON_GHOST}>
                          Calendar
                        </button>
                        <button type="button" onClick={() => toggleStatus(worker)} className={ADMIN_BUTTON_GHOST}>
                          {worker.status === 'Active' ? 'Set Passive' : 'Reactivate'}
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

      {calendarWorker && (
        <Modal title={`${calendarWorker.name}'s calendar`} onClose={() => setCalendarWorkerId(null)}>
          <WorkerCalendar worker={calendarWorker} onToggleUnavailable={(isoDate) => toggleUnavailable(calendarWorker, isoDate)} />
        </Modal>
      )}
    </>
  )
}

export default AdminWorkers
