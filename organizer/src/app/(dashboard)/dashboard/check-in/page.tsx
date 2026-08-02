import { CheckInPageClient } from "@/components/check-in/check-in-page";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Check-in | MeetPoint",
  description: "Verify ticket QR codes at the door",
};

export default function CheckInPage() {
  const isDemo = !isSupabaseConfigured();
  return <CheckInPageClient isDemo={isDemo} />;
}
