import { Link } from 'react-router-dom'
import { PageHeader, PageShell } from './PageShell'

type Plan = {
  name: string
  price: string
  cadence: string
  summary: string
  features: string[]
  cta: { label: string; to: string }
  highlighted?: boolean
}

const PLANS: Plan[] = [
  {
    name: 'Community',
    price: 'Free',
    cadence: 'for free events',
    summary:
      'Everything you need to publish a free event and get people through the door.',
    features: [
      'Unlimited free events',
      'Up to 200 attendees per event',
      'Event page with categories and search',
      'QR check-in with one staff account',
    ],
    cta: { label: 'Start organizing', to: '/organizer-onboarding' },
  },
  {
    name: 'Organizer',
    price: '5%',
    cadence: 'per paid ticket',
    summary:
      'For teams selling tickets who need more capacity and more people on the door.',
    features: [
      'Everything in Community',
      'Paid tickets with tiers (Student, VIP, VIP+)',
      'Up to 5,000 attendees per event',
      'Unlimited staff accounts and shift calendar',
      'Attendee list and check-in reports',
    ],
    cta: { label: 'Start organizing', to: '/organizer-onboarding' },
    highlighted: true,
  },
  {
    name: 'Partner',
    price: 'Custom',
    cadence: 'talk to us',
    summary:
      'For venues and festivals running recurring events across multiple cities.',
    features: [
      'Everything in Organizer',
      'No attendee cap',
      'Multiple organizer accounts under one venue',
      'Priority support',
    ],
    cta: { label: 'Contact us', to: '/contact' },
  },
]

function Check() {
  return (
    <span
      className="material-symbols-outlined mt-0.5 shrink-0 text-[18px] text-violet-500"
      aria-hidden="true"
    >
      check_circle
    </span>
  )
}

function Pricing() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Pricing"
        title={
          <>
            Free to start.
            <br />
            <span className="text-violet-500">Pay when you sell.</span>
          </>
        }
        intro="Publishing an event costs nothing. You only pay when you charge for tickets, so a free meetup stays free."
      />

      {/* Kartlar eşit yükseklikte uzasın ki alttaki butonlar aynı hizada dursun */}
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <section
            key={plan.name}
            className={`
              flex
              h-full
              flex-col
              rounded-2xl
              border
              bg-white
              p-7
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-md
              ${
                plan.highlighted
                  ? 'border-violet-300 shadow-md ring-1 ring-violet-100'
                  : 'border-slate-200 shadow-sm hover:border-violet-200'
              }
            `}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-slate-900">{plan.name}</h2>

              {plan.highlighted && (
                <span className="rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-bold text-violet-700">
                  Most popular
                </span>
              )}
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-4xl font-bold tracking-tight text-slate-900">
                {plan.price}
              </span>

              <span className="text-xs text-slate-400">{plan.cadence}</span>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-500">
              {plan.summary}
            </p>

            <ul className="mt-6 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                >
                  <Check />
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              to={plan.cta.to}
              className={`
                mt-7
                flex
                h-12
                w-full
                items-center
                justify-center
                rounded-xl
                text-sm
                font-bold
                transition-all
                duration-300
                ${
                  plan.highlighted
                    ? 'bg-violet-600 text-white hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-500/20'
                    : 'border border-slate-200 text-slate-700 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700'
                }
              `}
            >
              {plan.cta.label}
            </Link>
          </section>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h3 className="text-base font-bold text-slate-900">
            What counts as a paid ticket?
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Any ticket with a price above zero. Free tiers on a paid event —
            like a free entry alongside VIP — are not charged.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h3 className="text-base font-bold text-slate-900">
            Can I switch plans later?
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Yes. Plans apply per event, so you can run a free meetup on
            Community and a ticketed conference on Organizer in the same month.
          </p>
        </div>
      </div>

      <p className="mt-10 text-center text-xs leading-5 text-slate-400">
        MeetPoint is a student project. The plans above are illustrative — no
        payment is processed anywhere in the app.{' '}
        <Link to="/organizer-faq" className="text-violet-600 hover:underline">
          Organizer FAQ
        </Link>
      </p>
    </PageShell>
  )
}

export default Pricing
