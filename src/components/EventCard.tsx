import { Link } from 'react-router-dom'
import { formatAttendees, formatPrice, type EventCategory, type EventItem } from '../data/events'

type BadgeVariant = 'neutral' | 'primary' | 'tertiary'

const CATEGORY_VARIANT: Record<EventCategory, BadgeVariant> = {
  Tech: 'primary',
  Workshop: 'tertiary',
  Art: 'tertiary',
  Music: 'neutral',
  Business: 'neutral',
  Sports: 'neutral',
}

function BadgePill({ label, variant }: { label: string; variant: BadgeVariant }) {
  if (variant === 'primary') {
    return (
      <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full font-label-sm text-label-sm border border-primary/20">
        {label}
      </span>
    )
  }
  if (variant === 'tertiary') {
    return (
      <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full font-label-sm text-label-sm border border-tertiary/20">
        {label}
      </span>
    )
  }
  return (
    <span className="bg-surface-lowest/90 backdrop-blur-sm text-on-surface px-3 py-1 rounded-full font-label-sm text-label-sm border border-outline-variant">
      {label}
    </span>
  )
}

function EventCard({
  event,
  large = false,
  showAttendees = false,
}: {
  event: EventItem
  large?: boolean
  showAttendees?: boolean
}) {
  return (
    <Link
      to={`/events/${event.id}`}
      className={`bg-surface-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-glow interactive-card flex flex-col group cursor-pointer ${
        large ? 'lg:col-span-2' : ''
      }`}
    >
      <div className={`w-full relative overflow-hidden bg-surface-variant ${large ? 'h-64' : 'h-48'}`}>
        <div
          className="bg-cover bg-center w-full h-full group-hover:scale-105 transition-transform duration-500"
          style={{ backgroundImage: `url('${event.image}')` }}
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {event.highlight && <BadgePill label={event.highlight} variant="neutral" />}
          <BadgePill label={event.category} variant={CATEGORY_VARIANT[event.category]} />
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow bg-gradient-to-t from-surface-container-low to-surface-lowest">
        <div className="flex justify-between items-start gap-4 mb-2">
          <h3
            className={`font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors ${
              large ? '' : 'leading-tight'
            }`}
          >
            {event.title}
          </h3>
          {event.price === 0 ? (
            <span className="font-label-md text-label-md font-semibold text-on-surface shrink-0">
              {formatPrice(event.price)}
            </span>
          ) : (
            <span className="font-headline-md text-headline-md text-primary shrink-0">{formatPrice(event.price)}</span>
          )}
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mb-4 line-clamp-2">{event.description}</p>
        <div className="mt-auto flex items-center justify-between gap-2 text-on-surface-variant font-body-sm text-body-sm pt-4 border-t border-outline-variant/50">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">calendar_month</span> {event.date}
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">location_on</span> {event.location}
            </span>
          </div>
          {showAttendees && (
            <span className="flex items-center gap-1 shrink-0">
              <span className="material-symbols-outlined text-[16px]">group</span> {formatAttendees(event.attendees)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

export default EventCard
