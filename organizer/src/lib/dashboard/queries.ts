import type { MetricId, MetricPoint } from "@/lib/types/metrics";
import { emptySeries } from "@/lib/types/metrics";
import type { MetricRangeKey } from "@/lib/dashboard/metric-ranges";
import type { OrgContext } from "@/lib/org/context";

export type { MetricRangeKey } from "@/lib/dashboard/metric-ranges";
export { METRIC_RANGE_OPTIONS } from "@/lib/dashboard/metric-ranges";

function dayKey(iso: string): string {
  return iso.slice(0, 10);
}

function daysBetween(from: Date, to: Date): number {
  const ms = to.getTime() - from.getTime();
  return Math.max(0, Math.floor(ms / (24 * 60 * 60 * 1000)));
}

function buildSeriesFromCounts(
  countsByDay: Map<string, number>,
  locale: string,
  dayCount: number,
): MetricPoint[] {
  const today = new Date();
  const points: MetricPoint[] = [];
  const safeDays = Math.min(Math.max(dayCount, 1), 730);

  for (let offset = safeDays - 1; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    const key = date.toISOString().slice(0, 10);
    points.push({
      date: key,
      label: new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
        day: "2-digit",
        month: "short",
      }).format(date),
      value: countsByDay.get(key) ?? 0,
    });
  }

  return points;
}

function startOfTodayIso(): string {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now.toISOString();
}

function daysAgoIso(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(0, 0, 0, 0);
  return date.toISOString();
}

function rangeToDayCount(range: MetricRangeKey): number | null {
  if (range === "all") return null;
  return Number(range);
}

type TimestampRow = { at: string };

async function fetchTimestampRows(
  metricId: MetricId,
  orgId: string,
  sinceIso: string | null,
  supabase: OrgContext["supabase"],
): Promise<TimestampRow[]> {
  if (metricId === "activeEvents") {
    let query = supabase
      .from("events")
      .select("created_at")
      .eq("organization_id", orgId)
      .eq("status", "published");
    if (sinceIso) query = query.gte("created_at", sinceIso);
    const { data } = await query;
    return (data ?? []).map((row) => ({ at: row.created_at }));
  }

  if (metricId === "todayCheckins") {
    let query = supabase
      .from("check_ins")
      .select("checked_in_at")
      .eq("organization_id", orgId);
    if (sinceIso) query = query.gte("checked_in_at", sinceIso);
    const { data } = await query;
    return (data ?? []).map((row) => ({ at: row.checked_in_at }));
  }

  let query = supabase
    .from("tickets")
    .select("sold_at")
    .eq("organization_id", orgId)
    .eq("status", "sold");
  if (sinceIso) query = query.gte("sold_at", sinceIso);
  const { data } = await query;
  return (data ?? []).map((row) => ({ at: row.sold_at }));
}

/**
 * Seçilen aralık için günlük seri üretir.
 * `all` = ilk kayıttan bugüne (en fazla 730 gün).
 */
export async function getMetricSeriesForRange(
  metricId: MetricId,
  range: MetricRangeKey,
  locale = "tr",
): Promise<MetricPoint[]> {
  const dayCount = rangeToDayCount(range);

  try {
    const { loadOrgContext } = await import("@/lib/org/context");
    const ctx = await loadOrgContext();
    if (!ctx) {
      return emptySeries(locale, dayCount ?? 30);
    }

    const { supabase, orgId } = ctx;
    const sinceIso = dayCount == null ? null : daysAgoIso(dayCount);
    const rows = await fetchTimestampRows(metricId, orgId, sinceIso, supabase);

    const countsByDay = new Map<string, number>();
    let earliest: Date | null = null;

    for (const row of rows) {
      const key = dayKey(row.at);
      countsByDay.set(key, (countsByDay.get(key) ?? 0) + 1);
      const d = new Date(row.at);
      if (!earliest || d < earliest) earliest = d;
    }

    if (dayCount != null) {
      return buildSeriesFromCounts(countsByDay, locale, dayCount);
    }

    // all: ilk kayıttan bugüne
    if (!earliest) {
      return emptySeries(locale, 30);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    earliest.setHours(0, 0, 0, 0);
    const span = Math.min(daysBetween(earliest, today) + 1, 730);
    return buildSeriesFromCounts(countsByDay, locale, span);
  } catch {
    return emptySeries(locale, dayCount ?? 30);
  }
}

/**
 * Kart özetleri — toplamlar + varsayılan 30 günlük seri.
 */
export async function getDashboardMetrics(
  locale = "tr",
): Promise<import("@/lib/types/metrics").DashboardMetrics> {
  const { emptyDashboardMetrics } = await import("@/lib/types/metrics");
  const { isSupabaseConfigured } = await import("@/lib/supabase/env");

  if (!isSupabaseConfigured()) {
    return emptyDashboardMetrics(locale);
  }

  try {
    const { loadOrgContext } = await import("@/lib/org/context");
    const ctx = await loadOrgContext();
    if (!ctx) {
      return { ...emptyDashboardMetrics(locale), isLive: true };
    }

    const { supabase, orgId } = ctx;
    const since = daysAgoIso(30);
    const todayStart = startOfTodayIso();

    const [
      activeEventsRes,
      ticketsRes,
      checkInsTodayRes,
      checkInsMonthRes,
      seriesEvents,
      seriesTickets,
      seriesCheckIns,
    ] = await Promise.all([
      supabase
        .from("events")
        .select("id", { count: "exact", head: true })
        .eq("organization_id", orgId)
        .eq("status", "published"),
      supabase
        .from("tickets")
        .select("id", { count: "exact", head: true })
        .eq("organization_id", orgId)
        .eq("status", "sold"),
      supabase
        .from("check_ins")
        .select("id", { count: "exact", head: true })
        .eq("organization_id", orgId)
        .gte("checked_in_at", todayStart),
      supabase
        .from("check_ins")
        .select("id", { count: "exact", head: true })
        .eq("organization_id", orgId)
        .gte("checked_in_at", since),
      getMetricSeriesForRange("activeEvents", "30", locale),
      getMetricSeriesForRange("ticketsSold", "30", locale),
      getMetricSeriesForRange("todayCheckins", "30", locale),
    ]);

    const ticketsSold = ticketsRes.count ?? 0;
    const monthCheckIns = checkInsMonthRes.count ?? 0;
    const checkInRate =
      ticketsSold > 0 ? Math.round((monthCheckIns / ticketsSold) * 100) : 0;

    return {
      isLive: true,
      organizationId: orgId,
      activeEvents: {
        id: "activeEvents",
        value: activeEventsRes.count ?? 0,
        series: seriesEvents,
      },
      ticketsSold: {
        id: "ticketsSold",
        value: ticketsSold,
        series: seriesTickets,
      },
      attendees: {
        id: "attendees",
        value: ticketsSold,
        hintValue: checkInRate,
        series: seriesTickets,
      },
      todayCheckins: {
        id: "todayCheckins",
        value: checkInsTodayRes.count ?? 0,
        series: seriesCheckIns,
      },
    };
  } catch {
    return emptyDashboardMetrics(locale);
  }
}
