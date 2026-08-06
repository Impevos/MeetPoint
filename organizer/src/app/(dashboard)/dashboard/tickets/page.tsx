import { TicketsPageClient } from "@/components/tickets/tickets-page";
import { listEvents, listTickets } from "@/lib/events/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Tickets | MeetPoint",
  description: "Manage event tickets",
};

export default async function TicketsPage() {
  const [{ tickets, isDemo }, { events }] = await Promise.all([
    listTickets(),
    listEvents(),
  ]);

  return (
    <TicketsPageClient tickets={tickets} events={events} isDemo={isDemo} />
  );
}
