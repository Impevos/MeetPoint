import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Footer from './Footer'
import TopNavBar from './TopNavBar'
import { formatPrice, getEventById } from '../data/events'
import { fetchTierPricesForEvent, type ResolvedTicketTier } from '../data/eventPricing'

function SelectTicket() {
  const { t } = useTranslation()
  const { eventId } = useParams()
  const navigate = useNavigate()

  const event = eventId ? getEventById(eventId) : undefined

  const [tiers, setTiers] = useState<ResolvedTicketTier[]>([])
  const [tiersLoading, setTiersLoading] = useState(true)
  const [selected, setSelected] = useState<string>()

  useEffect(() => {
    if (!event) return
    let cancelled = false
    setTiersLoading(true)

    fetchTierPricesForEvent({ id: event.id, price: event.price }).then((resolved) => {
      if (cancelled) return
      setTiers(resolved)
      setSelected((current) => current ?? resolved[0]?.id)
      setTiersLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [event])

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
              {t('events.ticket.notFound')}
            </h1>

            <Link
              to="/events"
              className="inline-flex mt-6 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-on-primary"
            >
              <span className="material-symbols-outlined text-[18px]">
                arrow_back
              </span>
              {t('events.ticket.browseEvents')}
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    )
  }

  if (tiersLoading) {
    return (
      <div className="min-h-screen bg-surface flex flex-col">
        <TopNavBar />
        <main className="flex flex-1 items-center justify-center px-6 py-20">
          <p className="font-body-md text-body-md text-on-surface-variant">{t('events.ticket.loadingTiers')}</p>
        </main>
        <Footer />
      </div>
    )
  }

  const selectedTier = tiers.find((tier) => tier.id === selected)

  if (!selectedTier) return null

  const selectedPrice = selectedTier.price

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

            {t('events.ticket.backToEvent')}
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
                {t('events.ticket.step1')}
              </span>

              <span className="text-sm text-on-surface-variant">
                {t('events.ticket.chooseTicket')}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-on-surface">
              {t('events.ticket.selectTicket')}
            </h1>

            <p className="mt-4 text-base leading-7 text-on-surface-variant">
              {t('events.ticket.chooseSubtitle')}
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
                  {t('events.ticket.available')}
                </h2>

                <p className="mt-1 text-sm text-on-surface-variant">
                  {t('events.ticket.selectOne')}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {tiers.map((tier) => {
                  const price = tier.price
                  const isSelected = selected === tier.id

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
                            {tier.name}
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
                              {tier.badge}
                            </span>
                          )}
                        </div>

                        {/* DESCRIPTION */}
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-on-surface-variant">
                          {tier.description}
                        </p>

                        {/* PRICE */}
                        <div className="mt-5 flex items-end gap-2">
                          <span className="text-2xl font-bold text-on-surface">
                            {formatPrice(price)}
                          </span>

                          {price === 0 && (
                            <span className="pb-1 text-xs font-medium text-on-surface-variant">
                              {t('events.ticket.freeEntry')}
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
                      {t('events.ticket.summary')}
                    </h2>

                    <span className="material-symbols-outlined text-primary">
                      receipt_long
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-on-surface-variant">
                    {t('events.ticket.selectedTicket')}
                  </p>
                </div>

                {/* SELECTED TICKET */}
                <div className="mx-6 rounded-2xl bg-surface-container-low p-5">

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-primary">
                        {t('events.ticket.ticket')}
                      </p>

                      <h3 className="mt-1 text-base font-bold text-on-surface">
                        {selectedTier.name}
                      </h3>
                    </div>

                    <span className="material-symbols-outlined text-primary">
                      confirmation_number
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                    {selectedTier.description}
                  </p>
                </div>

                {/* TOTAL */}
                <div className="mt-6 border-t border-outline-variant px-6 pt-5 pb-6 md:px-7">

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-on-surface-variant">
                      {t('events.ticket.total')}
                    </span>

                    <span className="text-2xl font-bold text-on-surface">
                      {formatPrice(selectedPrice)}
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
                    {t('events.ticket.continueToPayment')}

                    <span className="material-symbols-outlined text-[18px]">
                      arrow_forward
                    </span>
                  </button>

                  <p className="mt-4 text-center text-[11px] leading-5 text-on-surface-variant">
                    {t('events.ticket.reviewNote')}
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