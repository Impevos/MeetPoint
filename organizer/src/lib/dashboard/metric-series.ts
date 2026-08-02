import type { MetricPoint } from "@/lib/types/metrics";

export function sumMetricSeries(points: MetricPoint[]): number {
  return points.reduce((total, point) => total + point.value, 0);
}
