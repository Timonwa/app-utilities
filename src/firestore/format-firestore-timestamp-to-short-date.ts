import { formatDateToShortDate } from "../date/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToShortDateOptions {
  locale?: string;
  fallback?: string;
  timeZone?: string;
}

/**
 * A localized numeric date ("1/15/24" in en-US) from any timestamp shape, on `timeZone`'s
 * calendar or else the runtime's — pass the zone on a server. `locale` defaults to the
 * runtime's. The `fallback` (`"—"`) is returned for anything that doesn't parse, an
 * invalid locale or an unknown zone.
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
