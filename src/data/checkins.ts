export type AttendeeTicket = {
  id: string
  pnr: string
  attendeeName: string
  eventId: string
  tierId: string
  checkedIn: boolean
  checkedInAt?: string
}

export const ATTENDEE_TICKETS: AttendeeTicket[] = [
  { id: 't-1001', pnr: 'GDS-4F2K', attendeeName: 'Alan Turing', eventId: 'global-dev-summit', tierId: 'vip', checkedIn: true, checkedInAt: '9:04 AM' },
  { id: 't-1002', pnr: 'GDS-7Q9X', attendeeName: 'Katherine Johnson', eventId: 'global-dev-summit', tierId: 'student', checkedIn: false },
  { id: 't-1003', pnr: 'GDS-2M8L', attendeeName: 'Margaret Hamilton', eventId: 'global-dev-summit', tierId: 'free', checkedIn: false },
  { id: 't-1004', pnr: 'AIC-9D3R', attendeeName: 'Grace Hopper', eventId: 'ai-product-conf', tierId: 'vip-plus', checkedIn: false },
  { id: 't-1005', pnr: 'AIC-5T1B', attendeeName: 'Ada Lovelace', eventId: 'ai-product-conf', tierId: 'free', checkedIn: true, checkedInAt: '10:12 AM' },
  { id: 't-1006', pnr: 'INL-6H4W', attendeeName: 'Nick Carraway', eventId: 'indie-night-live', tierId: 'free', checkedIn: false },
  { id: 't-1007', pnr: 'INL-3P7Y', attendeeName: 'Jordan Baker', eventId: 'indie-night-live', tierId: 'vip', checkedIn: false },
]

/** Payload encoded into each ticket's QR code — kept short and easy to match against. */
export function qrPayloadFor(ticket: AttendeeTicket) {
  return `MEETPOINT:${ticket.id}`
}

export function findTicketByQrPayload(payload: string) {
  const match = payload.trim().match(/^MEETPOINT:(.+)$/)
  if (!match) return undefined
  return ATTENDEE_TICKETS.find((ticket) => ticket.id === match[1])
}

export function findTicketByPnr(pnr: string) {
  const query = pnr.trim().toUpperCase()
  return ATTENDEE_TICKETS.find((ticket) => ticket.pnr === query)
}

export function getTicketsForEvent(eventId: string) {
  return ATTENDEE_TICKETS.filter((ticket) => ticket.eventId === eventId)
}
