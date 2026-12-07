import { addDaysToMillis } from "./add-days-to-millis.js";

export interface SubtractDaysFromMillisOptions {
  /** Counts calendar days in this IANA zone; without one, a day is exactly 24 hours. */
  timeZone?: string;
}

/**
 * Subtracts days from a millis timestamp. Without `timeZone` a day is exactly 24 hours;
 * with one it subtracts calendar days on that zone's wall clock, keeping the time of day.
 * Either way a fraction subtracts that share of 24 hours. `NaN` for `null` or an unknown zone.
 *
 * @example subtractDaysFromMillis(Date.UTC(2024, 0, 15), 5) // 1704844800000
 */
export function subtractDaysFromMillis(
  millis: number | null | undefined,
  days: number,
  options?: SubtractDaysFromMillisOptions,
): number {
  return addDaysToMillis(millis, -days, options);
}
