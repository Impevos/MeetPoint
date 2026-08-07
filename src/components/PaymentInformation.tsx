
import { useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import Footer from './Footer'
import TopNavBar from './TopNavBar'
import DigitalTicket from './DigitalTicket'
import { formatPrice, getEventById } from '../data/events'
import { getTicketTier, ticketPrice } from '../data/tickets'

/** 16 haneye kadar rakam, 4'lü gruplar hâlinde */
function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ')
}

/** MM/YY */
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

function generateTicketCode() {
  return `MP-TKT-${crypto
    .randomUUID()
    .replaceAll('-', '')
    .slice(0, 12)
    .toUpperCase()}`
}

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
    <label className="flex flex-col gap-stack-xs">
      <span className="font-label-md text-label-md text-on-surface">
        {label}
      </span>

      {children}

      {error ? (
        <span className="font-body-sm text-body-sm text-error">
          {error}
        </span>
      ) : (
        hint && (
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {hint}
          </span>
        )
      )}
    </label>
  )
}

const INPUT_CLASS =
  'h-12 px-4 rounded-lg bg-surface-lowest border border-outline-variant font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors'

function CreditCardPreview({
  number,
  name,
  expiry,
  cvc,
}: {
  number: string
  name: string
  expiry: string
  cvc: string
}) {
  return (
    <div className="credit-card-preview w-full max-w-[480px]">
      <img
        src="/credit_card.png"
        alt="Credit card preview"
        className="w-full block"
      />

      <span className="credit-card-field credit-card-number">
        {number || '•••• •••• •••• ••••'}
      </span>

      <span className="credit-card-field credit-card-cvc">
        {cvc || '•••'}
      </span>

      <span className="credit-card-field credit-card-expiry">
        {expiry || 'MM/YY'}
      </span>

      <span className="credit-card-field credit-card-name">
        {name || 'CARDHOLDER NAME'}
      </span>
    </div>
  )
}

function PaymentInformation() {
  const { eventId } = useParams()
  const [searchParams] = useSearchParams()

  const event = eventId ? getEventById(eventId) : undefined
  const tier = getTicketTier(searchParams.get('ticket'))

  const [number, setNumber] = useState('')
  const [name, setName] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')

  const [errors, setErrors] = useState<Record<string, string>>({})

  const [paymentSuccessful, setPaymentSuccessful] = useState(false)
  const [ticketCode, setTicketCode] = useState('')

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
      nextErrors.number =
        'Enter all 16 digits of your card.'
    }

    if (!name.trim()) {
      nextErrors.name =
        'Enter the name printed on the card.'
    }

    if (expiry.length !== 5) {
      nextErrors.expiry =
        'Use the MM/YY format.'
    } else if (
      Number(expiry.slice(0, 2)) < 1 ||
      Number(expiry.slice(0, 2)) > 12
    ) {
      nextErrors.expiry =
        'Month must be 01-12.'
    }

    if (cvc.length < 3) {
      nextErrors.cvc =
        'CVC is 3 or 4 digits.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      /*
       * DEMO PAYMENT SUCCESS
       *
       * Gerçek ödeme sistemi olmadığı için
       * kart bilgilerini herhangi bir yerde saklamıyoruz.
       *
       * Ödeme başarılı olduğunda benzersiz
       * bir dijital bilet kodu oluşturuyoruz.
       */

      const code = generateTicketCode()

      setTicketCode(code)
      setPaymentSuccessful(true)
    }
  }

  /*
   * PAYMENT SUCCESS
   *
   * Ödeme başarılı olduktan sonra artık
   * "You're going!" ekranı göstermiyoruz.
   *
   * Direkt DigitalTicket gösteriyoruz.
   */
  if (paymentSuccessful) {
    return (
      <div className="font-body-md text-body-md bg-background min-h-screen flex flex-col pt-16">
        <TopNavBar />

        <DigitalTicket
          event={event}
          ticketType={tier.name}
          ticketCode={ticketCode}
          price={total}
          isPaid={true}
        />
      </div>
    )
  }

  return (
    <div className="font-body-md text-body-md bg-background min-h-screen flex flex-col pt-16">
      <TopNavBar />

      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-stack-lg pb-stack-xl">

        <Link
          to={`/events/${event.id}/tickets`}
          className="inline-flex items-center gap-1 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors mb-stack-md"
        >
          <span className="material-symbols-outlined text-[18px]">
            arrow_back
          </span>

          Back to tickets
        </Link>

        <div className="flex flex-col space-y-stack-xs mb-stack-lg">

          <p className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
            Step 2 of 2 — payment
          </p>

          <h1 className="font-headline-lg text-headline-lg text-on-surface">
            Payment information
          </h1>

          <p className="font-body-md text-body-md text-on-surface-variant">
            {tier.name} ticket for {event.title}
          </p>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">

          <form
            id="payment-form"
            onSubmit={handleSubmit}
            className="lg:col-span-7 flex flex-col space-y-stack-lg"
          >

            <CreditCardPreview
              number={number}
              name={name}
              expiry={expiry}
              cvc={cvc}
            />

            <div className="flex flex-col space-y-stack-md bg-surface-lowest border border-outline-variant rounded-2xl shadow-glow p-stack-lg">

              <Field
                label="Card number"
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
                        input.target.value
                      )
                    )
                  }
                />
              </Field>

              <Field
                label="Cardholder name"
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
                        input.target.value
                      )
                    )
                  }
                />
              </Field>

              <div className="grid grid-cols-2 gap-stack-md">

                <Field
                  label="Expires"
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
                          input.target.value
                        )
                      )
                    }
                  />
                </Field>

                <Field
                  label="CVC"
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
                          input.target.value
                        )
                      )
                    }
                  />
                </Field>

              </div>

            </div>

          </form>

          <aside className="lg:col-span-5 w-full lg:sticky lg:top-24">

            <div className="bg-surface-lowest rounded-2xl border border-outline-variant p-stack-lg shadow-modal flex flex-col space-y-stack-md">

              <h3 className="font-headline-md text-headline-md text-on-surface">
                Order summary
              </h3>

              <div className="flex items-center gap-stack-md pt-stack-md border-t border-outline-variant">

                <div
                  className="w-16 h-16 rounded-xl bg-cover bg-center shrink-0 bg-surface-variant"
                  style={{
                    backgroundImage: `url('${event.image}')`,
                  }}
                />

                <div>

                  <p className="font-label-md text-label-md text-on-surface">
                    {event.title}
                  </p>

                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {event.date} · {event.venue}
                  </p>

                </div>

              </div>

              <div className="flex items-center justify-between font-body-md text-body-md text-on-surface-variant pt-stack-md border-t border-outline-variant">

                <span>
                  {tier.name} ticket
                </span>

                <span className="text-on-surface">
                  {formatPrice(total)}
                </span>

              </div>

              <div className="flex items-center justify-between font-body-md text-body-md text-on-surface-variant">

                <span>Total</span>

                <span className="font-headline-md text-headline-md text-on-surface">
                  {formatPrice(total)}
                </span>

              </div>

              <button
                type="submit"
                form="payment-form"
                className="w-full h-14 rounded-xl bg-primary text-on-primary font-label-md text-label-md hover:shadow-[0_4px_12px_rgba(96,99,238,0.3)] transition-all"
              >
                Pay {formatPrice(total)}
              </button>

              <p className="font-body-sm text-body-sm text-on-surface-variant text-center">
                Demo checkout — no card is charged and nothing is stored.
              </p>

            </div>

          </aside>

        </div>

      </main>

      <Footer />
    </div>
  )
}

export default PaymentInformation
