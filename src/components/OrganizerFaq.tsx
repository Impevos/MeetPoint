import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Footer from './Footer'
import TopNavBar from './TopNavBar'

const SECTIONS = [
  {
    titleKey: 'pages.faq.gettingStarted',
    icon: 'rocket_launch',
    faqs: [
      {
        questionKey: 'pages.faq.q1',
        answerKey: 'pages.faq.a1',
      },
      {
        questionKey: 'pages.faq.q2',
        answerKey: 'pages.faq.a2',
      },
    ],
  },
  {
    titleKey: 'pages.faq.runningEvent',
    icon: 'event_available',
    faqs: [
      {
        questionKey: 'pages.faq.q3',
        answerKey: 'pages.faq.a3',
      },
      {
        questionKey: 'pages.faq.q4',
        answerKey: 'pages.faq.a4',
      },
      {
        questionKey: 'pages.faq.q5',
        answerKey: 'pages.faq.a5',
      },
      {
        questionKey: 'pages.faq.q6',
        answerKey: 'pages.faq.a6',
      },
    ],
  },
  {
    titleKey: 'pages.faq.payouts',
    icon: 'payments',
    faqs: [
      {
        questionKey: 'pages.faq.q7',
        answerKey: 'pages.faq.a7',
      },
      {
        questionKey: 'pages.faq.q8',
        answerKey: 'pages.faq.a8',
      },
    ],
  },
]

function OrganizerFaq() {
  const { t } = useTranslation()
  return (
    <>
      <TopNavBar />

      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-stack-lg pb-stack-xl">
        <div className="flex flex-col space-y-stack-xs mb-stack-xl">
          <p className="font-label-sm text-label-sm text-primary uppercase tracking-wider">{t('pages.faq.eyebrow')}</p>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">{t('pages.faq.title')}</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            How hosting on MeetPoint works — capacity, ticket tiers, and payouts. Attending instead?{' '}
            <Link to="/help" className="text-primary hover:underline">
              {t('pages.faq.visitHelp')}
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-col space-y-stack-xl">
          {SECTIONS.map((section) => (
            <section key={t(section.titleKey)} className="flex flex-col space-y-stack-md">
              <div className="flex items-center gap-stack-sm border-b border-outline-variant pb-stack-sm">
                <span className="material-symbols-outlined text-primary">{section.icon}</span>
                <h2 className="font-headline-md text-headline-md text-on-surface">{t(section.titleKey)}</h2>
              </div>

              {section.faqs.map((faq) => (
                <details
                  key={t(faq.questionKey)}
                  className="group bg-surface-lowest border border-outline-variant rounded-2xl shadow-glow overflow-hidden"
                >
                  <summary className="flex items-center justify-between gap-stack-md p-stack-lg cursor-pointer list-none [&::-webkit-details-marker]:hidden font-label-md text-label-md text-on-surface hover:text-primary transition-colors">
                    {t(faq.questionKey)}
                    <span className="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">
                      expand_more
                    </span>
                  </summary>
                  <p className="px-stack-lg pb-stack-lg font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {t(faq.answerKey)}
                  </p>
                </details>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-stack-xl bg-surface-container-low border border-outline-variant rounded-2xl p-stack-lg flex flex-col sm:flex-row sm:items-center justify-between gap-stack-md">
          <div>
            <h3 className="font-headline-md text-headline-md text-on-surface">{t('pages.faq.readyTitle')}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              {t('pages.faq.readyBody')}
            </p>
          </div>
          <Link
            to="/organizer-onboarding"
            className="px-6 h-12 flex items-center justify-center bg-primary text-on-primary rounded-xl font-label-md text-label-md hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] transition-all shrink-0"
          >
            {t('pages.faq.getStarted')}
          </Link>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default OrganizerFaq
