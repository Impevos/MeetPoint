import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { PageHeader, PageShell } from './PageShell'

type Plan = {
  nameKey: string
  priceKey: string
  cadenceKey: string
  summaryKey: string
  featureKeys: string[]
  cta: { labelKey: string; to: string }
  highlighted?: boolean
}

const PLANS: Plan[] = [
  {
    nameKey: 'pages.pricing.communityName',
    priceKey: 'pages.pricing.communityPrice',
    cadenceKey: 'pages.pricing.communityCadence',
    summaryKey: 'pages.pricing.communityDesc',
    featureKeys: [
      'pages.pricing.communityF1',
      'pages.pricing.communityF2',
      'pages.pricing.communityF3',
      'pages.pricing.communityF4',
    ],
    cta: { labelKey: 'pages.pricing.communityCta', to: '/organizer-onboarding' },
  },
  {
    nameKey: 'pages.pricing.organizerName',
    priceKey: 'pages.pricing.organizerPrice',
    cadenceKey: 'pages.pricing.organizerCadence',
    summaryKey: 'pages.pricing.organizerDesc',
    featureKeys: [
      'pages.pricing.organizerF1',
      'Paid tickets with tiers (Student, VIP, VIP+)',
      'pages.pricing.organizerF2',
      'pages.pricing.organizerF3',
      'pages.pricing.organizerF4',
    ],
    cta: { labelKey: 'pages.pricing.communityCta', to: '/organizer-onboarding' },
    highlighted: true,
  },
  {
    nameKey: 'pages.pricing.partnerName',
    priceKey: 'pages.pricing.partnerPrice',
    cadenceKey: 'pages.pricing.partnerCadence',
    summaryKey: 'pages.pricing.partnerDesc',
    featureKeys: [
      'pages.pricing.partnerF1',
      'pages.pricing.partnerF2',
      'pages.pricing.partnerF3',
      'pages.pricing.partnerF4',
    ],
    cta: { labelKey: 'pages.pricing.partnerCta', to: '/contact' },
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
  const { t } = useTranslation()
  return (
    <PageShell>
      <PageHeader
        eyebrow={t('pages.pricing.eyebrow')}
        title={
          <>
            {t('pages.pricing.titleLead')}
            <br />
            <span className="text-violet-500">{t('pages.pricing.titleHighlight')}</span>
          </>
        }
        intro={t('pages.pricing.intro')}
      />

      {/* Kartlar eşit yükseklikte uzasın ki alttaki butonlar aynı hizada dursun */}
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan) => (
          <section
            key={plan.nameKey}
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
              <h2 className="text-lg font-bold text-slate-900">{t(plan.nameKey)}</h2>

              {plan.highlighted && (
                <span className="rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-bold text-violet-700">
                  {t('pages.pricing.mostPopular')}
                </span>
              )}
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-4xl font-bold tracking-tight text-slate-900">
                {t(plan.priceKey)}
              </span>

              <span className="text-xs text-slate-400">{t(plan.cadenceKey)}</span>
            </div>

            <p className="mt-4 text-sm leading-6 text-slate-500">
              {t(plan.summaryKey)}
            </p>

            <ul className="mt-6 flex-1 space-y-3">
              {plan.featureKeys.map((feature) => (
                <li
                  key={t(feature)}
                  className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                >
                  <Check />
                  {t(feature)}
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
              {t(plan.cta.labelKey)}
            </Link>
          </section>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h3 className="text-base font-bold text-slate-900">
            {t('pages.pricing.faq1Q')}
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {t('pages.pricing.faq1A')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h3 className="text-base font-bold text-slate-900">
            {t('pages.pricing.faq2Q')}
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {t('pages.pricing.faq2A')}
          </p>
        </div>
      </div>

      <p className="mt-10 text-center text-xs leading-5 text-slate-400">
        MeetPoint is a student project. The plans above are illustrative — no
        payment is processed anywhere in the app.{' '}
        <Link to="/organizer-faq" className="text-violet-600 hover:underline">
          {t('pages.pricing.organizerFaqLink')}
        </Link>
      </p>
    </PageShell>
  )
}

export default Pricing
