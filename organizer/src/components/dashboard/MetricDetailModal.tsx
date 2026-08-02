"use client";

import { useEffect, useId, useMemo, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTheme } from "next-themes";
import { fetchMetricSeriesAction } from "@/actions/metrics";
import { useLocale } from "@/components/i18n/locale-provider";
import { Button } from "@/components/ui/button";
import { CorporateIcon } from "@/components/ui/corporate-icon";
import {
  METRIC_RANGE_OPTIONS,
  type MetricRangeKey,
} from "@/lib/dashboard/metric-ranges";
import { sumMetricSeries } from "@/lib/dashboard/metric-series";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { MetricDefinition, MetricPoint } from "@/lib/types/metrics";
import { cn } from "@/lib/utils";

type MetricDetailModalProps = {
  metric: MetricDefinition | null;
  open: boolean;
  onClose: () => void;
};

type ChartTooltipProps = {
  active?: boolean;
  payload?: Array<{ value?: number }>;
  label?: string;
};

function rangeLabel(t: Dictionary, range: MetricRangeKey): string {
  switch (range) {
    case "7":
      return t.metricRange7;
    case "30":
      return t.metricRange30;
    case "90":
      return t.metricRange90;
    case "180":
      return t.metricRange180;
    case "365":
      return t.metricRange365;
    case "all":
      return t.metricRangeAll;
  }
}

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-primary/15 bg-card px-3 py-2 text-xs shadow-[var(--shadow-soft)] dark:border-primary-bright/25">
      <p className="font-semibold text-foreground">{label}</p>
      <p className="mt-0.5 text-slate-600 dark:text-slate-300">
        {payload[0]?.value ?? 0}
      </p>
    </div>
  );
}

export function MetricDetailModal({
  metric,
  open,
  onClose,
}: MetricDetailModalProps) {
  const { t, locale } = useLocale();
  const { resolvedTheme } = useTheme();
  const titleId = useId();
  const isDark = resolvedTheme === "dark";
  const [range, setRange] = useState<MetricRangeKey>("30");
  const [series, setSeries] = useState<MetricPoint[]>([]);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!open || !metric) return;
    setRange("30");
    setSeries(metric.series);
  }, [metric, open]);

  useEffect(() => {
    if (!open || !metric) return;

    startTransition(async () => {
      const result = await fetchMetricSeriesAction(metric.id, range, locale);
      if (result.ok) {
        setSeries(result.data);
      }
    });
  }, [locale, metric, open, range]);

  const total = useMemo(() => sumMetricSeries(series), [series]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, open]);

  if (!open || !metric || typeof document === "undefined") return null;

  const axisColor = isDark ? "#94a3b8" : "#64748b";
  const gridColor = isDark ? "rgba(148,163,184,0.18)" : "rgba(100,116,139,0.2)";

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4 sm:p-6"
      role="presentation"
    >
      <button
        type="button"
        aria-label={t.metricModalClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "relative z-[101] my-auto flex w-full max-w-3xl max-h-[min(90vh,52rem)] flex-col overflow-hidden rounded-2xl border border-outline/25 bg-card shadow-modal dark:border-outline/35",
          "content-fade-in",
        )}
      >
        <div
          className="h-1 shrink-0"
          style={{
            background: `linear-gradient(90deg, ${metric.chartColor}, transparent)`,
          }}
        />

        <header className="flex shrink-0 items-start justify-between gap-3 border-b border-primary/10 px-5 py-4 dark:border-primary-bright/15 sm:px-6">
          <div className="flex min-w-0 items-start gap-3">
            <CorporateIcon icon={metric.icon} tone={metric.tone} size="md" />
            <div className="min-w-0">
              <p className="text-eyebrow text-primary dark:text-primary-bright">
                {rangeLabel(t, range)}
              </p>
              <h2
                id={titleId}
                className="truncate text-lg font-semibold tracking-tight text-foreground"
              >
                {metric.label}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {metric.hint}
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t.metricModalClose}
            onClick={onClose}
            className="h-9 w-9 shrink-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="border-b border-primary/10 px-5 py-3 sm:px-6 dark:border-primary-bright/15">
            <label className="block space-y-2">
              <span className="text-label">{t.metricRangeLabel}</span>
              <div className="flex flex-wrap gap-2">
                {METRIC_RANGE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setRange(option)}
                    className={cn(
                      "rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-premium",
                      range === option
                        ? "border-primary bg-primary/10 text-primary dark:border-primary-bright dark:bg-primary-100/30 dark:text-primary-bright"
                        : "border-primary/15 text-slate-600 hover:border-primary/30 dark:border-primary-bright/20 dark:text-slate-300",
                    )}
                  >
                    {rangeLabel(t, option)}
                  </button>
                ))}
              </div>
            </label>
          </div>

          <div className="grid gap-3 border-b border-primary/10 px-5 py-4 sm:grid-cols-3 sm:px-6 dark:border-primary-bright/15">
            <div className="rounded-xl border border-primary/10 bg-primary-50/60 px-3 py-2.5 dark:border-primary-bright/15 dark:bg-primary-100/20">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t.metricModalSnapshot}
              </p>
              <p className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                {metric.value}
              </p>
            </div>
            <div className="rounded-xl border border-primary/10 bg-card px-3 py-2.5 dark:border-primary-bright/15 sm:col-span-2">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t.metricModalRangeTotal} · {rangeLabel(t, range)}
              </p>
              <p className="mt-1 text-xl font-semibold tracking-tight text-foreground">
                {total.toLocaleString(locale === "tr" ? "tr-TR" : "en-US")}
              </p>
            </div>
          </div>

          <div className="relative h-[14rem] w-full px-2 py-3 sm:h-[18rem] sm:px-4 sm:py-4">
            {isPending ? (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-card/70 text-sm text-slate-500">
                {t.metricRangeLoading}
              </div>
            ) : null}
            {!isPending && total === 0 ? (
              <div className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center text-sm text-slate-500 dark:text-slate-400">
                {t.metricModalEmpty}
              </div>
            ) : null}
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={series}
                margin={{ top: 8, right: 12, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id={`metric-fill-${metric.id}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor={metric.chartColor}
                      stopOpacity={0.35}
                    />
                    <stop
                      offset="100%"
                      stopColor={metric.chartColor}
                      stopOpacity={0.02}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
                <XAxis
                  dataKey="label"
                  tick={{ fill: axisColor, fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  minTickGap={28}
                />
                <YAxis
                  tick={{ fill: axisColor, fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  width={36}
                />
                <Tooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="value"
                  name={t.metricModalSeries}
                  stroke={metric.chartColor}
                  strokeWidth={2.5}
                  fill={`url(#metric-fill-${metric.id})`}
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-primary/10 px-5 py-3 dark:border-primary-bright/15 sm:px-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t.metricModalHint}
          </p>
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            {t.metricModalClose}
          </Button>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
