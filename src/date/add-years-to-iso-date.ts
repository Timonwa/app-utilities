import {
  addCalendarMonths,
  readIsoStringInTimeZone,
  toIsoStringOrEmpty,
} from "./_shared.js";

export interface AddYearsToIsoDateOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.
   *  A string with no offset is read as wall time there. */
  timeZone?: string;
}

/**
 * Adds calendar years to an ISO string, clamping Feb 29 to Feb 28 in a non-leap target
 * year. Uses the runtime's local time zone, so a UTC server and a New York browser can
 * disagree; a `timeZone` gives one answer everywhere and reads a string with no offset
 * there, moving a DST-skipped wall time forward by the gap and taking the earlier of a
 * repeated one. `""` for a string that isn't ISO, `null` or an unknown zone.
 *
 * @example addYearsToIsoDate("2024-02-29T12:00:00.000Z", 1, { timeZone: "UTC" }) // "2025-02-28T12:00:00.000Z"
 */
export function addYearsToIsoDate(
  isoString: string | null | undefined,
  years: number,
  options?: AddYearsToIsoDateOptions,
): string {
  const date = readIsoStringInTimeZone(isoString, options?.timeZone);
  if (!date) return "";
  return toIsoStringOrEmpty(addCalendarMonths(date, years * 12, options?.timeZone));
}
