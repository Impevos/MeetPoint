export type TicketTier = {
  id: string
  name: string
  description: string
  /** Etkinlik fiyatına uygulanan çarpan — 0 ücretsiz bilet */
  multiplier: number
  /** Bilet kartında gösterilen kısa rozet */
  badge?: string
}

export const TICKET_TIERS: TicketTier[] = [
  {
    id: 'free',
    name: 'Free entry',
    description: 'Access to the main sessions. Seating is first come, first served.',
    multiplier: 0,
  },
  {
    id: 'student',
    name: 'Default',
    description: 'Standard admission — no discount or upgrade attached.',
    multiplier: 0.5,
  },
  {
    id: 'vip',
    name: 'VIP',
    description: 'Reserved seating, priority entry, and the networking hour afterwards.',
    multiplier: 2,
    badge: 'Popular',
  },
  {
    id: 'vip-plus',
    name: 'VIP+',
    description: 'Everything in VIP plus backstage access, the speaker dinner, and merch.',
    multiplier: 3,
  },
]

export function getTicketTier(id: string | null | undefined) {
  return TICKET_TIERS.find((tier) => tier.id === id)
}

export function ticketPrice(eventPrice: number, tier: TicketTier) {
  return Math.round(eventPrice * tier.multiplier)
}
