import { supabase } from '../lib/supabase'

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

/**
 * Etkinlikler artık Supabase'den geliyor (bkz. `loadEventsFromSupabase`).
 * Dizi referansı sabit tutuluyor ve yerinde dolduruluyor ki `getEventById`
 * gibi senkron yardımcı fonksiyonları kullanan ekranlar değişmeden çalışsın —
 * bilet check-in akışındaki `ATTENDEE_TICKETS`'la aynı desen.
 */
export const EVENTS: EventItem[] = []

/** Son `loadEventsFromSupabase` çağrısından kalan hata — arayüz isterse gösterebilir. */
export let eventsLoadError: string | null = null

type EventRow = {
  id: string
  title: string
  description: string
  image: string
  category: EventCategory
  date_label: string
  start_date: string
  time_label: string
  location: string
  venue: string
  price: number
  attendees: number
  capacity: number
  organizer_message: string | null
  highlight: string | null
  organizers: {
    name: string
    tagline: string | null
    avatar_url: string | null
  } | null
}

function mapEventRow(row: EventRow): EventItem {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    image: row.image,
    category: row.category,
    date: row.date_label,
    startDate: row.start_date,
    time: row.time_label,
    location: row.location,
    venue: row.venue,
    price: row.price,
    attendees: row.attendees,
    capacity: row.capacity,
    organizer: {
      name: row.organizers?.name ?? 'Unknown organizer',
      tagline: row.organizers?.tagline ?? '',
      avatar: row.organizers?.avatar_url ?? '',
      message: row.organizer_message ?? '',
    },
    highlight: row.highlight ?? undefined,
  }
}

/**
 * Yayınlanmış etkinlikleri Supabase'den çekip `EVENTS`'i yerinde doldurur.
 * Uygulama açılışında bir kez çağrılır (bkz. `App.tsx`), böylece bu diziyi
 * senkron okuyan bütün ekranlar (BrowseEvents, AdminEvents, WorkerConsole, …)
 * ilk render'dan önce dolu veriyle çalışır.
 */
export async function loadEventsFromSupabase() {
  const { data, error } = await supabase
    .from('events')
    .select('*, organizers(name, tagline, avatar_url)')
    .eq('published', true)
    .order('start_date', { ascending: true })

  if (error) {
    eventsLoadError = error.message
    return
  }

  eventsLoadError = null
  EVENTS.length = 0
  EVENTS.push(...(data as EventRow[]).map(mapEventRow))
}

export function getEventById(id: string) {
  return EVENTS.find((event) => event.id === id)
}

/**
 * `loadEventsFromSupabase` only caches published events, so drafts and
 * pending-approval events (visible to their organizer or an admin via RLS,
 * but not to the public) never show up in `EVENTS`. Detail pages fall back
 * to this direct-by-id fetch — RLS alone decides whether the caller is
 * allowed to see it.
 */
export async function fetchEventById(id: string): Promise<EventItem | null> {
  const { data, error } = await supabase
    .from('events')
    .select('*, organizers(name, tagline, avatar_url)')
    .eq('id', id)
    .maybeSingle()

  if (error || !data) return null
  return mapEventRow(data as EventRow)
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
