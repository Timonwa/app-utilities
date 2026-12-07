import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

/**
 * Whether a value is anything `parseFirestoreTimestampToDate` can turn into a Date — a
 * live Timestamp, a serialized shape, a Date, unix milliseconds or an ISO date-time with
 * a Z or offset.
 *
 * @example isValidFirestoreTimestampInput({ seconds: 1705276800 }) // true
 */
export function isValidFirestoreTimestampInput(value: unknown): boolean {
  return parseFirestoreTimestampToDate(value) !== null;
}
