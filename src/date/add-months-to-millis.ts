import { addCalendarMonths } from "./_shared.js";

export interface AddMonthsToMillisOptions {
  timeZone?: string;
}

/**
 * Adds calendar months to a millis timestamp, clamping to the target month's last day
 * (Jan 31 + 1 month is Feb 29). Without `timeZone` it uses the runtime's local calendar,
 * so a UTC server and a New York browser can disagree; a `timeZone` gives one answer
 * everywhere, moving a DST-skipped wall time forward by the gap and taking the earlier
 * of a repeated one. `NaN` for an invalid timestamp or an unknown zone.
 *
 * @example addMonthsToMillis(Date.UTC(2024, 0, 31, 12), 1, { timeZone: "UTC" }) // Date.UTC(2024, 1, 29, 12)
 */
export function addMonthsToMillis(
  millis: number,
  months: number,
  options?: AddMonthsToMillisOptions,
): number {
  return addCalendarMonths(new Date(millis), months, options?.timeZone).getTime();
}
