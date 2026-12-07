import { isDateInPast } from "../date/is-date-in-past.js";
import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

/**
 * Whether any timestamp shape is strictly in the past. `false` for anything that doesn't
 * parse — a predicate never guesses.
 *
 * @example isFirestoreTimestampInPast({ seconds: 1705276800 }) // true
 */
export function isFirestoreTimestampInPast(value: unknown): boolean {
  return isDateInPast(parseFirestoreTimestampToDate(value));
}
