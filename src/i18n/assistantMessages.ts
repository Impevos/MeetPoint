import type { Lang } from './messages'
import type { Budget, Mood, Timing } from '../data/assistant'

export const assistantMessages = {
  tr: {
    greeting: 'Merhaba! Günün nasıl geçiyor, ona göre etkinlik önereyim. Nasıl hissediyorsun?',
    title: 'Etkinlik asistanı',
    open: 'Asistanı aç',
    close: 'Asistanı kapat',
    startOver: 'Baştan başla',
    browseAll: 'Tüm etkinliklere göz at',
    budgetQuestion: 'Bilet fiyatı senin için önemli mi?',
    timingQuestion: 'Ne zaman müsaitsin?',
    mood: {
      energetic: 'Enerji dolu',
      calm: 'Sakin bir şey',
      learn: 'Öğrenmek istiyorum',
      social: 'İnsanlarla tanışmak istiyorum',
    },
    budget: {
      free: 'Sadece ücretsiz',
      any: 'Fiyat fark etmez',
    },
    timing: {
      week: 'Önümüzdeki hafta',
      month: 'Önümüzdeki ay',
      any: 'Ne zaman olursa',
    },
    moodReply: {
      energetic: 'Güzel — kalabalık ve biraz gürültülü bir şey bulalım.',
      calm: 'Anladım. Daha yavaş tempolu bir şey o zaman.',
      learn: 'Harika. Daha çok bilgiyle çıkacağın etkinliklere bakacağım.',
      social: 'Tamam — insanlarla tanışmaya uygun etkinlikler.',
    },
    suggestExact: 'Bence şunlara gidebilirsin:',
    suggestRelaxed: 'Üçüne de tam uyan yok; ruh haline en yakın olanlar:',
  },
  en: {
    greeting: 'Hi! Tell me how your day is going and I will suggest an event. How are you feeling?',
    title: 'Event assistant',
    open: 'Open event assistant',
    close: 'Close event assistant',
    startOver: 'Start over',
    browseAll: 'Browse all events',
    budgetQuestion: 'Does the ticket price matter?',
    timingQuestion: 'And when are you free?',
    mood: {
      energetic: 'Full of energy',
      calm: 'After something calm',
      learn: 'In the mood to learn',
      social: 'Want to meet people',
    },
    budget: {
      free: 'Free events only',
      any: 'Price is fine',
    },
    timing: {
      week: 'In the next week',
      month: 'In the next month',
      any: 'Whenever',
    },
    moodReply: {
      energetic: 'Good — let us find something with a crowd and a bit of noise.',
      calm: 'Noted. Something slower paced, then.',
      learn: 'Nice. I will look for events where you walk out knowing more.',
      social: 'Got it — events built around meeting people.',
    },
    suggestExact: 'Here is what I would go to:',
    suggestRelaxed: 'Nothing matched all three, so here are the closest ones by mood:',
  },
} as const

export type AssistantMessages = (typeof assistantMessages)[Lang]

export function getMoodChoices(t: AssistantMessages) {
  return (
    [
      { value: 'energetic' as Mood, label: t.mood.energetic, icon: 'bolt' },
      { value: 'calm' as Mood, label: t.mood.calm, icon: 'spa' },
      { value: 'learn' as Mood, label: t.mood.learn, icon: 'school' },
      { value: 'social' as Mood, label: t.mood.social, icon: 'diversity_3' },
    ] as const
  )
}

export function getBudgetChoices(t: AssistantMessages) {
  return (
    [
      { value: 'free' as Budget, label: t.budget.free, icon: 'sell' },
      { value: 'any' as Budget, label: t.budget.any, icon: 'payments' },
    ] as const
  )
}

export function getTimingChoices(t: AssistantMessages) {
  return (
    [
      { value: 'week' as Timing, label: t.timing.week, icon: 'today' },
      { value: 'month' as Timing, label: t.timing.month, icon: 'calendar_month' },
      { value: 'any' as Timing, label: t.timing.any, icon: 'all_inclusive' },
    ] as const
  )
}

export function moodReplyLocalized(mood: Mood, t: AssistantMessages) {
  return t.moodReply[mood]
}
