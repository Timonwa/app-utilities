import { formatDateToShortDate } from "../date/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToShortDateOptions {
  /** Defaults to the runtime's; an invalid one falls back to it. */
  locale?: string;
  /** Returned for input that doesn't parse or an unknown zone. Defaults to "—". */
  fallback?: string;
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's. */
  timeZone?: string;
}

/**
 * A localized numeric date ("1/15/24" in en-US) from any timestamp shape, on `timeZone`'s
 * calendar or else the runtime's — pass the zone on a server. `locale` defaults to the
 * runtime's, as does an invalid one. The `fallback` (`"—"`) is returned for anything
 * that doesn't parse or an unknown zone.
 *
 * @example formatFirestoreTimestampToShortDate({ _seconds: 1705276800 }, { locale: "en-US", timeZone: "UTC" }) // "1/15/24"
 */
export function formatFirestoreTimestampToShortDate(
  value: unknown,
  options?: FormatFirestoreTimestampToShortDateOptions,
): string {
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatDateToShortDate(date, {
        locale: options?.locale,
        timeZone: options?.timeZone,
      }),
    ) ||
    (options?.fallback ?? DEFAULT_FIRESTORE_FALLBACK)
  );
}
