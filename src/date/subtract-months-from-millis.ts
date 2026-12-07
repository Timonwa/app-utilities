import { addMonthsToMillis } from "./add-months-to-millis.js";

export interface SubtractMonthsFromMillisOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * Subtracts calendar months from a millis timestamp, clamping to the target month's last
 * day (Mar 31 − 1 month is Feb 29). Without `timeZone` it uses the runtime's local
 * calendar, so a UTC server and a New York browser can disagree; a `timeZone` gives one
 * answer everywhere, moving a DST-skipped wall time forward by the gap and taking the
 * earlier of a repeated one. `NaN` for `null`, an invalid timestamp or an unknown zone.
 *
 * @example subtractMonthsFromMillis(Date.UTC(2024, 2, 31, 12), 1, { timeZone: "UTC" }) // 1709208000000
 */
export function subtractMonthsFromMillis(
  millis: number | null | undefined,
  months: number,
  options?: SubtractMonthsFromMillisOptions,
): number {
  return addMonthsToMillis(millis, -months, options);
}
