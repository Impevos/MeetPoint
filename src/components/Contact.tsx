import { Link } from 'react-router-dom'
import { PageHeader, PageShell } from './PageShell'

type Channel = {
  icon: string
  iconClass: string
  title: string
  description: string
  action: { label: string; to: string }
}

/**
 * Buradaki yollar mevcut ekranlara gidiyor; yeni bir iletişim formu eklenmedi.
 * Destek mesajları zaten Help Center formundan `support_requests` tablosuna
 * yazılıyor, ikinci bir form iki ayrı kutu anlamına gelirdi.
 */
const CHANNELS: Channel[] = [
  {
    icon: 'support_agent',
    iconClass: 'bg-violet-50 text-violet-600',
    title: 'Support',
    description:
      'Problems with a ticket, a payment, or your account. We reply by email within one business day.',
    action: { label: 'Open the support form', to: '/help' },
  },
  {
    icon: 'campaign',
    iconClass: 'bg-blue-50 text-blue-600',
    title: 'Organizing an event',
    description:
      'Questions about listing an event, ticket tiers, or staff check-in accounts.',
    action: { label: 'Read the organizer FAQ', to: '/organizer-faq' },
  },
  {
    icon: 'handshake',
    iconClass: 'bg-indigo-50 text-indigo-600',
    title: 'Venues and partnerships',
    description:
      'Recurring events across multiple cities, or a venue that needs several organizer accounts.',
    action: { label: 'See Partner plan', to: '/pricing' },
  },
]

function Contact() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Talk to us.
            <br />
            <span className="text-violet-500">We read everything.</span>
          </>
        }
        intro="Pick the route that matches your question — it gets to the right place faster than a general inbox."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {CHANNELS.map((channel) => (
          <section
            key={channel.title}
            className="
              group
              flex
              h-full
              flex-col
              rounded-2xl
              border
              border-slate-200
              bg-white
              p-7
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-violet-200
              hover:shadow-md
            "
          >
            <div
              className={`
                mb-5
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                transition-transform
                duration-300
                group-hover:scale-105
                ${channel.iconClass}
              `}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {channel.icon}
              </span>
            </div>

            <h2 className="text-lg font-bold text-slate-900">
              {channel.title}
            </h2>

            <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">
              {channel.description}
            </p>

            <Link
              to={channel.action.to}
              className="
                mt-6
                inline-flex
                items-center
                gap-1.5
                text-sm
                font-semibold
                text-violet-600
                transition-colors
                duration-300
                hover:text-violet-700
              "
            >
              {channel.action.label}

              <span
                className="
                  material-symbols-outlined
                  text-[17px]
                  transition-transform
                  duration-300
                  group-hover:translate-x-0.5
                "
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </section>
        ))}
      </div>

      {/* RESPONSE TIMES */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <span className="material-symbols-outlined" aria-hidden="true">
              schedule
            </span>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              When to expect a reply
            </h2>

            <div className="mt-4 space-y-2 text-sm leading-6 text-slate-500">
              <p>
                Support messages are answered within one business day. If your
                event starts within the next 24 hours, say so in the message —
                those move to the front of the queue.
              </p>

              <p>
                Before writing in, it is worth checking{' '}
                <Link
                  to="/status"
                  className="font-semibold text-violet-600 hover:underline"
                >
                  the status page
                </Link>{' '}
                — if something platform-wide is going on, it shows up there
                first.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

export default Contact
