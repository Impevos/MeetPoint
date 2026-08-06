import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import Footer from './Footer'
import TopNavBar from './TopNavBar'
import { formatPrice, getEventById } from '../data/events'
import { TICKET_TIERS, ticketPrice } from '../data/tickets'

function SelectTicket() {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const event = eventId ? getEventById(eventId) : undefined
  const [selected, setSelected] = useState(TICKET_TIERS[0].id)

  if (!event) return <Navigate replace to="/events" />

  return (
    <div className="font-body-md text-body-md bg-background min-h-screen flex flex-col pt-16">
      <TopNavBar />

      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-stack-lg pb-stack-xl">
        <Link
          to={`/events/${event.id}`}
          className="inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors mb-stack-md"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span> Back to event
        </Link>

        <div className="flex flex-col space-y-stack-xs mb-stack-lg">
          <p className="font-label-sm text-label-sm text-primary uppercase tracking-wider">Step 1 of 2 — ticket</p>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Select your ticket</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {event.title} · {event.date} · {event.venue}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="lg:col-span-8 flex flex-col space-y-stack-md">
            {TICKET_TIERS.map((tier) => {
              const price = ticketPrice(event.price, tier)
              const isSelected = selected === tier.id
              return (
                <label key={tier.id} className="block cursor-pointer">
                  <div
                    className={`flex items-start justify-between gap-stack-md p-stack-lg rounded-2xl border bg-surface-lowest shadow-glow transition-all ${
                      isSelected
                        ? 'border-primary ring-1 ring-primary'
                        : 'border-outline-variant hover:border-primary hover:bg-surface-container-low'
                    }`}
                  >
                    <div className="flex items-start gap-stack-md">
                      <input
                        type="radio"
                        name="ticket-tier"
                        value={tier.id}
                        checked={isSelected}
                        onChange={() => setSelected(tier.id)}
                        className="mt-1 w-4 h-4 border-outline-variant text-primary focus:ring-primary accent-primary cursor-pointer"
                      />
                      <div>
                        <div className="flex items-center gap-stack-sm">
                          <p
                            className={`font-label-md text-label-md ${isSelected ? 'text-primary' : 'text-on-surface'}`}
                          >
                            {tier.name}
                          </p>
                          {tier.badge && (
                            <span className="bg-primary-container text-on-primary-container px-2 py-0.5 rounded-full font-label-sm text-label-sm">
                              {tier.badge}
                            </span>
                          )}
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{tier.description}</p>
                      </div>
                    </div>
                    <p className="font-headline-md text-headline-md text-on-surface shrink-0">{formatPrice(price)}</p>
                  </div>
                </label>
              )
            })}
          </div>

          <aside className="lg:col-span-4 w-full lg:sticky lg:top-24">
            <div className="bg-surface-lowest rounded-2xl border border-outline-variant p-stack-lg shadow-modal flex flex-col space-y-stack-md">
              <h3 className="font-headline-md text-headline-md text-on-surface">Summary</h3>
              <div className="flex items-center justify-between font-body-md text-body-md text-on-surface-variant pt-stack-md border-t border-outline-variant">
                <span>Ticket</span>
                <span className="text-on-surface">{TICKET_TIERS.find((tier) => tier.id === selected)?.name}</span>
              </div>
              <div className="flex items-center justify-between font-body-md text-body-md text-on-surface-variant">
                <span>Total</span>
                <span className="font-headline-md text-headline-md text-on-surface">
                  {formatPrice(ticketPrice(event.price, TICKET_TIERS.find((tier) => tier.id === selected)!))}
                </span>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/events/${event.id}/payment?ticket=${selected}`)}
                className="w-full h-14 rounded-xl bg-primary text-on-primary font-label-md text-label-md hover:shadow-[0_4px_12px_rgba(96,99,238,0.3)] transition-all"
              >
                Continue to payment
              </button>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default SelectTicket
