import { getTimeFromDate } from "../time/get-time-from-date.js";
import { formatParsedFirestoreTimestamp } from "./_shared.js";

/**
 * The HH:MM:SS portion of any timestamp shape, in local time, with a fallback
 * for anything unparseable.
 *
 * @example getTimeFromFirestoreTimestamp(event.startsAt) // "15:30:45"
 */
export function getTimeFromFirestoreTimestamp(value: unknown, fallback = "—"): string {
  return formatParsedFirestoreTimestamp(value, getTimeFromDate) || fallback;
}
