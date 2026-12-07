import { formatDateToIsoDate } from "../date/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToIsoDateOptions {
  /** Returned for input that doesn't parse or an unknown zone. Defaults to "—". */
  fallback?: string;
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's. */
  timeZone?: string;
}

/**
 * The calendar date of any timestamp shape as YYYY-MM-DD, in `timeZone` or else the
 * runtime's zone — never the UTC date by accident, so pass the zone on a server. The
 * `fallback` (`"—"`) is returned for anything that doesn't parse or an unknown zone.
 *
 * @example formatFirestoreTimestampToIsoDate({ _seconds: 1705276800 }, { timeZone: "America/New_York" }) // "2024-01-14"
 */
export function formatFirestoreTimestampToIsoDate(
  value: unknown,
  options?: FormatFirestoreTimestampToIsoDateOptions,
): string {
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatDateToIsoDate(date, { timeZone: options?.timeZone }),
    ) ||
    (options?.fallback ?? DEFAULT_FIRESTORE_FALLBACK)
  );
}
