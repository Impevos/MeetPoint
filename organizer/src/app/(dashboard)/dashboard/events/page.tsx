import { EventsPageClient } from "@/components/events/events-page";
import { listEvents } from "@/lib/events/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Events | MeetPoint",
  description: "Manage organization events",
};

export default async function EventsPage() {
  const { events, isDemo } = await listEvents();
  return <EventsPageClient events={events} isDemo={isDemo} />;
}
