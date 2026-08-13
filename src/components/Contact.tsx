import { Link } from 'react-router-dom'
import { PageHeader, PageShell } from './PageShell'
import { useLanguage } from '../i18n/LanguageContext'

const CHANNEL_ICONS = ['support_agent', 'campaign', 'handshake'] as const
const CHANNEL_ICON_CLASS = [
  'bg-violet-50 text-violet-600',
  'bg-blue-50 text-blue-600',
  'bg-indigo-50 text-indigo-600',
] as const
const CHANNEL_ROUTES = ['/help', '/organizer-faq', '/pricing'] as const

function Contact() {
  const { pages: p } = useLanguage()

  return (
    <PageShell>
      <PageHeader
        eyebrow={p.contact.eyebrow}
        title={
          <>
            {p.contact.titleLine1}
            <br />
            <span className="text-violet-500">{p.contact.titleHighlight}</span>
          </>
        }
        intro={p.contact.intro}
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {p.contact.channels.map((channel, index) => (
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
                ${CHANNEL_ICON_CLASS[index]}
              `}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {CHANNEL_ICONS[index]}
              </span>
            </div>

            <h2 className="text-lg font-bold text-slate-900">{channel.title}</h2>

            <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">{channel.description}</p>

            <Link
              to={CHANNEL_ROUTES[index]}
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
              {channel.action}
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

      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <span className="material-symbols-outlined" aria-hidden="true">
              schedule
            </span>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">{p.contact.replyTitle}</h2>

            <div className="mt-4 space-y-2 text-sm leading-6 text-slate-500">
              <p>{p.contact.replyP1}</p>
              <p>
                {p.contact.replyP2Before}{' '}
                <Link to="/status" className="font-semibold text-violet-600 hover:underline">
                  {p.contact.statusLink}
                </Link>
                {p.contact.replyP2After}
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

export default Contact
