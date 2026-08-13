import { useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import Footer from './Footer'
import TopNavBar from './TopNavBar'
import { getEventById } from '../data/events'
import { getTicketTier, ticketPrice } from '../data/tickets'
import { useLanguage } from '../i18n/LanguageContext'
import { formatPriceI18n, localizeEvent } from '../i18n/localizeEvent'
import type { AppMessages } from '../i18n/appMessages'

function tierCopy(tierId: string, t: AppMessages) {
  const key = tierId as keyof AppMessages['tickets']['tiers']
  return t.tickets.tiers[key]
}

/* -----------------------------
   Card formatting helpers
----------------------------- */

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ')
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  return digits.length > 2
    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
    : digits
}

function formatCvc(value: string) {
  return value.replace(/\D/g, '').slice(0, 4)
}

function formatCardName(value: string) {
  return value
    .replace(/[^a-zA-Z\s'-]/g, '')
    .toUpperCase()
    .slice(0, 22)
}

/* -----------------------------
   Field
----------------------------- */

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string
  hint?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-800">
          {label}
        </label>

        {hint && !error && (
          <span className="text-xs text-slate-400">
            {hint}
          </span>
        )}
      </div>

      {children}

      {error && (
        <p className="text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}

const INPUT_CLASS =
  'h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10'

/* -----------------------------
   3D Credit Card
----------------------------- */

function CreditCardPreview({
  number,
  name,
  expiry,
  cvc,
  card,
  expiresLabel,
}: {
  number: string
  name: string
  expiry: string
  cvc: string
  card: AppMessages['payment']['card']
  expiresLabel: string
}) {
  return (
    <div className="group w-full [perspective:1200px]">
      <div
        className="
          relative
          h-[220px]
          w-full
          max-w-[390px]
          mx-auto
          transition-transform
          duration-700
          [transform-style:preserve-3d]
          group-hover:[transform:rotateY(180deg)]
        "
      >
        {/* =========================
            FRONT
        ========================== */}
        <div
          className="
            absolute
            inset-0
            overflow-hidden
            rounded-[24px]
            p-6
            text-white
            shadow-[0_25px_55px_rgba(76,29,149,0.28)]
            [backface-visibility:hidden]
            bg-gradient-to-br
            from-violet-600
            via-indigo-600
            to-slate-900
          "
        >
          {/* decorative glow */}
          <div
            className="
              absolute
              -right-20
              -top-24
              h-56
              w-56
              rounded-full
              bg-white/15
              blur-2xl
            "
          />

          <div
            className="
              absolute
              -bottom-24
              -left-20
              h-48
              w-48
              rounded-full
              bg-fuchsia-400/10
              blur-3xl
            "
          />

          <div className="relative z-10 flex h-full flex-col justify-between">
            {/* top */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60">
                  MeetPoint
                </p>

                <p className="mt-1 text-sm font-semibold">
                  {card.eventPass}
                </p>
              </div>

              {/* chip */}
              <div
                className="
                  h-9
                  w-12
                  overflow-hidden
                  rounded-lg
                  border
                  border-white/30
                  bg-gradient-to-br
                  from-yellow-100
                  via-yellow-300
                  to-yellow-500
                  shadow-inner
                "
              >
                <div className="grid h-full w-full grid-cols-2 grid-rows-2 opacity-40">
                  <span className="border-r border-b border-yellow-700/40" />
                  <span className="border-b border-yellow-700/40" />
                  <span className="border-r border-yellow-700/40" />
                  <span />
                </div>
              </div>
            </div>

            {/* number */}
            <div>
              <p className="font-mono text-[19px] tracking-[0.17em] text-white drop-shadow-md">
                {number || '•••• •••• •••• ••••'}
              </p>
            </div>

            {/* bottom */}
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[8px] uppercase tracking-[0.16em] text-white/50">
                  {card.cardholder}
                </p>

                <p className="mt-1 max-w-[190px] truncate text-xs font-semibold tracking-wide">
                  {name || 'CARDHOLDER NAME'}
                </p>
              </div>

              <div>
                <p className="text-[8px] uppercase tracking-[0.16em] text-white/50">
                  {expiresLabel}
                </p>

                <p className="mt-1 text-xs font-semibold">
                  {expiry || 'MM/YY'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* =========================
            BACK
        ========================== */}
        <div
          className="
            absolute
            inset-0
            overflow-hidden
            rounded-[24px]
            bg-gradient-to-br
            from-slate-800
            via-slate-900
            to-black
            text-white
            shadow-[0_25px_55px_rgba(15,23,42,0.3)]
            [backface-visibility:hidden]
            [transform:rotateY(180deg)]
          "
        >
          <div className="flex h-full flex-col justify-between py-6">
            {/* magnetic stripe */}
            <div className="mt-1 h-11 w-full bg-black/80" />

            {/* cvc */}
            <div className="px-6">
              <p className="mb-2 text-[8px] uppercase tracking-[0.15em] text-white/50">
                {card.authorizedSignature}
              </p>

              <div className="flex items-center gap-3">
                <div className="h-9 flex-1 rounded-md bg-white/90" />

                <div className="flex h-9 w-14 items-center justify-center rounded-md bg-white text-xs font-bold tracking-wider text-slate-700">
                  {cvc || '•••'}
                </div>
              </div>
            </div>

            {/* info */}
            <div className="px-6 pb-1">
              <p className="text-[8px] leading-4 text-white/40">
                {card.demoNote}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* hover hint */}
      <p className="mt-4 text-center text-xs text-slate-400">
        {card.hoverHint}
      </p>
    </div>
  )
}

/* -----------------------------
   Payment page
----------------------------- */

function PaymentInformation() {
  const { lang, app: t } = useLanguage()
  const { eventId } = useParams()
  const [searchParams] = useSearchParams()

  const rawEvent = eventId
    ? getEventById(eventId)
    : undefined

  const event = rawEvent ? localizeEvent(rawEvent, lang) : undefined

  const tierMeta = tierCopy(searchParams.get('ticket') ?? '', t)
  const tier = getTicketTier(searchParams.get('ticket'))

  const [number, setNumber] = useState('')
  const [name, setName] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [paid, setPaid] = useState(false)

  if (!event) {
    return <Navigate replace to="/events" />
  }

  if (!tier) {
    return (
      <Navigate
        replace
        to={`/events/${event.id}/tickets`}
      />
    )
  }

  const total = ticketPrice(event.price, tier)

  function handleSubmit(submitEvent: React.FormEvent) {
    submitEvent.preventDefault()

    const nextErrors: Record<string, string> = {}

    if (number.replace(/\s/g, '').length !== 16) {
      nextErrors.number = t.payment.errors.cardDigits
    }

    if (!name.trim()) {
      nextErrors.name = t.payment.errors.cardName
    }

    if (expiry.length !== 5) {
      nextErrors.expiry = t.payment.errors.expiryFormat
    } else {
      const month = Number(expiry.slice(0, 2))

      if (month < 1 || month > 12) {
        nextErrors.expiry = t.payment.errors.expiryMonth
      }
    }

    if (cvc.length < 3) {
      nextErrors.cvc = t.payment.errors.cvcDigits
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setPaid(true)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9ff]">
      {/* NAVBAR */}
      <TopNavBar />

      <main
        className="
          flex-grow
          w-full
          max-w-container-max
          mx-auto
          px-margin-mobile
          md:px-margin-desktop
          pt-8
          pb-20
        "
      >
        {paid ? (
          /* =========================
             SUCCESS
          ========================== */
          <div className="mx-auto flex max-w-lg flex-col items-center rounded-3xl border border-slate-200 bg-white px-8 py-16 text-center shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-violet-50">
              <span className="material-symbols-outlined text-[42px] text-violet-600">
                check_circle
              </span>
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-violet-600">
              {t.payment.confirmed}
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              {t.payment.going}
            </h1>

            <p className="mt-4 max-w-md text-sm leading-6 text-slate-500">
              {t.payment.confirmedDesc
                .replace('{tier}', tierMeta?.name ?? '')
                .replace('{event}', event.title)}{' '}
              {t.payment.confirmedReady}
            </p>

            <Link
              to={`/events/${event.id}`}
              className="
                mt-8
                inline-flex
                h-12
                items-center
                gap-2
                rounded-xl
                bg-violet-600
                px-6
                text-sm
                font-semibold
                text-white
                transition-all
                hover:-translate-y-0.5
                hover:bg-violet-700
                hover:shadow-lg
                hover:shadow-violet-500/20
              "
            >
              <span className="material-symbols-outlined text-[18px]">
                arrow_back
              </span>

              {t.payment.backToEvent}
            </Link>
          </div>
        ) : (
          <>
            {/* BACK */}
            <Link
              to={`/events/${event.id}/tickets`}
              className="
                group
                inline-flex
                items-center
                gap-1.5
                text-sm
                font-medium
                text-slate-500
                transition-colors
                hover:text-violet-600
              "
            >
              <span
                className="
                  material-symbols-outlined
                  text-[18px]
                  transition-transform
                  group-hover:-translate-x-1
                "
              >
                arrow_back
              </span>

              {t.payment.backToTickets}
            </Link>

            {/* HEADER */}
            <div className="mt-7 mb-10">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                  2
                </div>

                <div className="h-px w-12 bg-violet-200" />

                <span className="text-xs font-semibold text-slate-400">
                  {t.payment.paymentLabel}
                </span>
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-violet-600">
                {t.payment.step2}
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                {t.payment.title}
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                {t.payment.ticketTierFor
                  .replace('{tier}', tierMeta?.name ?? '')
                  .replace('{event}', event.title)}
              </p>
            </div>

            {/* CONTENT */}
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              {/* LEFT */}
              <form
                id="payment-form"
                onSubmit={handleSubmit}
                className="lg:col-span-7 flex flex-col gap-7"
              >
                {/* CARD */}
                <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.06)] md:p-7">
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
                      {t.payment.yourCard}
                    </p>

                    <h2 className="mt-1 text-lg font-bold text-slate-900">
                      {t.payment.cardDetails}
                    </h2>
                  </div>

                  <CreditCardPreview
                    number={number}
                    name={name}
                    expiry={expiry}
                    cvc={cvc}
                    card={t.payment.card}
                    expiresLabel={t.payment.expires}
                  />
                </section>

                {/* FORM */}
                <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_35px_rgba(15,23,42,0.06)] md:p-7">
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
                      {t.payment.paymentMethod}
                    </p>

                    <h2 className="mt-1 text-lg font-bold text-slate-900">
                      {t.payment.enterCard}
                    </h2>
                  </div>

                  <div className="flex flex-col gap-5">
                    <Field
                      label={t.payment.cardNumber}
                      error={errors.number}
                    >
                      <input
                        className={INPUT_CLASS}
                        inputMode="numeric"
                        autoComplete="cc-number"
                        placeholder="4532 3100 9999 1049"
                        value={number}
                        onChange={(input) =>
                          setNumber(
                            formatCardNumber(
                              input.target.value,
                            ),
                          )
                        }
                      />
                    </Field>

                    <Field
                      label={t.payment.cardholder}
                      error={errors.name}
                    >
                      <input
                        className={INPUT_CLASS}
                        autoComplete="cc-name"
                        placeholder="ADA LOVELACE"
                        value={name}
                        onChange={(input) =>
                          setName(
                            formatCardName(
                              input.target.value,
                            ),
                          )
                        }
                      />
                    </Field>

                    <div className="grid grid-cols-2 gap-4">
                      <Field
                        label={t.payment.expires}
                        error={errors.expiry}
                      >
                        <input
                          className={INPUT_CLASS}
                          inputMode="numeric"
                          autoComplete="cc-exp"
                          placeholder="MM/YY"
                          value={expiry}
                          onChange={(input) =>
                            setExpiry(
                              formatExpiry(
                                input.target.value,
                              ),
                            )
                          }
                        />
                      </Field>

                      <Field
                        label={t.payment.cvc}
                        hint={t.payment.cvcHint}
                        error={errors.cvc}
                      >
                        <input
                          className={INPUT_CLASS}
                          inputMode="numeric"
                          autoComplete="cc-csc"
                          placeholder="123"
                          value={cvc}
                          onChange={(input) =>
                            setCvc(
                              formatCvc(
                                input.target.value,
                              ),
                            )
                          }
                        />
                      </Field>
                    </div>
                  </div>
                </section>
              </form>

              {/* RIGHT */}
              <aside className="w-full lg:col-span-5 lg:sticky lg:top-24">
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_15px_45px_rgba(15,23,42,0.08)]">
                  <div className="p-6 md:p-7">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">
                          {t.payment.yourOrder}
                        </p>

                        <h3 className="mt-1 text-xl font-bold text-slate-900">
                          {t.payment.orderSummary}
                        </h3>
                      </div>

                      <span className="material-symbols-outlined text-[22px] text-violet-500">
                        shopping_bag
                      </span>
                    </div>

                    {/* ticket */}
                    <div className="mt-6 rounded-2xl bg-slate-50 p-4">
                      <div className="flex items-center gap-4">
                        <div
                          className="
                            h-16
                            w-16
                            shrink-0
                            rounded-xl
                            bg-cover
                            bg-center
                            bg-slate-200
                          "
                          style={{
                            backgroundImage: `url('${event.image}')`,
                          }}
                        />

                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-900">
                            {event.title}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {t.payment.ticketLine.replace('{tier}', tierMeta?.name ?? '')}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* prices */}
                    <div className="mt-6 flex flex-col gap-4">
                      <div className="flex items-center justify-between text-sm text-slate-500">
                        <span>{t.payment.ticketLine.replace('{tier}', tierMeta?.name ?? '')}</span>

                        <span className="font-medium text-slate-800">
                          {formatPriceI18n(total, t)}
                        </span>
                      </div>

                      <div className="h-px bg-slate-200" />

                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-slate-700">
                          {t.tickets.total}
                        </span>

                        <span className="text-2xl font-bold tracking-tight text-slate-900">
                          {formatPriceI18n(total, t)}
                        </span>
                      </div>
                    </div>

                    {/* CTA */}
                    <button
                      type="submit"
                      form="payment-form"
                      className="
                        mt-7
                        flex
                        h-14
                        w-full
                        items-center
                        justify-center
                        gap-2
                        rounded-xl
                        bg-violet-600
                        text-sm
                        font-bold
                        text-white
                        transition-all
                        duration-300
                        hover:-translate-y-0.5
                        hover:bg-violet-700
                        hover:shadow-lg
                        hover:shadow-violet-500/20
                        active:translate-y-0
                      "
                    >
                      <span className="material-symbols-outlined text-[19px]">
                        lock
                      </span>

                      {total === 0
                        ? t.payment.confirmSpot
                        : t.payment.payAmount.replace(
                            '{amount}',
                            formatPriceI18n(total, t),
                          )}
                    </button>

                    <div className="mt-5 flex items-start gap-2">
                      <span className="material-symbols-outlined mt-0.5 text-[16px] text-slate-400">
                        verified_user
                      </span>

                      <p className="text-[11px] leading-5 text-slate-400">
                        {t.payment.demoNote}
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default PaymentInformation