import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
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
  const { admin: t } = useLanguage()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<EventCategory | 'All'>('All')
  const [unlisted, setUnlisted] = useState<string[]>([])

  const statusLabel = (value: EventStatus) => {
    if (value === 'Live') return t.eventStatus.live
    if (value === 'Full') return t.eventStatus.full
    return t.eventStatus.unlisted
  }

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
      { label: t.events.totalEvents, value: `${EVENTS.length}`, icon: 'event', iconBg: 'bg-primary-container/10', iconColor: 'text-primary' },
      { label: t.events.totalAttendees, value: formatAttendees(totalAttendees), icon: 'group', iconBg: 'bg-primary/10', iconColor: 'text-primary' },
      { label: t.events.atCapacity, value: `${fullCount}`, icon: 'event_busy', iconBg: 'bg-tertiary-container/10', iconColor: 'text-tertiary' },
      { label: t.events.unlisted, value: `${unlisted.length}`, icon: 'visibility_off', iconBg: 'bg-error-container/40', iconColor: 'text-error' },
    ]
  }, [unlisted, t])

  const visibleEvents = useMemo(() => {
    const query = search.trim().toLowerCase()
    return EVENTS.filter((event) => {
      if (query && !`${event.title} ${event.organizer.name}`.toLowerCase().includes(query)) return false
      if (category !== 'All' && event.category !== category) return false
      return true
    })
  }, [search, category])

  const countLabel =
    visibleEvents.length === 1
      ? `${visibleEvents.length} ${t.common.eventSingular}`
      : `${visibleEvents.length} ${t.common.eventPlural}`

  return (
    <>
      <PageHeader title={t.events.title} subtitle={t.events.subtitle}>
        <Link
          to="/events"
          className="px-4 py-2 bg-white border border-outline-variant rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-variant transition-colors flex items-center gap-2 shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px]">open_in_new</span>
          {t.events.publicView}
        </Link>
      </PageHeader>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {stats.map((stat) => (
          <StatCardView key={stat.label} stat={stat} />
        ))}
      </section>

      <Panel
        title={countLabel}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <input
              className={`${ADMIN_INPUT} w-48`}
              placeholder={t.events.searchPlaceholder}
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
                  {option === 'All' ? t.common.allCategories : option}
                </option>
              ))}
            </select>
          </div>
        }
      >
        {visibleEvents.length === 0 ? (
          <EmptyState message={t.events.empty} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left">
              <thead className="bg-surface-container-low border-b border-outline-variant">
                <tr className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  <th className="px-stack-md py-3">{t.events.colEvent}</th>
                  <th className="px-stack-md py-3">{t.events.colOrganizer}</th>
                  <th className="px-stack-md py-3">{t.events.colDate}</th>
                  <th className="px-stack-md py-3">{t.events.colCapacity}</th>
                  <th className="px-stack-md py-3">{t.events.colPrice}</th>
                  <th className="px-stack-md py-3">{t.events.colStatus}</th>
                  <th className="px-stack-md py-3 text-right">{t.events.colActions}</th>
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
                        <StatusBadge label={statusLabel(status)} tone={STATUS_TONE[status]} />
                      </td>
                      <td className="px-stack-md py-3">
                        <div className="flex justify-end gap-2">
                          <Link to={`/events/${event.id}`} className={ADMIN_BUTTON_GHOST}>
                            {t.common.view}
                          </Link>
                          <button type="button" onClick={() => toggleUnlisted(event.id)} className={ADMIN_BUTTON_GHOST}>
                            {status === 'Unlisted' ? t.events.relist : t.events.unlist}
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
