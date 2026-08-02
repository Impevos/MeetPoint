import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { getRecentActivity } from "@/lib/dashboard/activity";
import { getDashboardMetrics } from "@/lib/dashboard/queries";
import { getRequestLocale } from "@/lib/i18n/request-locale";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const locale = await getRequestLocale();
  const [metrics, activity] = await Promise.all([
    getDashboardMetrics(locale),
    getRecentActivity(8),
  ]);

  return (
    <DashboardOverview
      metrics={metrics}
      activity={activity.items}
      activityDemo={activity.isDemo}
    />
  );
}
