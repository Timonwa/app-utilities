import { formatDateToIsoDate, formatIsoToOrdinalDate } from "../date/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToOrdinalDateOptions {
  /**
   * Unset or English gives "22nd Jun, 2023"; another gets Intl's day, short month and
   * year. An invalid one falls back to the runtime's.
   */
  locale?: string;
  /** Returned for input that doesn't parse or an unknown zone. Defaults to "—". */
  fallback?: string;
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's. */
  timeZone?: string;
}

/**
 * An ordinal date ("22nd Jun, 2023") from any timestamp shape, on `timeZone`'s calendar or
 * else the runtime's, through `formatIsoToOrdinalDate`: no `locale` or an English one keeps
 * the suffixes, any other gets Intl's day, short month and year ("22. Juni 2023" in de),
 * and an invalid one the runtime's. The `fallback` (`"—"`) is returned for anything that
 * doesn't parse or an unknown zone.
 *
 * @example formatFirestoreTimestampToOrdinalDate({ _seconds: 1705276800 }, { timeZone: "UTC" }) // "15th Jan, 2024"
 */
export function formatFirestoreTimestampToOrdinalDate(
  value: unknown,
  options?: FormatFirestoreTimestampToOrdinalDateOptions | null,
): string {
  // Through the zone's calendar date, which the ordinal formatter reads as that day anywhere.
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatIsoToOrdinalDate(formatDateToIsoDate(date, { timeZone: options?.timeZone }), {
        locale: options?.locale,
      }),
    ) ||
    (options?.fallback ?? DEFAULT_FIRESTORE_FALLBACK)
  );
}
