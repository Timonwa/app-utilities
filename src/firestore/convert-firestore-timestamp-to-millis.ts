import type { FirestoreTimestampInput } from "./convert-firestore-timestamp-to-date.js";
import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

/**
 * Converts a Timestamp (live or serialized) to unix milliseconds. Precision stops at the
 * millisecond: nanoseconds are floored, so `{ seconds: 0, nanoseconds: 1_999_999 }` is `1`.
 * `NaN` for `null` or a value that isn't a valid timestamp; for `unknown` input, parse first.
 *
 * @example convertFirestoreTimestampToMillis({ seconds: 1705276800, nanoseconds: 0 }) // 1705276800000
 */
export function convertFirestoreTimestampToMillis(
  timestamp: FirestoreTimestampInput | null | undefined,
): number {
  return parseFirestoreTimestampToDate(timestamp)?.getTime() ?? Number.NaN;
}
