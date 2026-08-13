import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Footer from './Footer'
import TopNavBar from './TopNavBar'
import { getEventById } from '../data/events'
import { TICKET_TIERS, ticketPrice } from '../data/tickets'
import { useLanguage } from '../i18n/LanguageContext'
import { formatPriceI18n, localizeEvent } from '../i18n/localizeEvent'
import type { AppMessages } from '../i18n/appMessages'

function tierCopy(tierId: string, t: AppMessages) {
  const key = tierId as keyof AppMessages['tickets']['tiers']
  return t.tickets.tiers[key]
}

function SelectTicket() {
  const { lang, app: t } = useLanguage()
  const { eventId } = useParams()
  const navigate = useNavigate()

  const rawEvent = eventId ? getEventById(eventId) : undefined
  const event = rawEvent ? localizeEvent(rawEvent, lang) : undefined

  const [selected, setSelected] = useState(TICKET_TIERS[0]?.id)

  if (!event) {
    return (
      <div className="min-h-screen bg-surface flex flex-col">
        <TopNavBar />

        <main className="flex flex-1 items-center justify-center px-6 py-20">
          <div className="text-center">
            <span className="material-symbols-outlined text-[48px] text-outline">
              event_busy
            </span>

            <h1 className="mt-4 text-2xl font-bold text-on-surface">
              {t.tickets.notFound}
            </h1>

            <Link
              to="/events"
              className="inline-flex mt-6 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-on-primary"
            >
              <span className="material-symbols-outlined text-[18px]">
                arrow_back
              </span>
              {t.tickets.browseEvents}
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    )
  }

  const selectedTier = TICKET_TIERS.find(
    (tier) => tier.id === selected,
  )

  if (!selectedTier) return null

  const selectedPrice = ticketPrice(event.price, selectedTier)

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* NAVBAR */}
      <TopNavBar />

      <main className="flex-grow w-full">
        <div className="w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-8 pb-20">

          {/* BACK */}
          <Link
            to={`/events/${event.id}`}
            className="
              group
              inline-flex
              items-center
              gap-2
              text-sm
              font-medium
              text-on-surface-variant
              hover:text-primary
              transition-colors
              mb-8
            "
          >
            <span className="material-symbols-outlined text-[18px] transition-transform group-hover:-translate-x-1">
              arrow_back
            </span>

            {t.tickets.backToEvent}
          </Link>

          {/* HEADER */}
          <div className="mb-10 max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="
                  inline-flex
                  items-center
                  rounded-full
                  bg-primary-container
                  px-3
                  py-1
                  text-xs
                  font-bold
                  uppercase
                  tracking-wider
                  text-on-primary-container
                "
              >
                {t.tickets.step1}
              </span>

              <span className="text-sm text-on-surface-variant">
                {t.tickets.chooseTicket}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-on-surface">
              {t.tickets.selectTitle}
            </h1>

            <p className="mt-4 text-base leading-7 text-on-surface-variant">
              {t.tickets.selectSubtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-on-surface-variant">
              <span className="font-semibold text-on-surface">
                {event.title}
              </span>

              <span className="text-outline">•</span>

              <span>{event.date}</span>

              <span className="text-outline">•</span>

              <span>{event.venue}</span>
            </div>
          </div>

          {/* CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* LEFT — TICKETS */}
            <section className="lg:col-span-8">

              <div className="mb-4">
                <h2 className="text-xl font-bold text-on-surface">
                  {t.tickets.availableTickets}
                </h2>

                <p className="mt-1 text-sm text-on-surface-variant">
                  {t.tickets.selectOne}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {TICKET_TIERS.map((tier) => {
                  const price = ticketPrice(rawEvent!.price, tier)
                  const isSelected = selected === tier.id
                  const copy = tierCopy(tier.id, t)

                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelected(tier.id)}
                      className={`
                        group
                        relative
                        w-full
                        text-left
                        rounded-2xl
                        border
                        p-5
                        md:p-6
                        transition-all
                        duration-200
                        ${
                          isSelected
                            ? 'border-primary bg-primary/5 shadow-[0_8px_30px_rgba(96,99,238,0.12)]'
                            : 'border-outline-variant bg-surface-lowest hover:border-primary/50 hover:-translate-y-0.5'
                        }
                      `}
                    >
                      {/* Selected indicator */}
                      <div
                        className={`
                          absolute
                          right-5
                          top-5
                          flex
                          h-6
                          w-6
                          items-center
                          justify-center
                          rounded-full
                          border-2
                          transition-all
                          ${
                            isSelected
                              ? 'border-primary bg-primary'
                              : 'border-outline-variant bg-transparent'
                          }
                        `}
                      >
                        {isSelected && (
                          <span className="material-symbols-outlined text-[15px] text-on-primary">
                            check
                          </span>
                        )}
                      </div>

                      <div className="pr-10">

                        {/* TITLE */}
                        <div className="flex flex-wrap items-center gap-2">
                          <h3
                            className={`
                              text-lg
                              font-bold
                              ${
                                isSelected
                                  ? 'text-primary'
                                  : 'text-on-surface'
                              }
                            `}
                          >
                            {copy.name}
                          </h3>

                          {tier.badge && (
                            <span
                              className="
                                rounded-full
                                bg-primary-container
                                px-2.5
                                py-1
                                text-[10px]
                                font-bold
                                uppercase
                                tracking-wider
                                text-on-primary-container
                              "
                            >
                              {t.tickets.popular}
                            </span>
                          )}
                        </div>

                        <p className="mt-2 max-w-2xl text-sm leading-6 text-on-surface-variant">
                          {copy.desc}
                        </p>

                        <div className="mt-5 flex items-end gap-2">
                          <span className="text-2xl font-bold text-on-surface">
                            {formatPriceI18n(price, t)}
                          </span>

                          {price === 0 && (
                            <span className="pb-1 text-xs font-medium text-on-surface-variant">
                              {t.tickets.freeEntry}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>

            {/* RIGHT — SUMMARY */}
            <aside className="lg:col-span-4 w-full lg:sticky lg:top-24">

              <div
                className="
                  overflow-hidden
                  rounded-3xl
                  border
                  border-outline-variant
                  bg-surface-lowest
                  shadow-[0_15px_45px_rgba(15,23,42,0.08)]
                "
              >

                {/* SUMMARY HEADER */}
                <div className="p-6 md:p-7">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-on-surface">
                      {t.tickets.summary}
                    </h2>

                    <span className="material-symbols-outlined text-primary">
                      receipt_long
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-on-surface-variant">
                    {t.tickets.selectedTicket}
                  </p>
                </div>

                {/* SELECTED TICKET */}
                <div className="mx-6 rounded-2xl bg-surface-container-low p-5">

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-primary">
                        {t.tickets.ticket}
                      </p>

                      <h3 className="mt-1 text-base font-bold text-on-surface">
                        {tierCopy(selectedTier.id, t).name}
                      </h3>
                    </div>

                    <span className="material-symbols-outlined text-primary">
                      confirmation_number
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                    {tierCopy(selectedTier.id, t).desc}
                  </p>
                </div>

                {/* TOTAL */}
                <div className="mt-6 border-t border-outline-variant px-6 pt-5 pb-6 md:px-7">

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-on-surface-variant">
                      {t.tickets.total}
                    </span>

                    <span className="text-2xl font-bold text-on-surface">
                      {formatPriceI18n(selectedPrice, t)}
                    </span>
                  </div>

                  {/* CTA */}
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/events/${event.id}/payment?ticket=${selected}`,
                      )
                    }
                    className="
                      mt-6
                      flex
                      h-14
                      w-full
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      bg-primary
                      text-sm
                      font-bold
                      text-on-primary
                      transition-all
                      duration-300
                      hover:-translate-y-0.5
                      hover:shadow-[0_8px_24px_rgba(96,99,238,0.25)]
                      active:translate-y-0
                    "
                  >
                    {t.tickets.continue}

                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </button>

                  <p className="mt-4 text-center text-[11px] leading-5 text-on-surface-variant">
                    You can review your selection before completing your booking.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default SelectTicket