import type { SerializedFirestoreTimestamp } from "./is-serialized-firestore-timestamp.js";
import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

/** A live Timestamp instance or its serialized wire shape — every input the
 * exact converters accept. */
export type FirestoreTimestampInput =
  | SerializedFirestoreTimestamp
  | { seconds: number; nanoseconds: number; toDate: () => Date; toMillis: () => number };

/**
 * Converts a Timestamp (live or serialized) to a new Date — the typed counterpart of
 * `parseFirestoreTimestampToDate`, for values already known to be timestamps. Nanoseconds
 * are floored to the millisecond. Invalid Date for `null` or a value that isn't a valid
 * timestamp (`NaN` seconds, say); for `unknown` input, parse instead.
 *
 * @example convertFirestoreTimestampToDate({ seconds: 1705276800, nanoseconds: 0 }).toISOString() // "2024-01-15T00:00:00.000Z"
 */
export function convertFirestoreTimestampToDate(
  timestamp: FirestoreTimestampInput | null | undefined,
): Date {
  return parseFirestoreTimestampToDate(timestamp) ?? new Date(Number.NaN);
}
