/** The JSON wire shape a Firestore Timestamp serializes to — REST responses and
 * admin-SDK reads produce it with or without the underscore prefix. */
export type SerializedFirestoreTimestamp =
  | { seconds: number; nanoseconds?: number }
  | { _seconds: number; _nanoseconds?: number };

/**
 * Whether a value is the serialized wire shape of a Firestore Timestamp: finite `seconds`
 * (or `_seconds`), nanoseconds absent or a number from 0 to under 1e9, and no `toDate`
 * method — a live Timestamp is `isFirestoreTimestamp`'s.
 *
 * @example isSerializedFirestoreTimestamp({ _seconds: 1705276800, _nanoseconds: 0 }) // true
 */
export function isSerializedFirestoreTimestamp(
  value: unknown,
): value is SerializedFirestoreTimestamp {
  if (value === null || typeof value !== "object") return false;
  if (typeof Reflect.get(value, "toDate") === "function") return false;
  return (
    hasWireFields(value, "seconds", "nanoseconds") ||
    hasWireFields(value, "_seconds", "_nanoseconds")
  );
}

function hasWireFields(
  value: object,
  secondsKey: string,
  nanosecondsKey: string,
): boolean {
  const seconds: unknown = Reflect.get(value, secondsKey);
  const nanoseconds: unknown = Reflect.get(value, nanosecondsKey);
  return (
    typeof seconds === "number" &&
    Number.isFinite(seconds) &&
    (nanoseconds === undefined ||
      (typeof nanoseconds === "number" && nanoseconds >= 0 && nanoseconds < 1e9))
  );
}
