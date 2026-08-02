import { loadOrgContext } from "@/lib/org/context";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type ActivityItem = {
  id: string;
  type: "event" | "ticket" | "checkin";
  title: string;
  subtitle: string;
  at: string;
};

/**
 * Only real DB rows. No fake sample list when the app has no events yet.
 */
export async function getRecentActivity(limit = 8): Promise<{
  items: ActivityItem[];
  isDemo: boolean;
}> {
  if (!isSupabaseConfigured()) {
    return { items: [], isDemo: true };
  }

  const ctx = await loadOrgContext();
  if (!ctx) {
    return { items: [], isDemo: false };
  }

  const { supabase, orgId } = ctx;
  const perSource = Math.max(limit, 8);

  const [eventsRes, ticketsRes, checkInsRes] = await Promise.all([
    supabase
      .from("events")
      .select("id, title, created_at")
      .eq("organization_id", orgId)
      .order("created_at", { ascending: false })
      .limit(perSource),
    supabase
      .from("tickets")
      .select("id, buyer_email, sold_at, events(title)")
      .eq("organization_id", orgId)
      .order("sold_at", { ascending: false })
      .limit(perSource),
    supabase
      .from("check_ins")
      .select("id, checked_in_at, events(title), tickets(buyer_email)")
      .eq("organization_id", orgId)
      .order("checked_in_at", { ascending: false })
      .limit(perSource),
  ]);

  const items: ActivityItem[] = [];

  for (const row of eventsRes.data ?? []) {
    items.push({
      id: `event-${row.id}`,
      type: "event",
      title: row.title,
      subtitle: "activityEventCreated",
      at: row.created_at,
    });
  }

  for (const row of ticketsRes.data ?? []) {
    const raw = row as {
      id: string;
      buyer_email: string | null;
      sold_at: string;
      events: { title: string } | { title: string }[] | null;
    };
    const events = raw.events;
    const eventTitle = Array.isArray(events)
      ? (events[0]?.title ?? "")
      : (events?.title ?? "");

    items.push({
      id: `ticket-${raw.id}`,
      type: "ticket",
      title: raw.buyer_email ?? eventTitle ?? raw.id.slice(0, 8),
      subtitle: "activityTicketSold",
      at: raw.sold_at,
    });
  }

  for (const row of checkInsRes.data ?? []) {
    const raw = row as {
      id: string;
      checked_in_at: string;
      events: { title: string } | { title: string }[] | null;
      tickets:
        | { buyer_email: string | null }
        | { buyer_email: string | null }[]
        | null;
    };
    const events = raw.events;
    const eventTitle = Array.isArray(events)
      ? (events[0]?.title ?? "—")
      : (events?.title ?? "—");
    const tickets = raw.tickets;
    const buyerEmail = Array.isArray(tickets)
      ? tickets[0]?.buyer_email
      : tickets?.buyer_email;

    items.push({
      id: `checkin-${raw.id}`,
      type: "checkin",
      title: buyerEmail ?? eventTitle,
      subtitle: "activityCheckIn",
      at: raw.checked_in_at,
    });
  }

  items.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());

  return { items: items.slice(0, limit), isDemo: false };
}
