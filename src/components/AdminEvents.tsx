import { useTranslation } from 'react-i18next'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ADMIN_BUTTON_GHOST,
  ADMIN_BUTTON_PRIMARY,
  ADMIN_INPUT,
  EmptyState,
  PageHeader,
  Panel,
  StatCardView,
  StatusBadge,
  type StatCard,
  type Tone,
} from './AdminUI'
import { supabase } from '../lib/supabase'
import { EVENT_CATEGORIES, formatAttendees, formatPrice, type EventCategory } from '../data/events'

type AdminEventRow = {
  id: string
  title: string
  category: EventCategory
  date_label: string
  start_date: string
  location: string
  image: string
  price: number
  attendees: number
  capacity: number
  published: boolean
  approved: boolean
  worker_limit: number
  organizers: { name: string } | null
  worker_event_assignments: { worker_id: string }[]
}

type WorkerOption = {
  id: string
  name: string
  email: string
  status: 'Active' | 'Passive'
  busyDates: Set<string>
  unavailableDates: Set<string>
}

type EventStatus = 'Draft' | 'Pending Approval' | 'Live' | 'Full'

function statusOf(event: AdminEventRow): EventStatus {
  if (!event.published) return 'Draft'
  if (!event.approved) return 'Pending Approval'
  return event.attendees >= event.capacity ? 'Full' : 'Live'
}

const STATUS_LABEL_KEY: Record<EventStatus, string> = {
  Draft: 'admin.statuses.draft',
  'Pending Approval': 'admin.statuses.pendingApproval',
  Live: 'admin.statuses.live',
  Full: 'admin.statuses.full',
}

const STATUS_TONE: Record<EventStatus, Tone> = {
  Draft: 'neutral',
  'Pending Approval': 'warning',
  Live: 'success',
  Full: 'warning',
}

const CATEGORY_FILTERS: (EventCategory | 'All')[] = ['All', ...EVENT_CATEGORIES]

function StaffModal({
  event,
  workers,
  onClose,
  onAssign,
  onUnassign,
  error,
}: {
  event: AdminEventRow
  workers: WorkerOption[]
  onClose: () => void
  onAssign: (workerId: string) => void
  onUnassign: (workerId: string) => void
  error: string
}) {
  const { t } = useTranslation()
  const assignedIds = useMemo(() => new Set(event.worker_event_assignments.map((a) => a.worker_id)), [event])

  const rows = workers
    .map((w) => {
      const assigned = assignedIds.has(w.id)
      const busyElsewhere = !assigned && w.busyDates.has(event.start_date)
      const markedUnavailable = !assigned && w.unavailableDates.has(event.start_date)
      const available = w.status === 'Active' && !busyElsewhere && !markedUnavailable
      return { ...w, assigned, busyElsewhere, markedUnavailable, available }
    })
    .sort((a, b) => Number(b.assigned) - Number(a.assigned) || Number(b.available) - Number(a.available))

  const atCapacity = event.worker_limit > 0 && assignedIds.size >= event.worker_limit

  return (
    <div className="fixed inset-0 z-[200] bg-black/40 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-white rounded-2xl shadow-modal p-stack-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-1">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">{event.title}</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              {event.date_label} — needs {event.worker_limit > 0 ? event.worker_limit : 'no set number of'} staff,{' '}
              {assignedIds.size} assigned
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label={t('admin.close')} className="text-on-surface-variant hover:text-primary transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {error && <p className="font-body-sm text-body-sm text-error mt-2">{error}</p>}

        <div className="mt-4 divide-y divide-outline-variant">
          {rows.length === 0 && <p className="py-stack-lg text-center font-body-sm text-body-sm text-on-surface-variant">{t('admin.events.noWorkers')}</p>}
          {rows.map((w) => (
            <div key={w.id} className="py-stack-sm flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-label-md text-label-md text-on-surface font-bold truncate">{w.name}</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                  {w.status === 'Passive'
                    ? 'Passive'
                    : w.assigned
                      ? t('admin.events.assignedToThis')
                      : w.busyElsewhere
                        ? t('admin.events.busyElsewhere')
                        : w.markedUnavailable
                          ? t('admin.events.markedUnavailable')
                          : t('admin.events.available')}
                </p>
              </div>
              {w.assigned ? (
                <button type="button" onClick={() => onUnassign(w.id)} className={`${ADMIN_BUTTON_GHOST} shrink-0`}>
                  {t('admin.events.unassign')}
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!w.available || atCapacity}
                  onClick={() => onAssign(w.id)}
                  className={`${ADMIN_BUTTON_PRIMARY} shrink-0`}
                  title={atCapacity ? t('admin.events.limitReached') : !w.available ? t('admin.events.notAvailableThatDay') : undefined}
                >
                  {t('admin.events.assign')}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function AdminEvents() {
  const { t } = useTranslation()
  const [events, setEvents] = useState<AdminEventRow[]>([])
  const [workers, setWorkers] = useState<WorkerOption[]>([])
  const [loading, setLoading] = useState(true)
  const [actionError, setActionError] = useState('')
  const [staffError, setStaffError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<EventCategory | 'All'>('All')
  const [managingEventId, setManagingEventId] = useState<string | null>(null)

  async function loadEvents() {
    const { data, error } = await supabase
      .from('events')
      .select(
        'id, title, category, date_label, start_date, location, image, price, attendees, capacity, published, approved, worker_limit, organizers(name), worker_event_assignments(worker_id)',
      )
      .order('created_at', { ascending: false })
    const rows = (!error && data ? (data as unknown as AdminEventRow[]) : []) ?? []
    setEvents(rows)
    return rows
  }

  async function loadWorkers() {
    const [{ data: workerRows }, { data: assignments }, { data: unavailable }] = await Promise.all([
      supabase.from('workers').select('id, name, email, status'),
      supabase.from('worker_event_assignments').select('worker_id, events(start_date)'),
      supabase.from('worker_unavailable_dates').select('worker_id, unavailable_on'),
    ])

    const busyMap = new Map<string, Set<string>>()
    for (const a of (assignments ?? []) as unknown as { worker_id: string; events: { start_date: string } | null }[]) {
      if (!a.events) continue
      const set = busyMap.get(a.worker_id) ?? new Set<string>()
      set.add(a.events.start_date)
      busyMap.set(a.worker_id, set)
    }

    const unavailMap = new Map<string, Set<string>>()
    for (const u of (unavailable ?? []) as { worker_id: string; unavailable_on: string }[]) {
      const set = unavailMap.get(u.worker_id) ?? new Set<string>()
      set.add(u.unavailable_on)
      unavailMap.set(u.worker_id, set)
    }

    setWorkers(
      ((workerRows ?? []) as { id: string; name: string; email: string; status: 'Active' | 'Passive' }[]).map((w) => ({
        id: w.id,
        name: w.name,
        email: w.email,
        status: w.status,
        busyDates: busyMap.get(w.id) ?? new Set(),
        unavailableDates: unavailMap.get(w.id) ?? new Set(),
      })),
    )
  }

  async function loadAll() {
    setLoading(true)
    await Promise.all([loadEvents(), loadWorkers()])
    setLoading(false)
  }

  useEffect(() => {
    loadAll()
  }, [])

  async function approveEvent(event: AdminEventRow) {
    if (event.worker_limit > 0 && event.worker_event_assignments.length < event.worker_limit) {
      const proceed = window.confirm(
        `Only ${event.worker_event_assignments.length}/${event.worker_limit} staff are assigned to this event. Approve anyway?`,
      )
      if (!proceed) return
    }
    setActionError('')
    const { error } = await supabase.from('events').update({ approved: true }).eq('id', event.id)
    if (error) {
      setActionError(error.message)
      return
    }
    loadEvents()
  }

  async function unpublishEvent(eventId: string) {
    setActionError('')
    const { error } = await supabase.from('events').update({ published: false }).eq('id', eventId)
    if (error) {
      setActionError(error.message)
      return
    }
    loadEvents()
  }

  async function assignWorker(workerId: string) {
    if (!managingEventId) return
    setStaffError('')
    const { error } = await supabase.from('worker_event_assignments').insert({ worker_id: workerId, event_id: managingEventId })
    if (error) {
      setStaffError(error.message)
      return
    }
    await loadEvents()
    await loadWorkers()
  }

  async function unassignWorker(workerId: string) {
    if (!managingEventId) return
    setStaffError('')
    const { error } = await supabase
      .from('worker_event_assignments')
      .delete()
      .eq('worker_id', workerId)
      .eq('event_id', managingEventId)
    if (error) {
      setStaffError(error.message)
      return
    }
    await loadEvents()
    await loadWorkers()
  }

  const stats: StatCard[] = useMemo(() => {
    const totalAttendees = events.reduce((sum, event) => sum + event.attendees, 0)
    const pendingCount = events.filter((event) => event.published && !event.approved).length
    return [
      { label: t('admin.events.totalEvents'), value: `${events.length}`, icon: 'event', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
      { label: t('admin.events.totalAttendees'), value: formatAttendees(totalAttendees), icon: 'group', iconBg: 'bg-primary/10', iconColor: 'text-primary' },
      { label: 'Pending Approval', value: `${pendingCount}`, icon: 'hourglass_top', iconBg: 'bg-tertiary-container/10', iconColor: 'text-tertiary' },
      {
        label: 'Live',
        value: `${events.filter((event) => event.published && event.approved).length}`,
        icon: 'visibility',
        iconBg: 'bg-emerald-100',
        iconColor: 'text-emerald-700',
      },
    ]
  }, [events])

  const visibleEvents = useMemo(() => {
    const query = search.trim().toLowerCase()
    return events.filter((event) => {
      if (query && !`${event.title} ${event.organizers?.name ?? ''}`.toLowerCase().includes(query)) return false
      if (category !== 'All' && event.category !== category) return false
      return true
    })
  }, [events, search, category])

  const managingEvent = managingEventId ? events.find((e) => e.id === managingEventId) ?? null : null

  return (
    <>
      <PageHeader title={t('admin.events.title')} subtitle={t('admin.events.subtitle')}>
        <Link
          to="/events"
          className="px-4 py-2 bg-white border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-variant transition-colors flex items-center gap-2 shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px]">open_in_new</span>
          {t('admin.events.publicView')}
        </Link>
      </PageHeader>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {stats.map((stat) => (
          <StatCardView key={stat.label} stat={stat} />
        ))}
      </section>

      {actionError && <p className="font-body-sm text-body-sm text-error">{actionError}</p>}

      <Panel
        title={loading ? 'Loading…' : `${visibleEvents.length} ${visibleEvents.length === 1 ? 'event' : 'events'}`}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <input
              className={`${ADMIN_INPUT} w-48`}
              placeholder={t('admin.events.searchPlaceholder')}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <select
              className={ADMIN_INPUT}
              value={category}
              onChange={(event) => setCategory(event.target.value as EventCategory | 'All')}
            >
              {CATEGORY_FILTERS.map((option) => (
                <option key={option} value={option}>
                  {option === 'All' ? t('admin.events.allCategories') : option}
                </option>
              ))}
            </select>
          </div>
        }
      >
        {!loading && visibleEvents.length === 0 ? (
          <EmptyState message="No events match those filters." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] text-left">
              <thead className="bg-surface-container-low border-b border-outline-variant">
                <tr className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  <th className="px-stack-md py-3">{t('admin.events.event')}</th>
                  <th className="px-stack-md py-3">{t('admin.organizer')}</th>
                  <th className="px-stack-md py-3">{t('admin.date')}</th>
                  <th className="px-stack-md py-3">{t('admin.events.capacity')}</th>
                  <th className="px-stack-md py-3">{t('admin.events.staff')}</th>
                  <th className="px-stack-md py-3">{t('admin.events.price')}</th>
                  <th className="px-stack-md py-3">{t('admin.status')}</th>
                  <th className="px-stack-md py-3 text-right">{t('admin.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {visibleEvents.map((event) => {
                  const status = statusOf(event)
                  const filled = Math.min(Math.round((event.attendees / event.capacity) * 100), 100)
                  const staffCount = event.worker_event_assignments.length
                  const understaffed = event.worker_limit > 0 && staffCount < event.worker_limit
                  return (
                    <tr key={event.id} className="hover:bg-surface-container-low transition-colors">
                      <td className="px-stack-md py-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-lg bg-cover bg-center bg-surface-variant shrink-0"
                            style={{ backgroundImage: `url('${event.image}')` }}
                          />
                          <div>
                            <p className="font-label-md text-label-md text-on-surface font-bold">{event.title}</p>
                            <p className="font-body-sm text-body-sm text-on-surface-variant">
                              {event.category} • {event.location}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-stack-md py-3 font-body-sm text-body-sm text-on-surface-variant">
                        {event.organizers?.name ?? '—'}
                      </td>
                      <td className="px-stack-md py-3 font-body-sm text-body-sm text-on-surface-variant">{event.date_label}</td>
                      <td className="px-stack-md py-3">
                        <p className="font-body-sm text-body-sm text-on-surface">
                          {event.attendees} / {event.capacity}
                        </p>
                        <div className="w-24 bg-surface-variant rounded-full h-1.5 mt-1">
                          <div
                            className={`h-1.5 rounded-full ${filled >= 100 ? 'bg-tertiary' : 'bg-primary'}`}
                            style={{ width: `${filled}%` }}
                          />
                        </div>
                      </td>
                      <td className="px-stack-md py-3">
                        {event.worker_limit > 0 ? (
                          <span className={`font-body-sm text-body-sm ${understaffed ? 'text-tertiary' : 'text-on-surface'}`}>
                            {staffCount} / {event.worker_limit}
                          </span>
                        ) : (
                          <span className="font-body-sm text-body-sm text-on-surface-variant">—</span>
                        )}
                      </td>
                      <td className="px-stack-md py-3 font-body-sm text-body-sm text-on-surface-variant">
                        {formatPrice(event.price)}
                      </td>
                      <td className="px-stack-md py-3">
                        <StatusBadge label={t(STATUS_LABEL_KEY[status])} tone={STATUS_TONE[status]} />
                      </td>
                      <td className="px-stack-md py-3">
                        <div className="flex justify-end gap-2 flex-wrap">
                          <Link to={`/events/${event.id}`} className={ADMIN_BUTTON_GHOST}>
                            {t('admin.view')}
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              setStaffError('')
                              setManagingEventId(event.id)
                            }}
                            className={ADMIN_BUTTON_GHOST}
                          >
                            {t('admin.events.staff')}
                          </button>
                          {status === 'Pending Approval' && (
                            <button type="button" onClick={() => approveEvent(event)} className={ADMIN_BUTTON_PRIMARY}>
                              {t('admin.approve')}
                            </button>
                          )}
                          {(status === 'Live' || status === 'Full') && (
                            <button type="button" onClick={() => unpublishEvent(event.id)} className={ADMIN_BUTTON_GHOST}>
                              {t('admin.events.unpublish')}
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      {managingEvent && (
        <StaffModal
          event={managingEvent}
          workers={workers}
          onClose={() => setManagingEventId(null)}
          onAssign={assignWorker}
          onUnassign={unassignWorker}
          error={staffError}
        />
      )}
    </>
  )
}

export default AdminEvents
