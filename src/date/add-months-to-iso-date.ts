import { addCalendarMonths, readIsoString, toIsoStringOrEmpty } from "./_shared.js";

export interface AddMonthsToISODateOptions {
  timeZone?: string;
}

/**
 * Adds calendar months to an ISO string, clamping to the target month's last day (Jan 31
 * + 1 month is Feb 29). Without `timeZone` it uses the runtime's local calendar, so a
 * UTC server and a New York browser can disagree; a `timeZone` gives one answer
 * everywhere, moving a DST-skipped wall time forward by the gap and taking the earlier
 * of a repeated one. `""` for a string that isn't ISO, `null` or an unknown zone.
 *
 * @example addMonthsToISODate("2024-01-31T17:00:00.000Z", 1, { timeZone: "America/New_York" }) // "2024-02-29T17:00:00.000Z"
 */
export function addMonthsToISODate(
  isoString: string | null | undefined,
  months: number,
  options?: AddMonthsToISODateOptions,
): string {
  const date = readIsoString(isoString);
  if (!date) return "";
  return toIsoStringOrEmpty(addCalendarMonths(date, months, options?.timeZone));
}
