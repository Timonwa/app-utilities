import { createSerializedFirestoreTimestampFromMillis } from "./create-serialized-firestore-timestamp-from-millis.js";

/**
 * The `{ seconds, nanoseconds }` wire shape for a Date — for fixtures and JSON payloads
 * without the SDK. `null` for `null`, an Invalid Date or anything that isn't a Date.
 *
 * @example createSerializedFirestoreTimestampFromDate(new Date(1705276800000)) // { seconds: 1705276800, nanoseconds: 0 }
 */
export function createSerializedFirestoreTimestampFromDate(
  date: Date | null | undefined,
): { seconds: number; nanoseconds: number } | null {
  return date instanceof Date
    ? createSerializedFirestoreTimestampFromMillis(date.getTime())
    : null;
}
