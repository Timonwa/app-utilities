import { formatDateToReadableDateTime } from "../date/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToReadableDateTimeOptions {
  /** Defaults to the runtime's; an invalid one falls back to it. */
  locale?: string;
  /** Returned for input that doesn't parse or an unknown zone. Defaults to "—". */
  fallback?: string;
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's. */
  timeZone?: string;
}

/**
 * A localized long date with the time ("January 15, 2024 at 3:30 PM" in en-US) from any
 * timestamp shape, on `timeZone`'s clock or else the runtime's — pass the zone on a
 * server. `locale` defaults to the runtime's, as does an invalid one. The `fallback`
 * (`"—"`) is returned for anything that doesn't parse or an unknown zone.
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
