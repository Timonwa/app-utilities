import { formatDateToReadableDate } from "../date/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToReadableDateOptions {
  /** Defaults to the runtime's; an invalid one falls back to it. */
  locale?: string;
  /** Returned for input that doesn't parse or an unknown zone. Defaults to "—". */
  fallback?: string;
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's. */
  timeZone?: string;
}

/**
 * A localized long date ("January 15, 2024" in en-US) from any timestamp shape, on
 * `timeZone`'s calendar or else the runtime's — pass the zone on a server. `locale`
 * defaults to the runtime's, as does an invalid one. The `fallback` (`"—"`) is returned
 * for anything that doesn't parse or an unknown zone.
 *
 * @example formatFirestoreTimestampToReadableDate({ _seconds: 1705276800 }, { locale: "en-US", timeZone: "UTC" }) // "January 15, 2024"
 */
export function formatFirestoreTimestampToReadableDate(
  value: unknown,
  options?: FormatFirestoreTimestampToReadableDateOptions,
): string {
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatDateToReadableDate(date, {
        locale: options?.locale,
        timeZone: options?.timeZone,
      }),
    ) ||
    (options?.fallback ?? DEFAULT_FIRESTORE_FALLBACK)
  );
}
