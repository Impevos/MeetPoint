type FeaturedEvent = {
  title: string
  description: string
  image: string
  badges: { label: string; variant: 'neutral' | 'primary' | 'tertiary' }[]
  price: string
  date: string
  location?: string
  large?: boolean
}

const FEATURED_EVENTS: FeaturedEvent[] = [
  {
    title: 'Global Dev Summit 2024',
    description:
      'Join thousands of developers for three days of deep technical sessions, networking, and the latest in cloud infrastructure, AI, and frontend frameworks.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCenyxvS05REYCmN4wz5isZUCmgWbd8D8Jx-4tDM-iKQE8FK5BehroUbjm4hRZTbPlu17qTcx67eX_h5SawdzpyIZ7jS_CFYsBRg9gyFAKr53x1Du7e4Xwxasn8FzXvan0qAP9VOQvugQ3MuwfqQJhSv5T5bA7lNnQstadI9iJGu5umW9XtCgmYUQz3MQ4XfiRqOlj4bzjFF2vKUmhBUmTptnTEPG3D-z7jB70QIvvAJSXZxtlC_K2n',
    badges: [
      { label: 'Tomorrow', variant: 'neutral' },
      { label: 'Tech', variant: 'primary' },
    ],
    price: '$199',
    date: 'Oct 24-26',
    location: 'San Francisco, CA',
    large: true,
  },
  {
    title: 'Mastering Ceramics',
    description:
      'A hands-on workshop for beginners wanting to learn the basics of wheel throwing and glazing techniques.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBliC1Ab-r8BrONTNMCVRf_VBrvxz6FDue6TK9qvUhZU_76r1yRrAOUzVT-iv-AY4CKiGj0bYpYLnMfS3KQ5JKrQCVPQfFN255Fq4udUmpIrpcMWAIJWYMkT5zR0XSdAclaXwDNevvkHJYZwbvEFbjw00V0ImxY9Y-_sxj72edL_u-l2P6r3lpu3kIROQz4d5DPri9FnXHzX5MpunD1BBgD4MwS18uAwnbvoJWYAboobDcSpX12xlvv',
    badges: [{ label: 'Workshop', variant: 'tertiary' }],
    price: 'Free',
    date: 'Nov 12',
  },
]

function BadgePill({ label, variant }: { label: string; variant: FeaturedEvent['badges'][number]['variant'] }) {
  if (variant === 'primary') {
    return (
      <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full font-label-sm text-label-sm border border-primary/20">
        {label}
      </span>
    )
  }
  if (variant === 'tertiary') {
    return (
      <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full font-label-sm text-label-sm border border-tertiary/20">
        {label}
      </span>
    )
  }
  return (
    <span className="bg-surface-lowest/90 backdrop-blur-sm text-on-surface px-3 py-1 rounded-full font-label-sm text-label-sm border border-outline-variant">
      {label}
    </span>
  )
}

function EventCard({ event }: { event: FeaturedEvent }) {
  return (
    <div
      className={`bg-surface-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-glow interactive-card flex flex-col group cursor-pointer ${
        event.large ? 'lg:col-span-2' : ''
      }`}
    >
      <div className={`w-full relative overflow-hidden bg-surface-variant ${event.large ? 'h-64' : 'h-48'}`}>
        <div
          className="bg-cover bg-center w-full h-full group-hover:scale-105 transition-transform duration-500"
          style={{ backgroundImage: `url('${event.image}')` }}
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {event.badges.map((badge) => (
            <BadgePill key={badge.label} label={badge.label} variant={badge.variant} />
          ))}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow bg-gradient-to-t from-surface-container-low to-surface-lowest">
        <div className="flex justify-between items-start mb-2">
          <h3
            className={`font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors ${
              event.large ? '' : 'leading-tight'
            }`}
          >
            {event.title}
          </h3>
          {event.price === 'Free' ? (
            <span className="font-label-md text-label-md font-semibold text-on-surface">{event.price}</span>
          ) : (
            <span className="font-headline-md text-headline-md text-primary">{event.price}</span>
          )}
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mb-4 line-clamp-2">{event.description}</p>
        <div className="mt-auto flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm pt-4 border-t border-outline-variant/50">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">calendar_month</span> {event.date}
            </span>
            {event.location && (
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">location_on</span> {event.location}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="font-body-md text-body-md bg-background min-h-screen flex flex-col pt-16">
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 bg-surface-lowest shadow-sm border-b border-outline-variant">
        <div className="flex items-center gap-stack-lg">
          <a className="text-headline-md font-display font-bold text-primary" href="#">
            MeetPoint
          </a>
          <nav className="hidden md:flex items-center gap-stack-md">
            <a
              className="text-primary font-bold border-b-2 border-primary pb-1 font-label-md text-label-md hover:text-primary transition-colors opacity-80 transition-opacity"
              href="#"
            >
              Events
            </a>
            <a className="text-on-surface-variant font-label-md text-label-md hover:text-primary transition-colors" href="#">
              Categories
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-stack-md">
          <button
            type="button"
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full hover:bg-surface-variant text-on-surface-variant transition-colors"
          >
            <span className="material-symbols-outlined">search</span>
          </button>
          <button
            onClick={() => navigate("/login")}
            className="text-primary font-label-md text-label-md hover:text-primary-container transition-colors font-semibold"
          >
            Log In
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="bg-primary text-on-primary font-label-md text-label-md px-4 py-2 rounded-lg hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] transition-all"
          >
            Sign Up
          </button>
        </div>
      </header>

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
              <button
                type="button"
                className="w-full md:w-auto px-6 h-12 bg-primary text-on-primary rounded-xl font-label-md text-label-md hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] transition-all flex items-center justify-center"
              >
                Find Events
              </button>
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
            <a className="hidden md:flex items-center text-primary font-label-md text-label-md hover:underline" href="#">
              View all <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {FEATURED_EVENTS.map((event) => (
              <EventCard key={event.title} event={event} />
            ))}
          </div>
          <a
            className="md:hidden flex w-full justify-center items-center text-primary font-label-md text-label-md py-3 border border-primary rounded-lg hover:bg-primary/5"
            href="#"
          >
            View all Events
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-stack-xl px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-gutter bg-surface-container-highest border-t border-outline-variant mt-auto">
        <div className="flex flex-col gap-4">
          <span className="font-display font-bold text-primary text-headline-md">MeetPoint</span>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
            The premium platform for discovering and organizing modern events.
          </p>
          <span className="font-body-sm text-body-sm text-on-surface-variant mt-4">
            © 2024 MeetPoint SaaS. All rights reserved.
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-label-md text-label-md text-on-surface mb-1">Product</span>
          <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
            About Us
          </a>
          <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
            Pricing
          </a>
          <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
            Organizer FAQ
          </a>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-label-md text-label-md text-on-surface mb-1">Support</span>
          <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
            Help Center
          </a>
          <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
            Contact
          </a>
          <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
            Status
          </a>
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-label-md text-label-md text-on-surface mb-1">Legal</span>
          <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
            Terms of Service
          </a>
          <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">
            Privacy Policy
          </a>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
