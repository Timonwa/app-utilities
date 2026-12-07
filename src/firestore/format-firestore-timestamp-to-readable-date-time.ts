import { formatDateToReadableDateTime } from "../date/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToReadableDateTimeOptions {
  locale?: string;
  fallback?: string;
  timeZone?: string;
}

/**
 * A localized long date with the time ("January 15, 2024 at 3:30 PM" in en-US) from any
 * timestamp shape, on `timeZone`'s clock or else the runtime's — pass the zone on a
 * server. `locale` defaults to the runtime's. The `fallback` (`"—"`) is returned for
 * anything that doesn't parse, an invalid locale or an unknown zone.
 *
 * @example formatFirestoreTimestampToReadableDateTime({ _seconds: 1705276800 }, { locale: "en-US", timeZone: "UTC" }) // "January 15, 2024 at 12:00 AM"
 */
export function formatFirestoreTimestampToReadableDateTime(
  value: unknown,
  options?: FormatFirestoreTimestampToReadableDateTimeOptions,
): string {
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatDateToReadableDateTime(date, {
        locale: options?.locale,
        timeZone: options?.timeZone,
      }),
    ) ||
    (options?.fallback ?? DEFAULT_FIRESTORE_FALLBACK)
  );
}
