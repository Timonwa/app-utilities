/**
 * Whether a value is a live Firestore Timestamp: numeric `seconds` and `nanoseconds` plus
 * `toDate` and `toMillis` methods. Duck-typed so Firebase isn't a dependency, and the admin
 * and client SDKs' Timestamps are different classes anyway. A serialized `{ _seconds }`
 * shape is wire data and fails; parse it with `parseFirestoreTimestampToDate`.
 *
 * @example isFirestoreTimestamp({ seconds: 0, nanoseconds: 0, toDate: () => new Date(0), toMillis: () => 0 }) // true
 */
export function isFirestoreTimestamp(value: unknown): value is {
  seconds: number;
  nanoseconds: number;
  toDate: () => Date;
  toMillis: () => number;
} {
  if (value === null || typeof value !== "object") return false;
  return (
    typeof Reflect.get(value, "seconds") === "number" &&
    typeof Reflect.get(value, "nanoseconds") === "number" &&
    typeof Reflect.get(value, "toDate") === "function" &&
    typeof Reflect.get(value, "toMillis") === "function"
  );
}
