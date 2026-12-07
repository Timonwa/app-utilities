import { parseFirestoreTimestampToDate } from "./parse-firestore-timestamp-to-date.js";

/** Parses any timestamp shape and formats it, or `""` when it doesn't parse or the formatter
 *  throws (a bad locale), so each caller can swap in its fallback with `||`. */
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
