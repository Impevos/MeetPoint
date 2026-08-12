
import { Link } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import Footer from './Footer'
import TopNavBar from './TopNavBar'
import { formatPrice } from '../data/events'

type DigitalTicketProps = {
  event: {
    id: string
    title: string
    date: string
    time: string
    venue: string
    location: string
    image: string
    description?: string
  }
  ticketType: string
  ticketCode: string
  price: number
  isPaid: boolean
}

function DigitalTicket({
  event,
  ticketType,
  ticketCode,
  price,
  isPaid,
}: DigitalTicketProps) {

    
  return (
    <div className="font-body-md text-body-md bg-background min-h-screen flex flex-col pt-16">
      <TopNavBar />

      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-stack-xl pb-stack-xl">

       
        {/* SUCCESS HEADER */}
        {isPaid && (
        <div className="flex flex-col items-center text-center mb-stack-xl">
            <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center mb-stack-md">
            <span className="material-symbols-outlined text-[36px] text-primary">
                check_circle
            </span>
            </div>

            <h1 className="font-headline-lg text-headline-lg text-on-surface">
            Payment successful!
            </h1>

            <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mt-stack-sm">
            Your payment was successful and your ticket has been confirmed.
            </p>
        </div>
)}

        {/* DIGITAL TICKET */}
        <div className="max-w-5xl mx-auto">

          <div className="relative bg-surface-lowest rounded-3xl border border-outline-variant shadow-modal overflow-hidden">

            {/* TICKET */}
            <div className="flex flex-col lg:flex-row min-h-[330px]">

              {/* LEFT - EVENT IMAGE */}
              <div className="relative lg:w-[30%] min-h-[240px] lg:min-h-0 overflow-hidden">

                <img
                  src={event.image}
                  alt={event.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/30 to-transparent" />

                <div className="absolute bottom-stack-lg left-stack-lg right-stack-lg">
                  <p className="font-label-sm text-label-sm text-white/80 uppercase tracking-widest mb-2">
                    MeetPoint
                  </p>

                  <h2 className="font-headline-lg text-headline-lg text-white leading-tight">
                    {event.title}
                  </h2>
                </div>
              </div>

              {/* PERFORATION */}
              <div className="hidden lg:flex relative w-px border-l border-dashed border-outline-variant">
                <div className="absolute -top-4 -left-3 w-6 h-6 rounded-full bg-background" />
                <div className="absolute -bottom-4 -left-3 w-6 h-6 rounded-full bg-background" />
              </div>

              {/* MIDDLE - TICKET INFORMATION */}
              <div className="flex-1 p-stack-lg md:p-stack-xl flex flex-col justify-between">

                <div>

                  {/* TICKET HEADER */}
                  <div className="flex items-start justify-between gap-stack-md mb-stack-lg">

                    <div>
                      <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
                        Digital Ticket
                      </p>

                      <h3 className="font-headline-lg text-headline-lg text-on-surface mt-1">
                        {ticketType}
                      </h3>
                    </div>

                    {/* PAID / FREE */}
                    {isPaid ? (
                      <div className="text-right shrink-0">
                        <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                          Paid
                        </p>

                        <p className="font-headline-md text-headline-md text-on-surface mt-1">
                          {formatPrice(price)}
                        </p>
                      </div>
                    ) : (
                      <div className="px-3 py-1.5 rounded-full bg-primary-container shrink-0">
                        <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                          Free Entry
                        </span>
                      </div>
                    )}
                  </div>

                  {/* EVENT DETAILS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-stack-lg gap-y-stack-md">

                    {/* DATE */}
                    <div className="flex items-start gap-stack-sm">
                      <span className="material-symbols-outlined text-primary">
                        calendar_month
                      </span>

                      <div>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Date
                        </p>

                        <p className="font-label-md text-label-md text-on-surface mt-1">
                          {event.date}
                        </p>
                      </div>
                    </div>

                    {/* TIME */}
                    <div className="flex items-start gap-stack-sm">
                      <span className="material-symbols-outlined text-primary">
                        schedule
                      </span>

                      <div>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Time
                        </p>

                        <p className="font-label-md text-label-md text-on-surface mt-1">
                          {event.time}
                        </p>
                      </div>
                    </div>

                    {/* LOCATION */}
                    <div className="flex items-start gap-stack-sm sm:col-span-2">
                      <span className="material-symbols-outlined text-primary">
                        location_on
                      </span>

                      <div>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Venue
                        </p>

                        <p className="font-label-md text-label-md text-on-surface mt-1">
                          {event.venue}
                        </p>

                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          {event.location}
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* TICKET CODE */}
                <div className="mt-stack-lg pt-stack-md border-t border-outline-variant">

                  <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                    Ticket code
                  </p>

                  <p className="font-mono text-sm text-on-surface mt-1 tracking-[0.18em] break-all">
                    {ticketCode}
                  </p>

                </div>

              </div>

              {/* PERFORATION - MOBILE/TABLET */}
              <div className="lg:hidden border-t border-dashed border-outline-variant mx-stack-lg" />

              {/* RIGHT - QR CODE */}
              <div className="lg:w-[250px] flex flex-col items-center justify-center p-stack-lg md:p-stack-xl bg-surface-container-low">

                <div className="bg-white p-3 rounded-2xl border border-outline-variant shadow-glow">
                  <QRCodeSVG
                    value={ticketCode}
                    size={170}
                    level="H"
                    includeMargin
                  />
                </div>

                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mt-stack-md text-center">
                  Scan at entrance
                </p>

                <div className="flex items-center gap-1 mt-2">
                  <span className="material-symbols-outlined text-primary text-[18px]">
                    verified
                  </span>

                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {isPaid ? 'Paid ticket' : 'Free ticket'}
                  </span>
                </div>

              </div>

            </div>

            {/* BOTTOM CONFIRMATION BAR */}
            <div className="border-t border-outline-variant bg-surface-container-low px-stack-lg md:px-stack-xl py-stack-md">

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-stack-sm">

                <div className="flex items-start gap-stack-sm">

                  <span className="material-symbols-outlined text-primary">
                    {isPaid ? 'verified' : 'confirmation_number'}
                  </span>

                  <div>
                    <p className="font-label-md text-label-md text-on-surface">
                      {isPaid
                        ? 'Your ticket is confirmed'
                        : 'Your free registration is confirmed'}
                    </p>

                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      {isPaid
                        ? 'Keep this ticket ready when you arrive at the event.'
                        : 'No payment is required. Keep this ticket ready when you arrive.'}
                    </p>
                  </div>

                </div>

                <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                  {isPaid ? 'Confirmed' : 'Registered'}
                </span>

              </div>

            </div>

          </div>

          {/* ACTION BUTTONS */}
<div className="flex justify-center gap-4 mt-stack-lg">

  <Link
    to="/dashboard"
    className="h-12 px-6 flex items-center justify-center rounded-xl bg-primary text-on-primary font-label-md text-label-md hover:shadow-lg transition-all"
  >
    View My Tickets
  </Link>

  {isPaid && (
  <div className="flex justify-center mt-stack-lg">

    <Link
      to={`/events/${event.id}`}
      className="h-12 px-6 flex items-center justify-center rounded-xl border border-outline-variant bg-surface-lowest text-on-surface font-label-md text-label-md hover:bg-surface-variant hover:border-primary transition-colors"
    >
      Back to event
    </Link>

  </div>
)}
</div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default DigitalTicket