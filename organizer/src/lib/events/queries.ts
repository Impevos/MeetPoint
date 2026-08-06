import { loadOrgContext } from "@/lib/org/context";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { EventRow, TicketRow } from "@/lib/types/database";

export type EventListItem = Pick<
  EventRow,
  "id" | "title" | "status" | "starts_at" | "ends_at" | "created_at"
>;

export type TicketListItem = Pick<
  TicketRow,
  "id" | "event_id" | "buyer_email" | "status" | "sold_at"
> & {
  event_title: string;
  /** Ticket UUID exposed as scannable code until optional `code` column is migrated. */
  code: string;
};

const DEMO_EVENTS: EventListItem[] = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    title: "Product Launch Summit",
    status: "published",
    starts_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    ends_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 + 3 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    title: "Team Offsite 2026",
    status: "draft",
    starts_at: null,
    ends_at: null,
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

const DEMO_TICKETS: TicketListItem[] = [
  {
    id: "00000000-0000-4000-8000-000000000101",
    event_id: DEMO_EVENTS[0]!.id,
    event_title: DEMO_EVENTS[0]!.title,
    buyer_email: "guest@example.com",
    status: "sold",
    sold_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    code: "00000000-0000-4000-8000-000000000101",
  },
];

export async function listEvents(): Promise<{
  events: EventListItem[];
  isDemo: boolean;
}> {
  if (!isSupabaseConfigured()) {
    return { events: DEMO_EVENTS, isDemo: true };
  }

  const ctx = await loadOrgContext();
  if (!ctx) {
    return { events: [], isDemo: false };
  }

  const { supabase, orgId } = ctx;
  const { data, error } = await supabase
    .from("events")
    .select("id, title, status, starts_at, ends_at, created_at")
    .eq("organization_id", orgId)
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    return { events: [], isDemo: false };
  }

  return { events: data ?? [], isDemo: false };
}

export async function listTickets(): Promise<{
  tickets: TicketListItem[];
  isDemo: boolean;
}> {
  if (!isSupabaseConfigured()) {
    return { tickets: DEMO_TICKETS, isDemo: true };
  }

  const ctx = await loadOrgContext();
  if (!ctx) {
    return { tickets: [], isDemo: false };
  }

  const { supabase, orgId } = ctx;
  const { data, error } = await supabase
    .from("tickets")
    .select(
      "id, event_id, buyer_email, status, sold_at, events(title)",
    )
    .eq("organization_id", orgId)
    .order("sold_at", { ascending: false })
    .limit(50);

  if (error) {
    return { tickets: [], isDemo: false };
  }

  const tickets: TicketListItem[] = (data ?? []).map((row) => {
    const events = row.events as { title: string } | { title: string }[] | null;
    const eventTitle = Array.isArray(events)
      ? (events[0]?.title ?? "—")
      : (events?.title ?? "—");

    return {
      id: row.id,
      event_id: row.event_id,
      buyer_email: row.buyer_email,
      status: row.status,
      sold_at: row.sold_at,
      event_title: eventTitle,
      code: row.id,
    };
  });

  return { tickets, isDemo: false };
}
