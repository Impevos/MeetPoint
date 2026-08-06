import type { LucideIcon } from "lucide-react";

export type MetricTone = "indigo" | "emerald" | "sapphire" | "amber";

export type MetricId =
  | "activeEvents"
  | "ticketsSold"
  | "attendees"
  | "todayCheckins";

export type MetricPoint = {
  date: string;
  label: string;
  value: number;
};

export type MetricSnapshot = {
  id: MetricId;
  value: number;
  hintValue?: number;
  series: MetricPoint[];
};

export type DashboardMetrics = {
  isLive: boolean;
  organizationId: string | null;
  activeEvents: MetricSnapshot;
  ticketsSold: MetricSnapshot;
  attendees: MetricSnapshot;
  todayCheckins: MetricSnapshot;
};

export type MetricDefinition = {
  id: MetricId;
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  tone: MetricTone;
  chartColor: string;
  series: MetricPoint[];
};

export function emptySeries(locale: string, days = 30): MetricPoint[] {
  const today = new Date();
  const points: MetricPoint[] = [];

  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    points.push({
      date: date.toISOString().slice(0, 10),
      label: new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
        day: "2-digit",
        month: "short",
      }).format(date),
      value: 0,
    });
  }

  return points;
}

export function emptyDashboardMetrics(locale = "tr"): DashboardMetrics {
  const series = emptySeries(locale);
  return {
    isLive: false,
    organizationId: null,
    activeEvents: { id: "activeEvents", value: 0, series },
    ticketsSold: { id: "ticketsSold", value: 0, series },
    attendees: { id: "attendees", value: 0, series },
    todayCheckins: { id: "todayCheckins", value: 0, series },
  };
}

export function sumMetricSeries(points: MetricPoint[]): number {
  return points.reduce((total, point) => total + point.value, 0);
}

export function formatMetricNumber(value: number, locale: string): string {
  return value.toLocaleString(locale === "tr" ? "tr-TR" : "en-US");
}
