import { formatDateToIsoDate, formatIsoToOrdinalDate } from "../date/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToOrdinalDateOptions {
  fallback?: string;
  timeZone?: string;
}

/**
 * An English ordinal date ("22nd Jun, 2023") from any timestamp shape, on `timeZone`'s
 * calendar or else the runtime's; English only by design. The `fallback` (`"—"`) is
 * returned for anything that doesn't parse or an unknown zone.
 *
 * @example formatFirestoreTimestampToOrdinalDate({ _seconds: 1705276800 }, { timeZone: "UTC" }) // "15th Jan, 2024"
 */
export function formatFirestoreTimestampToOrdinalDate(
  value: unknown,
  options?: FormatFirestoreTimestampToOrdinalDateOptions,
): string {
  // Through the zone's calendar date, which the ordinal formatter reads as that day anywhere.
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatIsoToOrdinalDate(formatDateToIsoDate(date, { timeZone: options?.timeZone })),
    ) ||
    (options?.fallback ?? DEFAULT_FIRESTORE_FALLBACK)
  );
}
