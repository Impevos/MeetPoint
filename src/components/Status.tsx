import Footer from './Footer'
import TopNavBar from './TopNavBar'
import { useLanguage } from '../i18n/LanguageContext'

const SERVICE_ICONS = ['dashboard', 'event', 'lock', 'confirmation_number'] as const
const SERVICE_ICON_CLASS = [
  'bg-violet-50 text-violet-600',
  'bg-blue-50 text-blue-600',
  'bg-indigo-50 text-indigo-600',
  'bg-purple-50 text-purple-600',
] as const

function Status() {
  const { pages: p } = useLanguage()

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <TopNavBar />

      <main className="flex-1">
        <div className="mx-auto w-full max-w-6xl px-6 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-violet-100 bg-violet-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-violet-600">
              {p.status.badge}
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              {p.status.title}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-slate-500 md:text-base">
              {p.status.intro}
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl">
            <div className="rounded-3xl border border-green-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md sm:p-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50">
                    <span className="material-symbols-outlined text-[24px] text-green-600">
                      check_circle
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-slate-900">{p.status.overallTitle}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">{p.status.overallBody}</p>
                  </div>
                </div>

                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-3.5 py-2 text-xs font-bold text-green-700">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  {p.status.operational}
                </span>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-4xl">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-6 py-5">
                <p className="text-sm font-bold text-slate-900">{p.status.servicesTitle}</p>
                <p className="mt-1 text-xs text-slate-400">{p.status.servicesSubtitle}</p>
              </div>

              {p.status.services.map((service, index) => (
                <div
                  key={service.name}
                  className={`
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
                    ${index < p.status.services.length - 1 ? 'border-b border-slate-100' : ''}
                  `}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${SERVICE_ICON_CLASS[index]}`}
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {SERVICE_ICONS[index]}
                      </span>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900">{service.name}</p>
                      <p className="mt-1 text-xs text-slate-400">{service.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pl-[60px] sm:pl-0">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    <span className="text-xs font-semibold text-green-600">{p.status.operational}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-8 max-w-3xl text-center">
            <p className="text-xs leading-5 text-slate-400">{p.status.footnote}</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Status
