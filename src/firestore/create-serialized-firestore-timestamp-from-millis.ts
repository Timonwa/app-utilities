import { toSerializedTimestamp } from "./_shared.js";

/**
 * The `{ seconds, nanoseconds }` wire shape for a unix-milliseconds moment — for fixtures
 * and JSON payloads without the SDK. A real `Timestamp` instance can only come from an SDK
 * (client and admin have different classes), and Firestore writes accept a plain `Date`
 * anyway. `null` for `null`, `NaN` and ±Infinity.
 *
 * @example createSerializedFirestoreTimestampFromMillis(1705276800500) // { seconds: 1705276800, nanoseconds: 500000000 }
 */
export function createSerializedFirestoreTimestampFromMillis(
  millis: number | null | undefined,
): { seconds: number; nanoseconds: number } | null {
  if (typeof millis !== "number" || !Number.isFinite(millis)) return null;
  return toSerializedTimestamp(millis);
}
