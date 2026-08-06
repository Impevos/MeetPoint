"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  QrCode,
  Ticket,
  UserRound,
  Users,
} from "lucide-react";
import { MetricDetailModal } from "@/components/dashboard/MetricDetailModal";
import { useLocale } from "@/components/i18n/locale-provider";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CorporateIcon } from "@/components/ui/corporate-icon";
import type { ActivityItem } from "@/lib/dashboard/activity";
import { translateMessage } from "@/lib/i18n/dictionaries";
import type {
  DashboardMetrics,
  MetricDefinition,
  MetricId,
} from "@/lib/types/metrics";
import { formatMetricNumber } from "@/lib/types/metrics";
import { cn } from "@/lib/utils";

const CHART_COLORS: Record<MetricId, string> = {
  activeEvents: "#4f46e5",
  ticketsSold: "#059669",
  attendees: "#0284c7",
  todayCheckins: "#d97706",
};

type DashboardOverviewProps = {
  metrics: DashboardMetrics;
  activity: ActivityItem[];
  activityDemo?: boolean;
};

function formatActivityTime(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

export function DashboardOverview({
  metrics,
  activity,
  activityDemo = false,
}: DashboardOverviewProps) {
  const { t, locale } = useLocale();
  const [activeMetricId, setActiveMetricId] = useState<MetricId | null>(null);

  const stats = useMemo<MetricDefinition[]>(() => {
    const checkinRate =
      typeof metrics.attendees.hintValue === "number"
        ? `${t.metricsCheckinRate} %${metrics.attendees.hintValue}`
        : t.statCheckinRateEmpty;

    return [
      {
        id: "activeEvents",
        label: t.statActiveEvents,
        value: formatMetricNumber(metrics.activeEvents.value, locale),
        hint: t.statThisMonth,
        icon: CalendarDays,
        tone: "indigo",
        chartColor: CHART_COLORS.activeEvents,
        series: metrics.activeEvents.series,
      },
      {
        id: "ticketsSold",
        label: t.statTicketsSold,
        value: formatMetricNumber(metrics.ticketsSold.value, locale),
        hint: t.statAllTimeSold,
        icon: Ticket,
        tone: "emerald",
        chartColor: CHART_COLORS.ticketsSold,
        series: metrics.ticketsSold.series,
      },
      {
        id: "attendees",
        label: t.statAttendees,
        value: formatMetricNumber(metrics.attendees.value, locale),
        hint: checkinRate,
        icon: Users,
        tone: "sapphire",
        chartColor: CHART_COLORS.attendees,
        series: metrics.attendees.series,
      },
      {
        id: "todayCheckins",
        label: t.statTodayCheckins,
        value: formatMetricNumber(metrics.todayCheckins.value, locale),
        hint: t.statQrVerified,
        icon: QrCode,
        tone: "amber",
        chartColor: CHART_COLORS.todayCheckins,
        series: metrics.todayCheckins.series,
      },
    ];
  }, [locale, metrics, t]);

  const activeMetric =
    stats.find((stat) => stat.id === activeMetricId) ?? null;

  const statusLine = metrics.isLive
    ? t.metricsLive
    : activityDemo || !metrics.isLive
      ? t.metricsDemo
      : t.metricsEmpty;

  return (
    <div className="space-y-8">
      <section className="brand-panel section-enter relative overflow-hidden rounded-2xl border border-white/10 p-6 sm:p-8 lg:p-10">
        <div className="media-brand-overlay pointer-events-none absolute inset-0 opacity-35" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-eyebrow text-on-brand-subtle">{t.overviewEyebrow}</p>
            <h1 className="text-display text-on-brand-strong">{t.overview}</h1>
            <p className="text-sm leading-relaxed text-on-brand sm:text-base">
              {t.overviewDesc}
            </p>
            <p className="text-xs font-semibold text-emerald-200/90">
              {statusLine}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/dashboard/profile">
              <Button
                variant="accent"
                className="gap-1.5 border-white/15 shadow-[var(--shadow-lift)]"
              >
                {t.goToProfile}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Button>
            </Link>
            <Link href="/dashboard/settings">
              <Button
                variant="outline"
                className="gap-1.5 border-white/25 bg-white/10 text-white hover:bg-white/15"
              >
                {t.settings}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-enter section-enter-delay-1 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <button
            key={stat.id}
            type="button"
            onClick={() => setActiveMetricId(stat.id)}
            aria-label={`${t.metricOpenDetail}: ${stat.label}`}
            className="group text-left"
          >
            <Card
              className={cn(
                "relative h-full transition-premium",
                "hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-lift)]",
                "focus-within:ring-2 focus-within:ring-ring",
              )}
            >
              <span
                className={cn(
                  "absolute top-3 right-3 inline-flex h-7 w-7 items-center justify-center rounded-md border border-primary/20 bg-primary-50 text-primary transition-premium",
                  "group-hover:border-primary/40 group-hover:bg-primary/10",
                  "dark:border-primary-bright/30 dark:bg-primary-100/25 dark:text-primary-bright",
                )}
                aria-hidden
              >
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </span>

              <CardContent className="space-y-3 pt-5 sm:pt-6">
                <div className="flex items-center justify-between gap-3 pr-8">
                  <p className="text-label text-slate-600 dark:text-slate-300">
                    {stat.label}
                  </p>
                  <CorporateIcon icon={stat.icon} tone={stat.tone} />
                </div>
                <p className="text-2xl font-semibold tracking-tight text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold text-primary dark:text-primary-bright">
                  {stat.hint}
                </p>
              </CardContent>
            </Card>
          </button>
        ))}
      </section>

      <section className="section-enter section-enter-delay-2 grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="overflow-hidden xl:col-span-1">
          <div className="h-1 bg-gradient-corporate" />
          <CardHeader>
            <div className="mb-1 flex items-center gap-2">
              <CorporateIcon icon={UserRound} tone="indigo" size="sm" />
              <CardTitle className="text-title">{t.profileCardTitle}</CardTitle>
            </div>
            <CardDescription className="text-body-muted text-slate-600 dark:text-slate-300">
              {t.profileCardDesc}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/dashboard/profile">
              <Button variant="primary" size="sm" className="gap-1.5">
                {t.goToProfile}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="overflow-hidden lg:col-span-1 xl:col-span-2">
          <div className="h-1 bg-gradient-cta" />
          <CardHeader>
            <div className="mb-1 flex items-center gap-2">
              <CorporateIcon icon={Ticket} tone="emerald" size="sm" />
              <CardTitle className="text-title">{t.recentActivity}</CardTitle>
            </div>
            <CardDescription className="text-body-muted text-slate-600 dark:text-slate-300">
              {t.recentActivityDesc}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {activity.length === 0 ? (
              <div className="flex min-h-[13rem] flex-col items-center justify-center rounded-xl border border-dashed border-primary/25 bg-primary-50/70 px-6 py-12 text-center dark:border-primary-bright/25 dark:bg-primary-100/30">
                <CorporateIcon
                  icon={CalendarDays}
                  tone="indigo"
                  size="lg"
                  className="mx-auto"
                />
                <p className="mt-4 text-sm font-semibold text-primary dark:text-primary-bright">
                  {t.noActivityTitle}
                </p>
                <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-300">
                  {t.noActivityDesc}
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-primary/10 dark:divide-primary-bright/15">
                {activity.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                        {translateMessage(t, item.subtitle)}
                      </p>
                    </div>
                    <time className="shrink-0 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {formatActivityTime(item.at, locale)}
                    </time>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </section>

      <MetricDetailModal
        metric={activeMetric}
        open={Boolean(activeMetric)}
        onClose={() => setActiveMetricId(null)}
      />
    </div>
  );
}
