import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

/**
 * Unix milliseconds from any timestamp shape `parseFirestoreTimestampToDate` reads, with
 * `0` for anything else — a deliberate "very old" sentinel, so a `(a, b) => a - b` sort
 * never sees `NaN`. It never calls the value's own methods, so a throwing `toMillis`
 * can't break a sort. For the parse-or-null contract, parse instead.
 *
 * @example getFirestoreTimestampSortMillis({ _seconds: 1705276800 }) // 1705276800000
 */
export function getFirestoreTimestampSortMillis(value: unknown): number {
  return parseFirestoreTimestampToDate(value)?.getTime() ?? 0;
}
