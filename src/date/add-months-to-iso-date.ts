import {
  addCalendarMonths,
  readIsoStringInTimeZone,
  toIsoStringOrEmpty,
} from "./_shared.js";

export interface AddMonthsToIsoDateOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.
   *  A string with no offset is read as wall time there. */
  timeZone?: string;
}

/**
 * Adds calendar months to an ISO string, clamping to the target month's last day (Jan 31
 * + 1 month is Feb 29). Uses the runtime's local time zone, so a UTC server and a New
 * York browser can disagree; a `timeZone` gives one answer everywhere and reads a string
 * with no offset there, moving a DST-skipped wall time forward by the gap and taking the
 * earlier of a repeated one. `""` for a string that isn't ISO, `null` or an unknown zone.
 *
 * @example addMonthsToIsoDate("2024-01-31T17:00:00.000Z", 1, { timeZone: "America/New_York" }) // "2024-02-29T17:00:00.000Z"
 */
export function addMonthsToIsoDate(
  isoString: string | null | undefined,
  months: number,
  options?: AddMonthsToIsoDateOptions,
): string {
  const date = readIsoStringInTimeZone(isoString, options?.timeZone);
  if (!date) return "";
  return toIsoStringOrEmpty(addCalendarMonths(date, months, options?.timeZone));
}
