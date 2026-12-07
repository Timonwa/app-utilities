import { readIsoStringInTimeZone } from "./_shared.js";
import { isDateToday } from "./is-date-today.js";

export interface IsIsoDateTodayOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.
   *  A string with no offset is read as wall time there. */
  timeZone?: string;
}

/**
 * Checks whether an ISO string falls on today's calendar day in the runtime's local time
 * zone, or in `timeZone` when given (a string with no offset is then read there too). A
 * bare YYYY-MM-DD is that calendar day. `false` for a string that isn't ISO, `null` or an
 * unknown zone.
 *
 * @example isIsoDateToday(getTodayIsoDate()) // true
 */
export function isIsoDateToday(
  isoString: string | null | undefined,
  options?: IsIsoDateTodayOptions,
): boolean {
  return isDateToday(readIsoStringInTimeZone(isoString, options?.timeZone), options);
}
