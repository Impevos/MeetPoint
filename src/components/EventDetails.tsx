import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Footer from './Footer'
import TopNavBar from './TopNavBar'
import DigitalTicket from './DigitalTicket'
import {
  formatAttendees,
  formatPrice,
  getEventById,
} from '../data/events'

function generateTicketCode() {
  return `MP-TKT-${crypto
    .randomUUID()
    .replaceAll('-', '')
    .slice(0, 12)
    .toUpperCase()}`
}

function QuickInfo({
  icon,
  title,
  subtitle,
}: {
  icon: string
  title: string
  subtitle: string
}) {
  return (
    <div className="flex items-center gap-stack-sm">
      <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-primary shrink-0">
        <span className="material-symbols-outlined">{icon}</span>
      </div>

      <div>
        <p className="font-label-md text-label-md text-on-surface">
          {title}
        </p>

        <p className="font-body-sm text-body-sm text-on-surface-variant">
          {subtitle}
        </p>
      </div>
    </div>
  )
}

function EventNotFound() {
  return (
    <div className="font-body-md text-body-md bg-background min-h-screen flex flex-col pt-16">
      <TopNavBar />

      <main className="flex-grow flex flex-col items-center justify-center text-center gap-stack-sm px-margin-mobile py-stack-xl">
        <span className="material-symbols-outlined text-[40px] text-outline">
          event_busy
        </span>

        <h1 className="font-headline-lg text-headline-lg text-on-surface">
          This event doesn't exist
        </h1>

        <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
          The link may be out of date, or the event was removed by its organizer.
        </p>

        <Link
          to="/events"
          className="mt-stack-sm px-6 h-12 flex items-center bg-primary text-on-primary rounded-xl font-label-md text-label-md hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] transition-all"
        >
          Browse all events
        </Link>
      </main>

      <Footer />
    </div>
  )
}

function EventDetails() {
  const { eventId } = useParams()
  const navigate = useNavigate()

  const [showDigitalTicket, setShowDigitalTicket] = useState(false)
  const [ticketCode, setTicketCode] = useState('')

  const event = eventId ? getEventById(eventId) : undefined
  

  if (!event) {
    return <EventNotFound />
  }

  /*
   * EVENT CAPACITY
   */
  const joinedCount = event.attendees

  const spotsLeft = Math.max(
    event.capacity - joinedCount,
    0
  )

  const filledPercent = Math.min(
    Math.round((joinedCount / event.capacity) * 100),
    100
  )

  const isFull = spotsLeft === 0

  const almostFull =
    !isFull && spotsLeft <= event.capacity * 0.1

  /*
   * JOIN FLOW
   *
   * FREE EVENT:
   * Event Details → Digital Ticket
   *
   * PAID EVENT:
   * Event Details → Select Ticket → Payment → Digital Ticket
   */
  function handleJoinEvent() {
    if (isFull) return

    /*
     * FREE EVENT
     *
     * No ticket selection.
     * No payment.
     * Generate the ticket immediately
     * and show the digital ticket.
     */
    if (event.price === 0) {
      const code = generateTicketCode()

      setTicketCode(code)
      setShowDigitalTicket(true)

      return
    }

    /*
     * PAID EVENT
     *
     * Continue with the existing
     * ticket selection flow.
     */
    navigate(`/events/${event.id}/tickets`)
  }

  /*
   * FREE EVENT → DIGITAL TICKET
   *
   * We don't need a separate route yet.
   * The DigitalTicket component is shown directly.
   */
  if (showDigitalTicket) {
    return (
      <DigitalTicket
        event={event}
        ticketType="Free Entry"
        ticketCode={ticketCode}
        price={0}
        isPaid={false}
      />
    )
  }

  return (
    <div className="font-body-md text-body-md bg-background min-h-screen flex flex-col pt-16">
      <TopNavBar />

      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-stack-lg pb-stack-xl">

        {/* BACK TO EVENTS */}

        <Link
          to="/events"
          className="inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors mb-stack-md"
        >
          <span className="material-symbols-outlined text-[18px]">
            arrow_back
          </span>

          Back to events
        </Link>

        {/* EVENT BANNER */}

        <div className="w-full h-64 md:h-[420px] rounded-2xl overflow-hidden relative shadow-glow mb-stack-xl">

          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${event.image}')`,
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-inverse-surface/20 to-transparent" />

          <div className="absolute bottom-stack-lg left-stack-lg right-stack-lg md:bottom-stack-xl md:left-stack-xl">

            <div className="inline-flex items-center bg-surface-variant/80 backdrop-blur-md px-3 py-1 rounded-full mb-stack-sm border border-outline-variant/30">

              <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest">
                {event.category}
              </span>

            </div>

            <h1 className="font-display text-display text-white drop-shadow-md">
              {event.title}
            </h1>

          </div>
        </div>

        {/* CONTENT */}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">

          {/* LEFT COLUMN */}

          <div className="lg:col-span-8 flex flex-col space-y-stack-xl">

            {/* QUICK INFO */}

            <div className="flex flex-wrap gap-stack-lg pb-stack-lg border-b border-outline-variant">

              <QuickInfo
                icon="calendar_month"
                title={event.date}
                subtitle={event.time}
              />

              <QuickInfo
                icon="location_on"
                title={event.venue}
                subtitle={event.location}
              />

              <QuickInfo
                icon="group"
                title={`${formatAttendees(joinedCount)} joined`}
                subtitle={`${event.capacity} spot limit`}
              />

            </div>

            {/* ABOUT */}

            <section>

              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-stack-md">
                About this event
              </h2>

              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {event.description}
              </p>

            </section>

            {/* ORGANIZER */}

            <section className="bg-surface-lowest rounded-2xl p-stack-lg border border-outline-variant shadow-glow flex flex-col space-y-stack-md">

              <div className="flex items-center justify-between gap-stack-md">

                <div className="flex items-center gap-stack-md">

                  <img
                    src={event.organizer.avatar}
                    alt={event.organizer.name}
                    className="w-16 h-16 rounded-full object-cover border border-outline-variant shrink-0"
                  />

                  <div>

                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-1">
                      Organized by
                    </p>

                    <h3 className="font-headline-md text-headline-md text-on-surface">
                      {event.organizer.name}
                    </h3>

                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      {event.organizer.tagline}
                    </p>

                  </div>

                </div>

                <button
                  type="button"
                  className="hidden sm:flex items-center gap-1 px-6 py-2 rounded-lg border border-outline-variant bg-surface-lowest font-label-md text-label-md text-on-surface hover:bg-surface-variant hover:border-primary transition-colors shrink-0"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    mail
                  </span>

                  Message
                </button>

              </div>

              <div className="bg-surface-container-low rounded-xl p-stack-md border-l-4 border-primary">

                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-stack-xs">
                  Message from the organizer
                </p>

                <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                  {event.organizer.message}
                </p>

              </div>

            </section>

            {/* LOCATION */}

            <section>

              <h2 className="font-headline-md text-headline-md text-on-surface mb-stack-md">
                Location
              </h2>

              <div className="w-full rounded-2xl overflow-hidden border border-outline-variant shadow-glow bg-surface-lowest">

                <div className="h-56 bg-surface-container relative flex items-center justify-center">

                  <div className="absolute inset-0 bg-grid-pattern" />

                  <span className="material-symbols-outlined text-[40px] text-primary relative">
                    location_on
                  </span>

                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-stack-sm p-stack-md border-t border-outline-variant">

                  <div>

                    <p className="font-label-md text-label-md text-on-surface">
                      {event.venue}
                    </p>

                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {event.location}
                    </p>

                  </div>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${event.venue}, ${event.location}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 font-label-md text-label-md text-primary hover:underline"
                  >

                    <span className="material-symbols-outlined text-[18px]">
                      directions
                    </span>

                    Get directions

                  </a>

                </div>

              </div>

            </section>

          </div>

          {/* RIGHT COLUMN */}

          <aside className="lg:col-span-4 w-full lg:sticky lg:top-24">

            <div className="bg-surface-lowest rounded-2xl border border-outline-variant p-stack-lg shadow-modal flex flex-col space-y-stack-md">

              {/* PRICE */}

              <div className="flex items-baseline justify-between">

                <h3 className="font-headline-md text-headline-md text-on-surface">
                  {formatPrice(event.price)}
                </h3>

                {event.price > 0 && (
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    per person
                  </span>
                )}

              </div>

              {/* CAPACITY */}

              <div className="flex flex-col space-y-stack-sm pt-stack-md border-t border-outline-variant">

                <div className="flex items-center justify-between font-body-sm text-body-sm text-on-surface-variant">

                  <span>
                    {joinedCount} of {event.capacity} joined
                  </span>

                  <span>
                    {filledPercent}%
                  </span>

                </div>

                <div className="h-2 w-full rounded-full bg-surface-variant overflow-hidden">

                  <div
                    className={`h-full rounded-full transition-all ${
                      isFull
                        ? 'bg-error'
                        : 'bg-primary'
                    }`}
                    style={{
                      width: `${filledPercent}%`,
                    }}
                  />

                </div>

                {isFull ? (

                  <span className="font-label-md text-label-md text-error">
                    This event has reached its limit
                  </span>

                ) : (

                  <span
                    className={`font-label-md text-label-md ${
                      almostFull
                        ? 'text-tertiary-container'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {spotsLeft}{' '}
                    {spotsLeft === 1
                      ? 'spot'
                      : 'spots'}{' '}
                    left
                  </span>

                )}

              </div>

              {/* JOIN BUTTON */}

              <button
                type="button"
                disabled={isFull}
                onClick={handleJoinEvent}
                className={`w-full h-14 rounded-xl font-label-md text-label-md flex items-center justify-center gap-2 transition-all ${
                  isFull
                    ? 'bg-surface-variant text-on-surface-variant cursor-not-allowed'
                    : 'bg-primary text-on-primary hover:shadow-[0_4px_12px_rgba(96,99,238,0.3)]'
                }`}
              >

                {isFull
                  ? 'Event full'
                  : 'Join this event'}

              </button>

              {/* HELPER TEXT */}

              <p className="font-body-sm text-body-sm text-on-surface-variant text-center">

                {isFull
                  ? 'Follow the organizer to hear about the next one.'
                  : event.price === 0
                    ? 'Free entry. No payment is required.'
                    : 'Free cancellation any time before the event starts.'}

              </p>

            </div>

          </aside>

        </div>

      </main>

      <Footer />
    </div>
  )
}

export default EventDetails
