import { addCalendarMonths } from "./_shared.js";

export interface AddYearsToMillisOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * Adds calendar years to a millis timestamp, clamping Feb 29 to Feb 28 in a non-leap
 * target year. Without `timeZone` it uses the runtime's local calendar, so a UTC server
 * and a New York browser can disagree; a `timeZone` gives one answer everywhere, moving
 * a DST-skipped wall time forward by the gap and taking the earlier of a repeated one.
 * `NaN` for `null`, an invalid timestamp or an unknown zone.
 *
 * @example addYearsToMillis(Date.UTC(2024, 1, 29, 12), 1, { timeZone: "UTC" }) // 1740744000000
 */
export function addYearsToMillis(
  millis: number | null | undefined,
  years: number,
  options?: AddYearsToMillisOptions,
): number {
  return addCalendarMonths(
    new Date(millis ?? Number.NaN),
    years * 12,
    options?.timeZone,
  ).getTime();
}
