import { useTranslation } from 'react-i18next'
import TopNavBar from './TopNavBar'
import Footer from './Footer'

function Status() {
  const { t } = useTranslation()
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <TopNavBar />

      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-6 py-14 md:px-8 md:py-20">

          {/* HEADER */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-violet-100 bg-violet-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-violet-600">
              {t('pages.status.title')}
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              {t('pages.status.heroTitle')}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-slate-500 md:text-base">
              {t('pages.status.intro')}
            </p>
          </div>

          {/* OVERALL STATUS */}
          <div className="mx-auto mt-10 max-w-4xl">
            <div
              className="
                rounded-3xl
                border border-green-200
                bg-white
                p-5
                shadow-sm
                transition-all
                duration-300
                hover:shadow-md
                sm:p-6
              "
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50">
                    <span className="material-symbols-outlined text-[24px] text-green-600">
                      check_circle
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {t('pages.status.allOperational')}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {t('pages.status.allOperationalBody')}
                    </p>
                  </div>
                </div>

                <span
                  className="
                    inline-flex
                    w-fit
                    items-center
                    gap-2
                    rounded-full
                    bg-green-50
                    px-3.5
                    py-2
                    text-xs
                    font-bold
                    text-green-700
                  "
                >
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  {t('pages.status.operational')}
                </span>
              </div>
            </div>
          </div>

          {/* SERVICES */}
          <div className="mx-auto mt-6 max-w-4xl">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

              {/* SECTION TITLE */}
              <div className="border-b border-slate-100 px-6 py-5">
                <p className="text-sm font-bold text-slate-900">
                  {t('pages.status.servicesTitle')}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {t('pages.status.servicesSubtitle')}
                </p>
              </div>

              {/* MEETPOINT PLATFORM */}
              <div
                className="
                  group
                  flex
                  flex-col
                  gap-4
                  border-b
                  border-slate-100
                  px-6
                  py-5
                  transition-colors
                  duration-200
                  hover:bg-slate-50/70
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition-transform duration-200 group-hover:scale-105">
                    <span className="material-symbols-outlined text-[20px]">
                      dashboard
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {t('pages.status.platform')}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {t('pages.status.platformDesc')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pl-[60px] sm:pl-0">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-xs font-semibold text-green-600">
                    {t('pages.status.operational')}
                  </span>
                </div>
              </div>

              {/* EVENT DISCOVERY */}
              <div
                className="
                  group
                  flex
                  flex-col
                  gap-4
                  border-b
                  border-slate-100
                  px-6
                  py-5
                  transition-colors
                  duration-200
                  hover:bg-slate-50/70
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-transform duration-200 group-hover:scale-105">
                    <span className="material-symbols-outlined text-[20px]">
                      event
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {t('pages.status.discovery')}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {t('pages.status.discoveryDesc')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pl-[60px] sm:pl-0">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-xs font-semibold text-green-600">
                    {t('pages.status.operational')}
                  </span>
                </div>
              </div>

              {/* ACCOUNT & AUTHENTICATION */}
              <div
                className="
                  group
                  flex
                  flex-col
                  gap-4
                  border-b
                  border-slate-100
                  px-6
                  py-5
                  transition-colors
                  duration-200
                  hover:bg-slate-50/70
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-transform duration-200 group-hover:scale-105">
                    <span className="material-symbols-outlined text-[20px]">
                      lock
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {t('pages.status.auth')}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {t('pages.status.authDesc')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pl-[60px] sm:pl-0">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-xs font-semibold text-green-600">
                    {t('pages.status.operational')}
                  </span>
                </div>
              </div>

              {/* TICKETS & PAYMENTS */}
              <div
                className="
                  group
                  flex
                  flex-col
                  gap-4
                  px-6
                  py-5
                  transition-colors
                  duration-200
                  hover:bg-slate-50/70
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                "
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 transition-transform duration-200 group-hover:scale-105">
                    <span className="material-symbols-outlined text-[20px]">
                      confirmation_number
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {t('pages.status.payments')}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {t('pages.status.paymentsDesc')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pl-[60px] sm:pl-0">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-xs font-semibold text-green-600">
                    {t('pages.status.operational')}
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* FOOTNOTE */}
          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="text-xs leading-5 text-slate-400">
              {t('pages.status.footerNote')}
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Status