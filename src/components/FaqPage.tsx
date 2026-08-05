import Footer from './Footer'
import TopNavBar from './TopNavBar'
import { FAQ_SECTIONS, type FaqItem } from '../data/faq'

function FaqEntry({ item }: { item: FaqItem }) {
  return (
    <details className="group bg-surface-lowest border border-outline-variant rounded-2xl shadow-glow overflow-hidden">
      <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-surface-container-low transition-colors">
        <span className="font-label-md text-body-md text-on-surface">{item.question}</span>
        <span className="material-symbols-outlined text-on-surface-variant shrink-0 transition-transform group-open:rotate-180">
          expand_more
        </span>
      </summary>
      <p className="px-6 pb-5 font-body-sm text-body-sm text-on-surface-variant border-t border-outline-variant/50 pt-4">
        {item.answer}
      </p>
    </details>
  )
}

function FaqPage() {
  return (
    <div className="font-body-md text-body-md bg-background min-h-screen flex flex-col pt-16">
      <TopNavBar />

      <main className="flex-grow flex flex-col items-center w-full">
        <section className="w-full relative flex flex-col items-center px-margin-mobile md:px-margin-desktop pt-stack-xl pb-stack-lg bg-surface-container-low overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-50" />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-container-max w-full flex flex-col space-y-stack-xs">
            <h1 className="font-headline-lg text-headline-lg text-on-surface">Frequently asked questions</h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              Everything about booking a ticket, running an event, and managing your account. If your question is not
              here, our support team is one message away.
            </p>
          </div>
        </section>

        <div className="w-full max-w-container-max px-margin-mobile md:px-margin-desktop py-stack-lg grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-gutter items-start">
          <nav className="w-full bg-surface-lowest border border-outline-variant rounded-2xl shadow-glow p-6 lg:sticky lg:top-20">
            <span className="font-label-md text-label-md text-on-surface">On this page</span>
            <ul className="flex flex-col gap-stack-sm mt-stack-md">
              {FAQ_SECTIONS.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col space-y-stack-xl">
            {FAQ_SECTIONS.map((section) => (
              <section key={section.id} id={section.id} className="flex flex-col space-y-stack-lg scroll-mt-20">
                <h2 className="font-headline-md text-headline-md text-on-surface border-b border-outline-variant pb-4">
                  {section.title}
                </h2>
                <div className="flex flex-col gap-stack-sm">
                  {section.items.map((item) => (
                    <FaqEntry key={item.question} item={item} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default FaqPage
