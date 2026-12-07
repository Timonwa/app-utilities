import { readIsoInstantString } from "../date/_shared.js";

// The largest distance from the epoch a Date can hold, in either direction.
const MAX_DATE_MILLIS = 8.64e15;
const NANOSECONDS_PER_SECOND = 1_000_000_000;

/**
 * Parses any Firestore timestamp representation into a new Date: a Timestamp or
 * `{ seconds, nanoseconds }`, the `{ _seconds, _nanoseconds }` REST shape, a valid Date
 * (copied), unix milliseconds, or an ISO date-time with a Z or offset. `null` for anything
 * else — a bare date or offset-free string, non-finite seconds, nanoseconds outside
 * `[0, 1e9)`, a moment outside the Date range — so it never guesses.
 *
 * @example parseFirestoreTimestampToDate({ _seconds: 1705276800, _nanoseconds: 0 })?.toISOString() // "2024-01-15T00:00:00.000Z"
 */
export function parseFirestoreTimestampToDate(value: unknown): Date | null {
  if (value == null) return null;
  if (value instanceof Date) return createDateInRange(value.getTime());
  if (typeof value === "number") return createDateInRange(value);
  if (typeof value === "string") return readIsoInstantString(value);
  if (typeof value !== "object") return null;

  const seconds =
    readNumberProperty(value, "seconds") ?? readNumberProperty(value, "_seconds");
  if (seconds === undefined || !Number.isFinite(seconds)) return null;

  const nanoseconds =
    readNumberProperty(value, "nanoseconds") ??
    readNumberProperty(value, "_nanoseconds") ??
    0;
  if (!(nanoseconds >= 0 && nanoseconds < NANOSECONDS_PER_SECOND)) return null;

  return createDateInRange(seconds * 1000 + Math.floor(nanoseconds / 1_000_000));
}

function readNumberProperty(value: object, key: string): number | undefined {
  const property: unknown = Reflect.get(value, key);
  return typeof property === "number" ? property : undefined;
}

function createDateInRange(millis: number): Date | null {
  return Number.isFinite(millis) && Math.abs(millis) <= MAX_DATE_MILLIS
    ? new Date(millis)
    : null;
}
