/** How full something is, as a band rather than a colour, which the app maps to its own
 *  design tokens. */
export type UsageLevel = "low" | "medium" | "high" | "critical";

export interface GetUsageLevelOptions {
  medium?: number;
  high?: number;
  critical?: number;
}

const DEFAULT_USAGE_THRESHOLDS = { medium: 50, high: 70, critical: 90 } as const;

/**
 * Buckets a usage percentage into a band, so the caller maps the band to its own colours.
 * Thresholds are inclusive and default to 50/70/90, each on its own, so `{ critical: 80 }`
 * keeps the other two. `NaN`, `null` and `undefined` read as no usage (`"low"`), like
 * `getStoragePercent`'s 0%; Infinity is `"critical"`.
 *
 * @example getUsageLevel(95) // "critical"
 */
export function getUsageLevel(
  percent: number | null | undefined,
  options?: GetUsageLevelOptions | null,
): UsageLevel {
  const medium = options?.medium ?? DEFAULT_USAGE_THRESHOLDS.medium;
  const high = options?.high ?? DEFAULT_USAGE_THRESHOLDS.high;
  const critical = options?.critical ?? DEFAULT_USAGE_THRESHOLDS.critical;
  // NaN fails every comparison below, so it lands on "low" by design, not by accident.
  const usage = typeof percent === "number" ? percent : 0;
  if (usage >= critical) return "critical";
  if (usage >= high) return "high";
  if (usage >= medium) return "medium";
  return "low";
}
