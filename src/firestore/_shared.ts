import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

export const DEFAULT_FIRESTORE_FALLBACK = "—";

/** Parses any timestamp shape and formats it, or `""` when it doesn't parse or the formatter
 *  throws (a bad locale or zone), so each caller can swap in its fallback with `||`. */
export function formatParsedFirestoreTimestamp(
  value: unknown,
  format: (date: Date) => string,
): string {
  const date = parseFirestoreTimestampToDate(value);
  if (!date) return "";
  try {
    return format(date);
  } catch {
    return "";
  }
}

/** The `{ seconds, nanoseconds }` wire shape for finite millis. */
export function toSerializedTimestamp(millis: number): {
  seconds: number;
  nanoseconds: number;
} {
  const seconds = Math.floor(millis / 1000);
  const nanoseconds = Math.round((millis - seconds * 1000) * 1_000_000);
  // Rounding a fraction just under the next second gives 1e9, which no Timestamp accepts.
  if (nanoseconds === 1_000_000_000) return { seconds: seconds + 1, nanoseconds: 0 };
  return { seconds, nanoseconds };
}
