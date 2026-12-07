import type { FirestoreTimestampInput } from "./convert-firestore-timestamp-to-date.js";
import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

/**
 * Converts a Timestamp (live or serialized) to a full ISO 8601 string in UTC, to the
 * millisecond: finer nanoseconds are dropped. `""` for `null` or a value that isn't a valid
 * timestamp, matching `convertDateToIsoString`.
 *
 * @example convertFirestoreTimestampToIsoString({ seconds: 1705276800, nanoseconds: 0 }) // "2024-01-15T00:00:00.000Z"
 */
export function convertFirestoreTimestampToIsoString(
  timestamp: FirestoreTimestampInput | null | undefined,
): string {
  return parseFirestoreTimestampToDate(timestamp)?.toISOString() ?? "";
}
