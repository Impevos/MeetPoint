import { supabase } from '../lib/supabase'
import { TICKET_TIERS, ticketPrice } from './tickets'

export type ResolvedTicketTier = {
  id: string
  name: string
  description: string
  badge?: string
  price: number
}

type PriceRow = {
  tier_id: string
  price: number
  ticket_tiers: { name: string; description: string; badge: string | null } | null
}

/**
 * Real per-event ticket prices, set by the organizer when creating the
 * event (see OrganizerPanel). Falls back to the old
 * `event.price * tier.multiplier` formula for events that predate this
 * feature (e.g. the seeded demo events), so nothing breaks for those.
 */
export async function fetchTierPricesForEvent(event: { id: string; price: number }): Promise<ResolvedTicketTier[]> {
  const { data, error } = await supabase
    .from('event_ticket_prices')
    .select('tier_id, price, ticket_tiers(name, description, badge)')
    .eq('event_id', event.id)

  if (!error && data && data.length > 0) {
    return (data as unknown as PriceRow[])
      .map((row) => ({
        id: row.tier_id,
        name: row.ticket_tiers?.name ?? row.tier_id,
        description: row.ticket_tiers?.description ?? '',
        badge: row.ticket_tiers?.badge ?? undefined,
        price: row.price,
      }))
      .sort((a, b) => a.price - b.price)
  }

  return TICKET_TIERS.map((tier) => ({
    id: tier.id,
    name: tier.name,
    description: tier.description,
    badge: tier.badge,
    price: ticketPrice(event.price, tier),
  }))
}
