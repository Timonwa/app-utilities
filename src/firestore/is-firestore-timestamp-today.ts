import { isDateToday } from "../date/is-date-today.js";
import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

export interface IsFirestoreTimestampTodayOptions {
  /**
   * An IANA zone whose calendar day counts as today. Defaults to the runtime's; an
   * unknown one gives `false`.
   */
  timeZone?: string;
}

/**
 * Whether any timestamp shape falls on today's calendar day in the runtime's local time
 * zone, or in `timeZone` when given — pass the zone on a server. `false` for anything
 * that doesn't parse or an unknown zone.
 *
 * @example isFirestoreTimestampToday({ seconds: Math.floor(Date.now() / 1000) }) // true
 */
export function isFirestoreTimestampToday(
  value: unknown,
  options?: IsFirestoreTimestampTodayOptions,
): boolean {
  return isDateToday(parseFirestoreTimestampToDate(value), options);
}
