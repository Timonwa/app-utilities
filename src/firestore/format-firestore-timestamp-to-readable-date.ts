import { formatDateToReadableDate } from "../date/format-date-to-readable-date.js";
import { formatParsedFirestoreTimestamp } from "./_shared.js";

/**
 * A localized long date ("January 15, 2024") from any timestamp shape, with a
 * fallback for anything unparseable — the display formatter wire data needs.
 *
 * @example formatFirestoreTimestampToReadableDate({ _seconds: 1705276800 }) // "January 15, 2024"
 */
export function formatFirestoreTimestampToReadableDate(
  value: unknown,
  options?: { locale?: string; fallback?: string },
): string {
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatDateToReadableDate(date, options?.locale),
    ) ||
    (options?.fallback ?? "—")
  );
}
