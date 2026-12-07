import { readIsoString } from "./_shared.js";
import { isDateToday } from "./is-date-today.js";

/**
 * Checks whether an ISO string falls on today's local date; a bare YYYY-MM-DD is that
 * calendar day, so today's date string is today in every time zone. `false` for a string
 * that isn't ISO or `null`.
 *
 * @example isISODateToday(getTodayISODate()) // true
 */
export function isISODateToday(isoString: string | null | undefined): boolean {
  return isDateToday(readIsoString(isoString));
}
