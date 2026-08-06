import { Link } from 'react-router-dom'
import Footer from './Footer'
import TopNavBar from './TopNavBar'

const SECTIONS = [
  {
    title: 'Getting started',
    icon: 'rocket_launch',
    faqs: [
      {
        question: 'How do I become an organizer?',
        answer:
          'Sign up for a MeetPoint account, then complete organizer onboarding. You will be asked for your organization name, a short tagline, and a profile image — these appear on every event you publish.',
      },
      {
        question: 'What shows up on my organizer card?',
        answer:
          'Attendees see your avatar, name, tagline, and the message you write for that specific event. The message is the best place to put arrival times, what to bring, and anything else people ask repeatedly.',
      },
    ],
  },
  {
    title: 'Running an event',
    icon: 'event_available',
    faqs: [
      {
        question: 'How does the spot limit work?',
        answer:
          'You set a capacity when you create the event. The event page shows a live progress bar, warns attendees when fewer than 10% of spots remain, and disables joining once the limit is reached.',
      },
      {
        question: 'Which ticket types can I offer?',
        answer:
          'Four tiers are available: Free entry, Student at half price, VIP at double, and VIP+ at triple. Prices are derived from the base price you set for the event, so a free event stays free across every tier.',
      },
      {
        question: 'Can I message everyone who joined?',
        answer:
          'The organizer message on your event page is shown to everyone viewing it, including people who have already joined. Update it any time — attendees see the current version.',
      },
      {
        question: 'What happens if I cancel an event?',
        answer:
          'Everyone holding a ticket is notified and any paid tickets are refunded in full. The event page stays reachable so attendees who bookmarked the link understand what happened.',
      },
    ],
  },
  {
    title: 'Payouts',
    icon: 'payments',
    faqs: [
      {
        question: 'When do I get paid?',
        answer:
          'Payouts are released after the event ends, once the refund window has closed. They land in the bank account attached to your organizer profile.',
      },
      {
        question: 'What does MeetPoint charge?',
        answer:
          'Free events cost nothing to host. Paid events carry a per-ticket service fee, which is deducted before payout and itemised on your statement.',
      },
    ],
  },
]

function OrganizerFaq() {
  return (
    <div className="font-body-md text-body-md bg-background min-h-screen flex flex-col pt-16">
      <TopNavBar />

      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-stack-lg pb-stack-xl">
        <div className="flex flex-col space-y-stack-xs mb-stack-xl">
          <p className="font-label-sm text-label-sm text-primary uppercase tracking-wider">For organizers</p>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Organizer FAQ</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            How hosting on MeetPoint works — capacity, ticket tiers, and payouts. Attending instead?{' '}
            <Link to="/help" className="text-primary hover:underline">
              Visit the Help Center
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-col space-y-stack-xl">
          {SECTIONS.map((section) => (
            <section key={section.title} className="flex flex-col space-y-stack-md">
              <div className="flex items-center gap-stack-sm border-b border-outline-variant pb-stack-sm">
                <span className="material-symbols-outlined text-primary">{section.icon}</span>
                <h2 className="font-headline-md text-headline-md text-on-surface">{section.title}</h2>
              </div>

              {section.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group bg-surface-lowest border border-outline-variant rounded-2xl shadow-glow overflow-hidden"
                >
                  <summary className="flex items-center justify-between gap-stack-md p-stack-lg cursor-pointer list-none [&::-webkit-details-marker]:hidden font-label-md text-label-md text-on-surface hover:text-primary transition-colors">
                    {faq.question}
                    <span className="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">
                      expand_more
                    </span>
                  </summary>
                  <p className="px-stack-lg pb-stack-lg font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-stack-xl bg-surface-container-low border border-outline-variant rounded-2xl p-stack-lg flex flex-col sm:flex-row sm:items-center justify-between gap-stack-md">
          <div>
            <h3 className="font-headline-md text-headline-md text-on-surface">Ready to host?</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              Set up your organizer profile and publish your first event.
            </p>
          </div>
          <Link
            to="/organizer-onboarding"
            className="px-6 h-12 flex items-center justify-center bg-primary text-on-primary rounded-xl font-label-md text-label-md hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] transition-all shrink-0"
          >
            Get started
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default OrganizerFaq
