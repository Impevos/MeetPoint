import { getEventById } from './events'

export type WorkerAccountType = 'Staff' | 'Organizer-provided'
export type WorkerStatus = 'Active' | 'Passive'

export type WorkerAccount = {
  id: string
  name: string
  email: string
  /** Static demo credential — stands in for a real invite/password flow. */
  accessCode: string
  status: WorkerStatus
  type: WorkerAccountType
  assignedEventIds: string[]
  /** Days (ISO 'YYYY-MM-DD') the worker has explicitly marked themselves unavailable — vacation, another job, etc. */
  unavailableDates: string[]
  /** Organizer-provided accounts are meant to go Passive automatically once their event has passed. */
  temporary: boolean
  providedByOrganizer?: string
  createdAt: string
}

export const WORKERS: WorkerAccount[] = [
  {
    id: 'w-1',
    name: 'Marcus Webb',
    email: 'a@meetpoint.io',
    accessCode: 'a',
    status: 'Active',
    type: 'Staff',
    assignedEventIds: ['global-dev-summit', 'ai-product-conf'],
    unavailableDates: ['2026-08-19'],
    temporary: false,
    createdAt: 'Jul 2, 2026',
  },
  {
    id: 'w-2',
    name: 'Priya Nair',
    email: 'priya.nair@meetpoint.io',
    accessCode: 'entry2024',
    status: 'Active',
    type: 'Staff',
    assignedEventIds: ['indie-night-live'],
    unavailableDates: ['2026-08-08', '2026-08-09'],
    temporary: false,
    createdAt: 'Jul 2, 2026',
  },
  {
    id: 'w-3',
    name: 'DesignTech Crew — Sam',
    email: 'sam@designtechcollective.com',
    accessCode: 'guest2024',
    status: 'Active',
    type: 'Organizer-provided',
    assignedEventIds: ['global-dev-summit'],
    unavailableDates: [],
    temporary: true,
    providedByOrganizer: 'DesignTech Collective',
    createdAt: 'Jul 28, 2026',
  },
  {
    id: 'w-4',
    name: 'Riverside Clay — Jo',
    email: 'jo@riversideclay.com',
    accessCode: 'guest2024',
    status: 'Passive',
    type: 'Organizer-provided',
    assignedEventIds: ['mastering-ceramics'],
    unavailableDates: [],
    temporary: true,
    providedByOrganizer: 'Riverside Clay Studio',
    createdAt: 'Jun 20, 2026',
  },
  {
    id: 'w-5',
    name: 'Test Worker',
    email: 'w@gmail.com',
    accessCode: '123456',
    status: 'Active',
    type: 'Staff',
    assignedEventIds: ['global-dev-summit'],
    unavailableDates: [],
    temporary: false,
    createdAt: 'Aug 14, 2026',
  },
]

export function getWorkerByEmail(email: string) {
  const query = email.trim().toLowerCase()
  return WORKERS.find((worker) => worker.email.toLowerCase() === query)
}

export function getWorkerById(id: string) {
  return WORKERS.find((worker) => worker.id === id)
}

export function getWorkersForEvent(eventId: string) {
  return WORKERS.filter((worker) => worker.assignedEventIds.includes(eventId))
}

/** ISO dates the worker is already booked on — from confirmed assignments plus self-marked unavailability. */
export function getBusyDatesForWorker(worker: WorkerAccount): Set<string> {
  const assignedDates = worker.assignedEventIds
    .map((eventId) => getEventById(eventId)?.startDate)
    .filter((date): date is string => Boolean(date))
  return new Set([...assignedDates, ...worker.unavailableDates])
}

export function isWorkerAvailableForEvent(worker: WorkerAccount, eventId: string): boolean {
  const event = getEventById(eventId)
  if (!event) return true
  if (worker.assignedEventIds.includes(eventId)) return true
  return !getBusyDatesForWorker(worker).has(event.startDate)
}

/** Parse a 'YYYY-MM-DD' string as a local-time Date, avoiding UTC-parsing day-shift bugs. */
export function parseIsoDate(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function formatIsoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/** Event start dates the worker is assigned to, for rendering on a calendar. */
export function getAssignedDatesForWorker(worker: WorkerAccount): string[] {
  return worker.assignedEventIds
    .map((eventId) => getEventById(eventId)?.startDate)
    .filter((date): date is string => Boolean(date))
}
