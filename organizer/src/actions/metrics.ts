"use server";

import {
  getMetricSeriesForRange,
  type MetricRangeKey,
} from "@/lib/dashboard/queries";
import type { MetricId, MetricPoint } from "@/lib/types/metrics";

export async function fetchMetricSeriesAction(
  metricId: MetricId,
  range: MetricRangeKey,
  locale: string,
): Promise<{ ok: true; data: MetricPoint[] } | { ok: false; message: string }> {
  try {
    const data = await getMetricSeriesForRange(metricId, range, locale);
    return { ok: true, data };
  } catch {
    return { ok: false, message: "msgFormInvalid" };
  }
}
