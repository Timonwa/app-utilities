import { readUnixSeconds } from "./_shared.js";
import { isDateToday } from "./is-date-today.js";

export interface IsUnixSecondsTodayOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * Checks whether a Unix seconds timestamp falls on today's calendar day in the runtime's
 * local time zone, or in `timeZone` when given. `false` for `NaN`, `null` or an unknown
 * zone.
 *
 * @example isUnixSecondsToday(Date.now() / 1000, { timeZone: "Africa/Lagos" }) // true
 */
export function isUnixSecondsToday(
  unixSeconds: number | null | undefined,
  options?: IsUnixSecondsTodayOptions,
): boolean {
  return isDateToday(readUnixSeconds(unixSeconds), options);
}
