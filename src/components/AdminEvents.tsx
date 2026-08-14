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
  location: string
  image: string
  price: number
  attendees: number
  capacity: number
  published: boolean
  approved: boolean
  organizers: { name: string } | null
}

type EventStatus = 'Draft' | 'Pending Approval' | 'Live' | 'Full'

function statusOf(event: AdminEventRow): EventStatus {
  if (!event.published) return 'Draft'
  if (!event.approved) return 'Pending Approval'
  return event.attendees >= event.capacity ? 'Full' : 'Live'
}

const STATUS_TONE: Record<EventStatus, Tone> = {
  Draft: 'neutral',
  'Pending Approval': 'warning',
  Live: 'success',
  Full: 'warning',
}

const CATEGORY_FILTERS: (EventCategory | 'All')[] = ['All', ...EVENT_CATEGORIES]

function AdminEvents() {
  const [events, setEvents] = useState<AdminEventRow[]>([])
  const [loading, setLoading] = useState(true)
  const [actionError, setActionError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<EventCategory | 'All'>('All')

  async function loadEvents() {
    setLoading(true)
    const { data, error } = await supabase
      .from('events')
      .select('id, title, category, date_label, location, image, price, attendees, capacity, published, approved, organizers(name)')
      .order('created_at', { ascending: false })
    if (!error && data) setEvents(data as unknown as AdminEventRow[])
    setLoading(false)
  }

  useEffect(() => {
    loadEvents()
  }, [])

  async function approveEvent(eventId: string) {
    setActionError('')
    const { error } = await supabase.from('events').update({ approved: true }).eq('id', eventId)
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

  const stats: StatCard[] = useMemo(() => {
    const totalAttendees = events.reduce((sum, event) => sum + event.attendees, 0)
    const pendingCount = events.filter((event) => event.published && !event.approved).length
    return [
      { label: 'Total Events', value: `${events.length}`, icon: 'event', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
      { label: 'Total Attendees', value: formatAttendees(totalAttendees), icon: 'group', iconBg: 'bg-primary/10', iconColor: 'text-primary' },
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

  return (
    <>
      <PageHeader title="Events" subtitle="Approve organizer submissions and moderate published events.">
        <Link
          to="/events"
          className="px-4 py-2 bg-white border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-variant transition-colors flex items-center gap-2 shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px]">open_in_new</span>
          Public view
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
              placeholder="Search title or organizer"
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
                  {option === 'All' ? 'All categories' : option}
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
            <table className="w-full min-w-[860px] text-left">
              <thead className="bg-surface-container-low border-b border-outline-variant">
                <tr className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  <th className="px-stack-md py-3">Event</th>
                  <th className="px-stack-md py-3">Organizer</th>
                  <th className="px-stack-md py-3">Date</th>
                  <th className="px-stack-md py-3">Capacity</th>
                  <th className="px-stack-md py-3">Price</th>
                  <th className="px-stack-md py-3">Status</th>
                  <th className="px-stack-md py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {visibleEvents.map((event) => {
                  const status = statusOf(event)
                  const filled = Math.min(Math.round((event.attendees / event.capacity) * 100), 100)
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
                      <td className="px-stack-md py-3 font-body-sm text-body-sm text-on-surface-variant">
                        {formatPrice(event.price)}
                      </td>
                      <td className="px-stack-md py-3">
                        <StatusBadge label={status} tone={STATUS_TONE[status]} />
                      </td>
                      <td className="px-stack-md py-3">
                        <div className="flex justify-end gap-2">
                          <Link to={`/events/${event.id}`} className={ADMIN_BUTTON_GHOST}>
                            View
                          </Link>
                          {status === 'Pending Approval' && (
                            <button type="button" onClick={() => approveEvent(event.id)} className={ADMIN_BUTTON_PRIMARY}>
                              Approve
                            </button>
                          )}
                          {(status === 'Live' || status === 'Full') && (
                            <button type="button" onClick={() => unpublishEvent(event.id)} className={ADMIN_BUTTON_GHOST}>
                              Unpublish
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
    </>
  )
}

export default AdminEvents
