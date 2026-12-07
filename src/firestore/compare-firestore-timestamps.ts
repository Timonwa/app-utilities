import { compareTimesInvalidLast } from "../date/_shared.js";
import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

/**
 * Comparator for sorting any timestamp shapes — -1, 0 or 1, so
 * `docs.sort((a, b) => compareFirestoreTimestamps(a.createdAt, b.createdAt))` ascends. A
 * value that doesn't parse sorts last, like `compareDates`, and two of them compare equal.
 *
 * @example compareFirestoreTimestamps({ seconds: 1705276800 }, { _seconds: 1705363200 }) // -1
 */
export function compareFirestoreTimestamps(a: unknown, b: unknown): number {
  return compareTimesInvalidLast(
    parseFirestoreTimestampToDate(a)?.getTime(),
    parseFirestoreTimestampToDate(b)?.getTime(),
  );
}
