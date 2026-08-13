import {
  formatAttendees,
  type EventCategory,
  type EventItem,
} from '../data/events'
import type { AppMessages } from './appMessages'
import { eventContentTr } from './eventContent'
import type { Lang } from './messages'

export function localizeEvent(event: EventItem, lang: Lang): EventItem {
  if (lang === 'en') return event
  const tr = eventContentTr[event.id]
  if (!tr) return event
  return {
    ...event,
    ...tr,
    organizer: tr.organizer
      ? { ...event.organizer, ...tr.organizer }
      : event.organizer,
  }
}

export function categoryLabel(
  category: EventCategory,
  t: AppMessages,
): string {
  return t.categories[category] ?? category
}

export function highlightLabel(
  highlight: string | undefined,
  t: AppMessages,
): string | undefined {
  if (!highlight) return undefined
  const key = highlight as keyof typeof t.highlights
  return t.highlights[key] ?? highlight
}

export function formatPriceI18n(price: number, t: AppMessages): string {
  return price === 0 ? t.event.free : `$${price}`
}

export function formatAttending(count: number, t: AppMessages): string {
  return `${formatAttendees(count)} ${t.event.attending}`
}

export function formatJoined(count: number, t: AppMessages): string {
  return `${formatAttendees(count)} ${t.event.joined}`
}

export function formatJoinedOf(
  attendees: number,
  capacity: number,
  t: AppMessages,
): string {
  return `${attendees} / ${capacity} ${t.event.joined}`
}

export function formatSpotLimit(capacity: number, t: AppMessages): string {
  return `${capacity} ${t.event.spotLimit}`
}

export function formatSpotsLeft(spotsLeft: number, t: AppMessages): string {
  const word =
    spotsLeft === 1 ? t.event.spotOne : t.event.spotMany
  return `${spotsLeft} ${word} ${t.event.left}`
}

export function formatPercentFull(percent: number, t: AppMessages): string {
  return `${percent}% ${t.event.fullLabel}`
}
