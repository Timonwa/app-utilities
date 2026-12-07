import { formatDateToTime } from "../time/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToTimeOptions {
  fallback?: string;
  timeZone?: string;
}

/**
 * The HH:MM:SS time of any timestamp shape on `timeZone`'s 24-hour clock, or else the
 * runtime's — pass the zone on a server. The `fallback` (`"—"`) is returned for anything
 * that doesn't parse or an unknown zone.
 *
 * @example formatFirestoreTimestampToTime({ _seconds: 1705332645 }, { timeZone: "UTC" }) // "15:30:45"
 */
export function formatFirestoreTimestampToTime(
  value: unknown,
  options?: FormatFirestoreTimestampToTimeOptions,
): string {
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatDateToTime(date, { timeZone: options?.timeZone }),
    ) ||
    (options?.fallback ?? DEFAULT_FIRESTORE_FALLBACK)
  );
}
