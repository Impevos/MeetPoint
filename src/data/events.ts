export type EventCategory =
  | 'Tech'
  | 'Workshop'
  | 'Music'
  | 'Business'
  | 'Art'
  | 'Sports'

export const EVENT_CATEGORIES: EventCategory[] = [
  'Tech',
  'Workshop',
  'Music',
  'Business',
  'Art',
  'Sports',
]

export type EventOrganizer = {
  name: string
  /** Organizatör kartındaki kısa tanıtım satırı */
  tagline: string
  avatar: string
  /** Detay sayfasında katılımcılara gösterilen organizatör mesajı */
  message: string
}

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

  /** Detay sayfasında tarihin altında gösterilen saat aralığı */
  time: string

  location: string
  venue: string

  /** 0 = ücretsiz */
  price: number

  attendees: number

  /** Katılımcı üst sınırı */
  capacity: number

  organizer: EventOrganizer

  /** Kategori rozetinin yanında çıkan ek rozet */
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
    time: '9:00 AM - 6:00 PM PST',
    location: 'San Francisco, CA',
    venue: 'Moscone Center',
    price: 199,
    attendees: 2400,
    capacity: 3000,
    organizer: {
      name: 'DesignTech Collective',
      tagline: 'Conferences for builders since 2016',
      avatar:
        'https://picsum.photos/seed/designtech-collective/200/200',
      message:
        'Doors open at 8:00 AM on day one — come early if you want a seat at the keynote. Bring a laptop for the afternoon workshop tracks.',
    },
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
    time: '1:00 PM - 5:00 PM PST',
    location: 'Portland, OR',
    venue: 'Riverside Clay Studio',
    price: 0,
    attendees: 48,
    capacity: 50,
    organizer: {
      name: 'Riverside Clay Studio',
      tagline: 'Community pottery studio in SE Portland',
      avatar:
        'https://picsum.photos/seed/riverside-clay/200/200',
      message:
        'Clay, tools, and firing are all included — just wear something you do not mind getting messy. Pieces are ready for pickup two weeks later.',
    },
  },

  {
    id: 'indie-night-live',
    title: 'Indie Night Live',
    description:
      'Four rising indie bands, one warehouse stage, and a late-night set from a surprise headliner.',
    image:
      'https://picsum.photos/seed/indie-night-live/800/600',
    category: 'Music',
    date: 'Aug 5',
    startDate: '2026-08-05',
    time: '8:00 PM - 1:00 AM EST',
    location: 'Brooklyn, NY',
    venue: 'The Warehouse on Wythe',
    price: 35,
    attendees: 920,
    capacity: 1000,
    organizer: {
      name: 'Nightshift Presents',
      tagline: 'Live shows across Brooklyn and Queens',
      avatar:
        'https://picsum.photos/seed/nightshift-presents/200/200',
      message:
        'Strictly 18+, ID required at the door. The surprise headliner goes on at midnight — do not leave early.',
    },
  },

  {
    id: 'ai-product-conf',
    title: 'AI Product Conference',
    description:
      'How teams are shipping AI features that people actually use — case studies, evaluation strategies, and live product teardowns.',
    image:
      'https://picsum.photos/seed/ai-product-conf/800/600',
    category: 'Tech',
    date: 'Aug 8',
    startDate: '2026-08-08',
    time: '10:00 AM - 7:00 PM CST',
    location: 'Austin, TX',
    venue: 'Palmer Events Center',
    price: 149,
    attendees: 1850,
    capacity: 2000,
    organizer: {
      name: 'Applied AI Group',
      tagline: 'Practitioner-led events on shipping AI',
      avatar:
        'https://picsum.photos/seed/applied-ai-group/200/200',
      message:
        'Every talk ends with a live teardown, so bring questions about your own product. Slides are shared with attendees the same evening.',
    },
  },

  {
    id: 'urban-sketching',
    title: 'Urban Sketching Walk',
    description:
      'A guided afternoon of drawing the city skyline. Materials included, no experience necessary.',
    image:
      'https://picsum.photos/seed/urban-sketching/800/600',
    category: 'Art',
    date: 'Aug 9',
    startDate: '2026-08-09',
    time: '2:00 PM - 5:00 PM CST',
    location: 'Chicago, IL',
    venue: 'Millennium Park — North Gate',
    price: 25,
    attendees: 120,
    capacity: 120,
    organizer: {
      name: 'Chicago Sketch Society',
      tagline: 'Weekly drawing walks, open to everyone',
      avatar:
        'https://picsum.photos/seed/chicago-sketch/200/200',
      message:
        'We meet at the north gate and walk about two kilometers over the afternoon — comfortable shoes help. Sketchbooks and pencils are provided.',
    },
  },

  {
    id: 'startup-pitch-day',
    title: 'Startup Pitch Day',
    description:
      'Twelve early-stage founders pitch to a panel of investors, followed by open networking.',
    image:
      'https://picsum.photos/seed/startup-pitch-day/800/600',
    category: 'Business',
    date: 'Aug 14',
    startDate: '2026-08-14',
    time: '6:00 PM - 9:30 PM EST',
    location: 'New York, NY',
    venue: 'Flatiron Founders Hall',
    price: 0,
    attendees: 640,
    capacity: 800,
    organizer: {
      name: 'Seedstage NYC',
      tagline: 'Connecting first-time founders with capital',
      avatar:
        'https://picsum.photos/seed/seedstage-nyc/200/200',
      message:
        'Pitches start at 6:30 PM sharp. If you are a founder hoping for feedback, stay for the open networking hour afterwards.',
    },
  },

  {
    id: 'design-systems-workshop',
    title: 'Design Systems Workshop',
    description:
      'Build a token-driven design system from scratch in one day — theming, component APIs, and handoff to engineering.',
    image:
      'https://picsum.photos/seed/design-systems-workshop/800/600',
    category: 'Workshop',
    date: 'Aug 19',
    startDate: '2026-08-19',
    time: '9:00 AM - 4:00 PM UTC',
    location: 'Remote',
    venue: 'Online — link sent before the session',
    price: 89,
    attendees: 310,
    capacity: 400,
    organizer: {
      name: 'Tokens & Co.',
      tagline: 'Design system training for product teams',
      avatar:
        'https://picsum.photos/seed/tokens-and-co/200/200',
      message:
        'The join link goes out 24 hours in advance. Install Figma and Node 20 beforehand so you can follow the build along live.',
    },
  },

  {
    id: 'sunrise-half-marathon',
    title: 'Sunrise Half Marathon',
    description:
      'A coastal 21K starting at first light, with pace groups for every level and a beachfront finish.',
    image:
      'https://picsum.photos/seed/sunrise-half-marathon/800/600',
    category: 'Sports',
    date: 'Aug 23',
    startDate: '2026-08-23',
    time: '5:30 AM - 11:00 AM PST',
    location: 'San Diego, CA',
    venue: 'Mission Bay Park',
    price: 60,
    attendees: 3100,
    capacity: 3500,
    organizer: {
      name: 'Coastline Race Series',
      tagline: 'Road and trail races along the Pacific',
      avatar:
        'https://picsum.photos/seed/coastline-race/200/200',
      message:
        'Packet pickup is the day before at Mission Bay Park. Pace groups from 1:30 to 2:45 line up behind the start banner.',
    },
  },

  {
    id: 'jazz-in-the-park',
    title: 'Jazz in the Park',
    description:
      'An open-air evening of brass, blues, and food trucks in the heart of the city.',
    image:
      'https://picsum.photos/seed/jazz-in-the-park/800/600',
    category: 'Music',
    date: 'Aug 30',
    startDate: '2026-08-30',
    time: '6:00 PM - 11:00 PM CST',
    location: 'New Orleans, LA',
    venue: 'Louis Armstrong Park',
    price: 0,
    attendees: 5400,
    capacity: 6000,
    organizer: {
      name: 'Crescent City Sounds',
      tagline: 'Free neighbourhood music nights',
      avatar:
        'https://picsum.photos/seed/crescent-city-sounds/200/200',
      message:
        'Bring a blanket and come hungry — twelve food trucks line the east lawn from 5:00 PM. The event runs rain or shine.',
    },
  },

  {
    id: 'modern-art-after-hours',
    title: 'Modern Art After Hours',
    description:
      'The museum stays open late for a curator-led tour of the new contemporary wing.',
    image:
      'https://picsum.photos/seed/modern-art-after-hours/800/600',
    category: 'Art',
    date: 'Sep 3',
    startDate: '2026-09-03',
    time: '7:00 PM - 10:00 PM PST',
    location: 'Los Angeles, CA',
    venue: 'LA Museum of Contemporary Art',
    price: 20,
    attendees: 460,
    capacity: 500,
    organizer: {
      name: 'MOCA Public Programs',
      tagline: 'Evening talks and tours at the museum',
      avatar:
        'https://picsum.photos/seed/moca-public-programs/200/200',
      message:
        'Tours leave the atrium every 30 minutes and the last one starts at 9:00 PM. Photography without flash is welcome.',
    },
  },

  {
    id: 'growth-marketing-summit',
    title: 'Growth Marketing Summit',
    description:
      'Two days of retention, pricing, and lifecycle marketing tactics from operators who ran them.',
    image:
      'https://picsum.photos/seed/growth-marketing-summit/800/600',
    category: 'Business',
    date: 'Sep 10-11',
    startDate: '2026-09-10',
    time: '9:30 AM - 5:30 PM PST',
    location: 'Seattle, WA',
    venue: 'Bell Harbor Conference Center',
    price: 249,
    attendees: 780,
    capacity: 900,
    organizer: {
      name: 'Northwest Growth Lab',
      tagline: 'Operator-run marketing summits',
      avatar:
        'https://picsum.photos/seed/northwest-growth-lab/200/200',
      message:
        'Day two is entirely workshop format with a cap of 40 people per room — pick your sessions early once the schedule opens.',
    },
  },

  {
    id: 'rust-systems-bootcamp',
    title: 'Rust Systems Bootcamp',
    description:
      'A weekend of ownership, lifetimes, and async internals — bring a laptop and a working toolchain.',
    image:
      'https://picsum.photos/seed/rust-systems-bootcamp/800/600',
    category: 'Tech',
    date: 'Sep 17-18',
    startDate: '2026-09-17',
    time: '10:00 AM - 6:00 PM UTC',
    location: 'Remote',
    venue: 'Online — link sent before the session',
    price: 129,
    attendees: 540,
    capacity: 600,
    organizer: {
      name: 'Ferrous Workshops',
      tagline: 'Systems programming, taught hands-on',
      avatar:
        'https://picsum.photos/seed/ferrous-workshops/200/200',
      message:
        'Install the latest stable Rust toolchain before Saturday — we start writing code in the first twenty minutes and there is no setup time.',
    },
  },
]

export function getEventById(id: string) {
  return EVENTS.find((event) => event.id === id)
}

export function formatPrice(price: number) {
  return price === 0 ? 'Free' : `$${price}`
}

export function formatAttendees(attendees: number) {
  return attendees >= 1000
    ? `${(attendees / 1000).toFixed(1)}k`
    : `${attendees}`
}

export type CapacityInfo = {
  /** Kalan kontenjan — kapasite aşılmışsa 0 */
  spotsLeft: number
  /** 0-100 arası, yuvarlanmış doluluk yüzdesi */
  filledPercent: number
  isFull: boolean
  /** Kapasitenin %10'u veya daha azı kaldığında true */
  almostFull: boolean
}

/**
 * Doluluk hesabı hem kartta hem detay sayfasında gösterildiği için tek yerde
 * tutuluyor; eşikler değişirse iki ekran birlikte değişsin.
 */
export function getCapacityInfo(event: EventItem): CapacityInfo {
  const spotsLeft = Math.max(event.capacity - event.attendees, 0)

  const filledPercent = Math.min(
    Math.round((event.attendees / event.capacity) * 100),
    100,
  )

  const isFull = spotsLeft === 0

  return {
    spotsLeft,
    filledPercent,
    isFull,
    almostFull: !isFull && spotsLeft <= event.capacity * 0.1,
  }
}
