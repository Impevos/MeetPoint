import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { PageHeader, PageShell } from './PageShell'

type Channel = {
  icon: string
  iconClass: string
  titleKey: string
  descriptionKey: string
  action: { labelKey: string; to: string }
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
    titleKey: 'pages.contact.supportTitle',
    descriptionKey: 'pages.contact.supportBody',
    action: { labelKey: 'pages.contact.supportCta', to: '/help' },
  },
  {
    icon: 'campaign',
    iconClass: 'bg-blue-50 text-blue-600',
    titleKey: 'pages.contact.organizingTitle',
    descriptionKey: 'pages.contact.organizingBody',
    action: { labelKey: 'pages.contact.organizingCta', to: '/organizer-faq' },
  },
  {
    icon: 'handshake',
    iconClass: 'bg-indigo-50 text-indigo-600',
    titleKey: 'pages.contact.venuesTitle',
    descriptionKey: 'pages.contact.venuesBody',
    action: { labelKey: 'pages.contact.venuesCta', to: '/pricing' },
  },
]

function Contact() {
  const { t } = useTranslation()
  return (
    <PageShell>
      <PageHeader
        eyebrow={t('pages.contact.eyebrow')}
        title={
          <>
            {t('pages.contact.titleLead')}
            <br />
            <span className="text-violet-500">{t('pages.contact.titleHighlight')}</span>
          </>
        }
        intro={t('pages.contact.intro')}
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {CHANNELS.map((channel) => (
          <section
            key={channel.titleKey}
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
              {t(channel.titleKey)}
            </h2>

            <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">
              {t(channel.descriptionKey)}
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
              {t(channel.action.labelKey)}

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
              {t('pages.contact.replyTitle')}
            </h2>

            <div className="mt-4 space-y-2 text-sm leading-6 text-slate-500">
              <p>
                {t('pages.contact.replyBody')}
              </p>

              <p>
                Before writing in, it is worth checking{' '}
                <Link
                  to="/status"
                  className="font-semibold text-violet-600 hover:underline"
                >
                  {t('pages.contact.statusPage')}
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
