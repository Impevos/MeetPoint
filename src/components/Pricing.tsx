import { Link } from 'react-router-dom'
import { PageHeader, PageShell } from './PageShell'
import { useLanguage } from '../i18n/LanguageContext'

const PLAN_ROUTES = ['/organizer-onboarding', '/organizer-onboarding', '/contact'] as const
const PLAN_HIGHLIGHTED = [false, true, false] as const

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
  const { pages: p } = useLanguage()

  return (
    <PageShell>
      <PageHeader
        eyebrow={p.pricing.eyebrow}
        title={
          <>
            {p.pricing.titleLine1}
            <br />
            <span className="text-violet-500">{p.pricing.titleHighlight}</span>
          </>
        }
        intro={p.pricing.intro}
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {p.pricing.plans.map((plan, index) => {
          const highlighted = PLAN_HIGHLIGHTED[index]

          return (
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
                  highlighted
                    ? 'border-violet-300 shadow-md ring-1 ring-violet-100'
                    : 'border-slate-200 shadow-sm hover:border-violet-200'
                }
              `}
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-slate-900">{plan.name}</h2>

                {highlighted && (
                  <span className="rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-bold text-violet-700">
                    {p.pricing.mostPopular}
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-4xl font-bold tracking-tight text-slate-900">{plan.price}</span>
                <span className="text-xs text-slate-400">{plan.cadence}</span>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-500">{plan.summary}</p>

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
                to={PLAN_ROUTES[index]}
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
                    highlighted
                      ? 'bg-violet-600 text-white hover:bg-violet-700 hover:shadow-lg hover:shadow-violet-500/20'
                      : 'border border-slate-200 text-slate-700 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700'
                  }
                `}
              >
                {plan.cta}
              </Link>
            </section>
          )
        })}
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {p.pricing.faq.map((item) => (
          <div key={item.q} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <h3 className="text-base font-bold text-slate-900">{item.q}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-500">{item.a}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center text-xs leading-5 text-slate-400">
        {p.pricing.disclaimer}{' '}
        <Link to="/organizer-faq" className="text-violet-600 hover:underline">
          {p.pricing.organizerFaqLink}
        </Link>
      </p>
    </PageShell>
  )
}

export default Pricing
