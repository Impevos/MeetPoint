import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ADMIN_BUTTON_GHOST,
  ADMIN_INPUT,
  EmptyState,
  PageHeader,
  Panel,
  StatCardView,
  StatusBadge,
  type StatCard,
  type Tone,
} from './AdminUI'
import { EVENTS, EVENT_CATEGORIES, formatAttendees, formatPrice, type EventCategory } from '../data/events'

type EventStatus = 'Live' | 'Full' | 'Unlisted'

/** Etkinliğin doluluk durumu — admin listesinde durum rozeti olarak gösterilir. */
function baseStatus(attendees: number, capacity: number): EventStatus {
  return attendees >= capacity ? 'Full' : 'Live'
}

const STATUS_TONE: Record<EventStatus, Tone> = {
  Live: 'success',
  Full: 'warning',
  Unlisted: 'neutral',
}

const CATEGORY_FILTERS: (EventCategory | 'All')[] = ['All', ...EVENT_CATEGORIES]

function AdminEvents() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<EventCategory | 'All'>('All')
  const [unlisted, setUnlisted] = useState<string[]>([])

  function statusOf(eventId: string, attendees: number, capacity: number): EventStatus {
    return unlisted.includes(eventId) ? 'Unlisted' : baseStatus(attendees, capacity)
  }

  function toggleUnlisted(eventId: string) {
    setUnlisted((current) =>
      current.includes(eventId) ? current.filter((id) => id !== eventId) : [...current, eventId],
    )
  }

  const stats: StatCard[] = useMemo(() => {
    const totalAttendees = EVENTS.reduce((sum, event) => sum + event.attendees, 0)
    const fullCount = EVENTS.filter((event) => event.attendees >= event.capacity).length
    return [
      { label: 'Total Events', value: `${EVENTS.length}`, icon: 'event', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
      { label: 'Total Attendees', value: formatAttendees(totalAttendees), icon: 'group', iconBg: 'bg-primary/10', iconColor: 'text-primary' },
      { label: 'At Capacity', value: `${fullCount}`, icon: 'event_busy', iconBg: 'bg-tertiary-container/10', iconColor: 'text-tertiary' },
      { label: 'Unlisted', value: `${unlisted.length}`, icon: 'visibility_off', iconBg: 'bg-error-container/40', iconColor: 'text-error' },
    ]
  }, [unlisted])

  const visibleEvents = useMemo(() => {
    const query = search.trim().toLowerCase()
    return EVENTS.filter((event) => {
      if (query && !`${event.title} ${event.organizer.name}`.toLowerCase().includes(query)) return false
      if (category !== 'All' && event.category !== category) return false
      return true
    })
  }, [search, category])

  return (
    <>
      <PageHeader title="Events" subtitle="Moderate published events, capacity, and visibility.">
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

      <Panel
        title={`${visibleEvents.length} ${visibleEvents.length === 1 ? 'event' : 'events'}`}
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
        {visibleEvents.length === 0 ? (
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
                  const status = statusOf(event.id, event.attendees, event.capacity)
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
                        {event.organizer.name}
                      </td>
                      <td className="px-stack-md py-3 font-body-sm text-body-sm text-on-surface-variant">{event.date}</td>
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
                          <button type="button" onClick={() => toggleUnlisted(event.id)} className={ADMIN_BUTTON_GHOST}>
                            {status === 'Unlisted' ? 'Relist' : 'Unlist'}
                          </button>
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
