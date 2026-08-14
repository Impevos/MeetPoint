import { useTranslation } from 'react-i18next'
import { PageHeader, PageShell } from './PageShell'

function AboutUs() {
  const { t } = useTranslation()
  return (
    <PageShell>
      <PageHeader
        eyebrow={t('pages.about.eyebrow')}
        title={
          <>
            {t('pages.about.titleLead')}
            <br />
            <span className="text-violet-500">{t('pages.about.titleHighlight')}</span>
          </>
        }
        intro={t('pages.about.intro')}
      />

      {/* CARDS */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">

        {/* WHAT WE DO */}
        <section
          className="
            group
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
            className="
              mb-5
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              bg-violet-50
              text-violet-600
              transition-colors
              duration-300
              group-hover:bg-violet-100
            "
          >
            <span className="material-symbols-outlined">
              explore
            </span>
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            {t('pages.about.whatTitle')}
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {t('pages.about.whatBody')}
          </p>
        </section>

        {/* WHY MEETPOINT */}
        <section
          className="
            group
            rounded-2xl
            border
            border-slate-200
            bg-white
            p-7
            shadow-sm
            transition-all
            duration-300
            hover:-translate-y-1
            hover:border-blue-200
            hover:shadow-md
          "
        >
          <div
            className="
              mb-5
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-xl
              bg-blue-50
              text-blue-600
              transition-colors
              duration-300
              group-hover:bg-blue-100
            "
          >
            <span className="material-symbols-outlined">
              groups
            </span>
          </div>

          <h2 className="text-xl font-bold text-slate-900">
            {t('pages.about.whyTitle')}
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            {t('pages.about.whyBody')}
          </p>
        </section>

      </div>

      {/* VISION */}
      <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-10">
        <div className="flex items-start gap-4">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <span className="material-symbols-outlined">
              lightbulb
            </span>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {t('pages.about.visionTitle')}
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
              {t('pages.about.visionBody')}
            </p>
          </div>

        </div>
      </section>
    </PageShell>
  )
}

export default AboutUs
