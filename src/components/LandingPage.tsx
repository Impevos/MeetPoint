import { Link } from 'react-router-dom'
import EventCard from './EventCard'
import Footer from './Footer'
import TopNavBar from './TopNavBar'
import { EVENTS, FEATURED_EVENT_IDS } from '../data/events'

const FEATURED_EVENTS = EVENTS.filter((event) => FEATURED_EVENT_IDS.includes(event.id))

function LandingPage() {
  return (
    <div className="font-body-md text-body-md bg-background min-h-screen flex flex-col pt-16">
      <TopNavBar />

      <main className="flex-grow flex flex-col items-center w-full">
        {/* Hero Section with Search */}
        <section className="w-full relative flex flex-col items-center justify-center pt-32 pb-24 px-margin-mobile md:px-margin-desktop bg-surface-container-low overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-50" />
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-container-max w-full flex flex-col items-center text-center space-y-stack-md">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-label-sm text-label-sm border border-primary/20">
              The platform for modern events
            </span>
            <h1 className="font-display text-display text-on-surface max-w-3xl leading-tight">
              Discover, create, and experience events effortlessly.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mt-4">
              MeetPoint brings people together. From tech conferences to local art workshops, find your next
              unforgettable experience.
            </p>

            {/* Centered Search Bar */}
            <div className="mt-stack-xl w-full max-w-3xl bg-surface-lowest rounded-2xl shadow-modal p-2 flex flex-col md:flex-row items-center gap-2 border border-outline-variant relative z-20">
              <div className="flex-1 w-full flex items-center px-4 h-12 rounded-xl bg-surface hover:bg-surface-variant/50 transition-colors border border-transparent focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                <span className="material-symbols-outlined text-outline mr-2">search</span>
                <input
                  className="w-full bg-transparent border-none focus:ring-0 text-body-md text-on-surface placeholder:text-outline font-body-md h-full"
                  placeholder="Search events by name..."
                  type="text"
                />
              </div>
              <div className="hidden md:block w-[1px] h-8 bg-outline-variant" />
              <div className="flex-1 w-full flex items-center px-4 h-12 rounded-xl bg-surface hover:bg-surface-variant/50 transition-colors border border-transparent focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                <span className="material-symbols-outlined text-outline mr-2">location_on</span>
                <input
                  className="w-full bg-transparent border-none focus:ring-0 text-body-md text-on-surface placeholder:text-outline font-body-md h-full"
                  placeholder="Location"
                  type="text"
                />
              </div>
              <div className="hidden md:block w-[1px] h-8 bg-outline-variant" />
              <div className="flex-1 w-full flex items-center px-4 h-12 rounded-xl bg-surface hover:bg-surface-variant/50 transition-colors border border-transparent focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                <span className="material-symbols-outlined text-outline mr-2">calendar_today</span>
                <input
                  className="w-full bg-transparent border-none focus:ring-0 text-body-md text-on-surface placeholder:text-outline font-body-md h-full"
                  placeholder="Any date"
                  type="text"
                />
              </div>
              <Link
                to="/events"
                className="w-full md:w-auto px-6 h-12 bg-primary text-on-primary rounded-xl font-label-md text-label-md hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] transition-all flex items-center justify-center"
              >
                Find Events
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Events */}
        <section className="w-full max-w-container-max px-margin-mobile md:px-margin-desktop py-stack-xl flex flex-col space-y-stack-lg">
          <div className="flex justify-between items-end w-full border-b border-outline-variant pb-4">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Featured Events</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Don't miss out on these upcoming highlights.
              </p>
            </div>
            <Link className="hidden md:flex items-center text-primary font-label-md text-label-md hover:underline" to="/events">
              View all <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {FEATURED_EVENTS.map((event, index) => (
              <EventCard key={event.id} event={event} large={index === 0} />
            ))}
          </div>
          <Link
            className="md:hidden flex w-full justify-center items-center text-primary font-label-md text-label-md py-3 border border-primary rounded-lg hover:bg-primary/5"
            to="/events"
          >
            View all Events
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default LandingPage
