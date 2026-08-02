export type EventCategory = 'Tech' | 'Workshop' | 'Music' | 'Business' | 'Art' | 'Sports'

export const EVENT_CATEGORIES: EventCategory[] = ['Tech', 'Workshop', 'Music', 'Business', 'Art', 'Sports']

export type EventItem = {
  id: string
  title: string
  description: string
  image: string
  category: EventCategory
  /** Kart üzerinde gösterilen tarih metni */
  date: string
  /** Filtreleme ve sıralama için ISO başlangıç tarihi */
  startDate: string
  location: string
  /** 0 = ücretsiz */
  price: number
  attendees: number
  /** Kategori rozetinin solunda çıkan ek rozet */
  highlight?: string
}

export const EVENTS: EventItem[] = [
  {
    id: 'global-dev-summit',
    title: 'Global Dev Summit 2024',
    description:
      'Join thousands of developers for three days of deep technical sessions, networking, and the latest in cloud infrastructure, AI, and frontend frameworks.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCenyxvS05REYCmN4wz5isZUCmgWbd8D8Jx-4tDM-iKQE8FK5BehroUbjm4hRZTbPlu17qTcx67eX_h5SawdzpyIZ7jS_CFYsBRg9gyFAKr53x1Du7e4Xwxasn8FzXvan0qAP9VOQvugQ3MuwfqQJhSv5T5bA7lNnQstadI9iJGu5umW9XtCgmYUQz3MQ4XfiRqOlj4bzjFF2vKUmhBUmTptnTEPG3D-z7jB70QIvvAJSXZxtlC_K2n',
    category: 'Tech',
    date: 'Aug 3-5',
    startDate: '2026-08-03',
    location: 'San Francisco, CA',
    price: 199,
    attendees: 2400,
    highlight: 'Tomorrow',
  },
  {
    id: 'mastering-ceramics',
    title: 'Mastering Ceramics',
    description:
      'A hands-on workshop for beginners wanting to learn the basics of wheel throwing and glazing techniques.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBliC1Ab-r8BrONTNMCVRf_VBrvxz6FDue6TK9qvUhZU_76r1yRrAOUzVT-iv-AY4CKiGj0bYpYLnMfS3KQ5JKrQCVPQfFN255Fq4udUmpIrpcMWAIJWYMkT5zR0XSdAclaXwDNevvkHJYZwbvEFbjw00V0ImxY9Y-_sxj72edL_u-l2P6r3lpu3kIROQz4d5DPri9FnXHzX5MpunD1BBgD4MwS18uAwnbvoJWYAboobDcSpX12xlvv',
    category: 'Workshop',
    date: 'Aug 6',
    startDate: '2026-08-06',
    location: 'Portland, OR',
    price: 0,
    attendees: 48,
  },
  {
    id: 'indie-night-live',
    title: 'Indie Night Live',
    description: 'Four rising indie bands, one warehouse stage, and a late-night set from a surprise headliner.',
    image: 'https://picsum.photos/seed/indie-night-live/800/600',
    category: 'Music',
    date: 'Aug 5',
    startDate: '2026-08-05',
    location: 'Brooklyn, NY',
    price: 35,
    attendees: 920,
  },
  {
    id: 'ai-product-conf',
    title: 'AI Product Conference',
    description:
      'How teams are shipping AI features that people actually use — case studies, evaluation strategies, and live product teardowns.',
    image: 'https://picsum.photos/seed/ai-product-conf/800/600',
    category: 'Tech',
    date: 'Aug 8',
    startDate: '2026-08-08',
    location: 'Austin, TX',
    price: 149,
    attendees: 1850,
  },
  {
    id: 'urban-sketching',
    title: 'Urban Sketching Walk',
    description: 'A guided afternoon of drawing the city skyline. Materials included, no experience necessary.',
    image: 'https://picsum.photos/seed/urban-sketching/800/600',
    category: 'Art',
    date: 'Aug 9',
    startDate: '2026-08-09',
    location: 'Chicago, IL',
    price: 25,
    attendees: 120,
  },
  {
    id: 'startup-pitch-day',
    title: 'Startup Pitch Day',
    description: 'Twelve early-stage founders pitch to a panel of investors, followed by open networking.',
    image: 'https://picsum.photos/seed/startup-pitch-day/800/600',
    category: 'Business',
    date: 'Aug 14',
    startDate: '2026-08-14',
    location: 'New York, NY',
    price: 0,
    attendees: 640,
  },
  {
    id: 'design-systems-workshop',
    title: 'Design Systems Workshop',
    description:
      'Build a token-driven design system from scratch in one day — theming, component APIs, and handoff to engineering.',
    image: 'https://picsum.photos/seed/design-systems-workshop/800/600',
    category: 'Workshop',
    date: 'Aug 19',
    startDate: '2026-08-19',
    location: 'Remote',
    price: 89,
    attendees: 310,
  },
  {
    id: 'sunrise-half-marathon',
    title: 'Sunrise Half Marathon',
    description: 'A coastal 21K starting at first light, with pace groups for every level and a beachfront finish.',
    image: 'https://picsum.photos/seed/sunrise-half-marathon/800/600',
    category: 'Sports',
    date: 'Aug 23',
    startDate: '2026-08-23',
    location: 'San Diego, CA',
    price: 60,
    attendees: 3100,
  },
  {
    id: 'jazz-in-the-park',
    title: 'Jazz in the Park',
    description: 'An open-air evening of brass, blues, and food trucks in the heart of the city.',
    image: 'https://picsum.photos/seed/jazz-in-the-park/800/600',
    category: 'Music',
    date: 'Aug 30',
    startDate: '2026-08-30',
    location: 'New Orleans, LA',
    price: 0,
    attendees: 5400,
  },
  {
    id: 'modern-art-after-hours',
    title: 'Modern Art After Hours',
    description: 'The museum stays open late for a curator-led tour of the new contemporary wing.',
    image: 'https://picsum.photos/seed/modern-art-after-hours/800/600',
    category: 'Art',
    date: 'Sep 3',
    startDate: '2026-09-03',
    location: 'Los Angeles, CA',
    price: 20,
    attendees: 460,
  },
  {
    id: 'growth-marketing-summit',
    title: 'Growth Marketing Summit',
    description: 'Two days of retention, pricing, and lifecycle marketing tactics from operators who ran them.',
    image: 'https://picsum.photos/seed/growth-marketing-summit/800/600',
    category: 'Business',
    date: 'Sep 10-11',
    startDate: '2026-09-10',
    location: 'Seattle, WA',
    price: 249,
    attendees: 780,
  },
  {
    id: 'rust-systems-bootcamp',
    title: 'Rust Systems Bootcamp',
    description: 'A weekend of ownership, lifetimes, and async internals — bring a laptop and a working toolchain.',
    image: 'https://picsum.photos/seed/rust-systems-bootcamp/800/600',
    category: 'Tech',
    date: 'Sep 17-18',
    startDate: '2026-09-17',
    location: 'Remote',
    price: 129,
    attendees: 540,
  },
]

/** Landing page'de öne çıkarılan etkinlikler (ilki geniş kart) */
export const FEATURED_EVENT_IDS = ['global-dev-summit', 'mastering-ceramics']

export function formatPrice(price: number) {
  return price === 0 ? 'Free' : `$${price}`
}

export function formatAttendees(attendees: number) {
  return attendees >= 1000 ? `${(attendees / 1000).toFixed(1)}k` : `${attendees}`
}
