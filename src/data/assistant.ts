import { EVENTS, type EventCategory, type EventItem } from './events'

/**
 * Asistan üç kısa soru sorar ve cevaplara göre mevcut etkinlikleri filtreler.
 * Bir dil modeline bağlanmıyor; tüm mantık burada, veriyle birlikte duruyor.
 */

export type Mood = 'energetic' | 'calm' | 'learn' | 'social'
export type Budget = 'free' | 'any'
export type Timing = 'week' | 'month' | 'any'

export type Answers = {
  mood?: Mood
  budget?: Budget
  timing?: Timing
}

export type Choice<T> = {
  value: T
  labelKey: string
  icon: string
}

export const MOOD_CHOICES: Choice<Mood>[] = [
  { value: 'energetic', labelKey: 'assistant.moodEnergetic', icon: 'bolt' },
  { value: 'calm', labelKey: 'assistant.moodCalm', icon: 'spa' },
  { value: 'learn', labelKey: 'assistant.moodLearn', icon: 'school' },
  { value: 'social', labelKey: 'assistant.moodSocial', icon: 'diversity_3' },
]

export const BUDGET_CHOICES: Choice<Budget>[] = [
  { value: 'free', labelKey: 'assistant.budgetFree', icon: 'sell' },
  { value: 'any', labelKey: 'assistant.budgetAny', icon: 'payments' },
]

export const TIMING_CHOICES: Choice<Timing>[] = [
  { value: 'week', labelKey: 'assistant.timingWeek', icon: 'today' },
  { value: 'month', labelKey: 'assistant.timingMonth', icon: 'calendar_month' },
  { value: 'any', labelKey: 'assistant.timingAny', icon: 'all_inclusive' },
]

const MOOD_CATEGORIES: Record<Mood, EventCategory[]> = {
  energetic: ['Music', 'Sports'],
  calm: ['Art', 'Workshop'],
  learn: ['Tech', 'Workshop'],
  social: ['Business', 'Tech'],
}

const MOOD_REPLIES: Record<Mood, string> = {
  energetic: 'Good — let us find something with a crowd and a bit of noise.',
  calm: 'Noted. Something slower paced, then.',
  learn: 'Nice. I will look for events where you walk out knowing more.',
  social: 'Got it — events built around meeting people.',
}

export function moodReply(mood: Mood) {
  return MOOD_REPLIES[mood]
}

function daysFromToday(startDate: string) {
  const start = new Date(`${startDate}T00:00:00`).getTime()
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.round((start - today.getTime()) / 86_400_000)
}

function matchesTiming(event: EventItem, timing: Timing) {
  if (timing === 'any') return true
  const days = daysFromToday(event.startDate)
  if (days < 0) return false
  return days <= (timing === 'week' ? 7 : 30)
}

export type Suggestion = {
  events: EventItem[]
  /** Filtrelerin tamamı karşılanamadıysa true — arayüz bunu kullanıcıya söyler */
  relaxed: boolean
}

const MAX_SUGGESTIONS = 3

/**
 * Önce üç kriterin tamamıyla arar. Sonuç çıkmazsa tarih ve bütçe koşullarını
 * bırakıp yalnızca kategoriye göre arar; boş liste döndürmek yerine dürüstçe
 * "tam eşleşme yok" demek daha kullanışlı.
 */
export function suggestEvents(answers: Required<Answers>): Suggestion {
  const categories = MOOD_CATEGORIES[answers.mood]

  const byPopularity = (a: EventItem, b: EventItem) => b.attendees - a.attendees

  const exact = EVENTS.filter(
    (event) =>
      categories.includes(event.category) &&
      (answers.budget === 'any' || event.price === 0) &&
      matchesTiming(event, answers.timing),
  ).sort(byPopularity)

  if (exact.length > 0) {
    return { events: exact.slice(0, MAX_SUGGESTIONS), relaxed: false }
  }

  const relaxed = EVENTS.filter((event) => categories.includes(event.category)).sort(byPopularity)

  return { events: relaxed.slice(0, MAX_SUGGESTIONS), relaxed: true }
}
