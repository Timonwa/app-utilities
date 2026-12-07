import { isDateInFuture } from "../date/is-date-in-future.js";
import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

/**
 * Whether any timestamp shape is strictly in the future. `false` for anything that
 * doesn't parse — a predicate never guesses.
 *
 * @example isFirestoreTimestampInFuture({ seconds: 1893456000 }) // true
 */
export function isFirestoreTimestampInFuture(value: unknown): boolean {
  return isDateInFuture(parseFirestoreTimestampToDate(value));
}
