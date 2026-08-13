import { Link } from 'react-router-dom'

import Footer from './Footer'

import TopNavBar from './TopNavBar'

import { useLanguage } from '../i18n/LanguageContext'



function OrganizerFaq() {

  const { app: t, faq } = useLanguage()

  return (

    <>

      <TopNavBar />



      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-stack-lg pb-stack-xl">

        <div className="flex flex-col space-y-stack-xs mb-stack-xl">

          <p className="font-label-sm text-label-sm text-primary uppercase tracking-wider">

            {faq.forOrganizers}

          </p>

          <h1 className="font-headline-lg text-headline-lg text-on-surface">{t.faq.title}</h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">

            {t.faq.intro}

          </p>

        </div>



        <div className="flex flex-col space-y-stack-xl">

          {faq.sections.map((section) => (

            <section key={section.title} className="flex flex-col space-y-stack-md">

              <div className="flex items-center gap-stack-sm border-b border-outline-variant pb-stack-sm">

                <span className="material-symbols-outlined text-primary">{section.icon}</span>

                <h2 className="font-headline-md text-headline-md text-on-surface">{section.title}</h2>

              </div>



              {section.faqs.map((item) => (

                <details

                  key={item.q}

                  className="group bg-surface-lowest border border-outline-variant rounded-2xl shadow-glow overflow-hidden"

                >

                  <summary className="flex items-center justify-between gap-stack-md p-stack-lg cursor-pointer list-none [&::-webkit-details-marker]:hidden font-label-md text-label-md text-on-surface hover:text-primary transition-colors">

                    {item.q}

                    <span className="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">

                      expand_more

                    </span>

                  </summary>

                  <p className="px-stack-lg pb-stack-lg font-body-md text-body-md text-on-surface-variant leading-relaxed">

                    {item.a}

                  </p>

                </details>

              ))}

            </section>

          ))}

        </div>



        <div className="mt-stack-xl bg-surface-container-low border border-outline-variant rounded-2xl p-stack-lg flex flex-col sm:flex-row sm:items-center justify-between gap-stack-md">

          <div>

            <h3 className="font-headline-md text-headline-md text-on-surface">{faq.readyTitle}</h3>

            <p className="font-body-md text-body-md text-on-surface-variant mt-1">

              {faq.readyDesc}

            </p>

          </div>

          <Link

            to="/organizer-onboarding"

            className="px-6 h-12 flex items-center justify-center bg-primary text-on-primary rounded-xl font-label-md text-label-md hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] transition-all shrink-0"

          >

            {t.faq.getStarted}

          </Link>

        </div>

      </main>



      <Footer />

    </>

  )

}



export default OrganizerFaq

