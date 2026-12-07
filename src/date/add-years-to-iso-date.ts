import { addCalendarMonths, readIsoString, toIsoStringOrEmpty } from "./_shared.js";

export interface AddYearsToISODateOptions {
  timeZone?: string;
}

/**
 * Adds calendar years to an ISO string, clamping Feb 29 to Feb 28 in a non-leap target
 * year. Without `timeZone` it uses the runtime's local calendar, so a UTC server and a
 * New York browser can disagree; a `timeZone` gives one answer everywhere, moving a
 * DST-skipped wall time forward by the gap and taking the earlier of a repeated one.
 * `""` for a string that isn't ISO, `null` or an unknown zone.
 *
 * @example addYearsToISODate("2024-02-29T12:00:00.000Z", 1, { timeZone: "UTC" }) // "2025-02-28T12:00:00.000Z"
 */
export function addYearsToISODate(
  isoString: string | null | undefined,
  years: number,
  options?: AddYearsToISODateOptions,
): string {
  const date = readIsoString(isoString);
  if (!date) return "";
  return toIsoStringOrEmpty(addCalendarMonths(date, years * 12, options?.timeZone));
}
