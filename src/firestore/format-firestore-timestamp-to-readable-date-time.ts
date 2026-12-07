import { formatDateToReadableDateTime } from "../date/format-date-to-readable-date-time.js";
import { formatParsedFirestoreTimestamp } from "./_shared.js";

/**
 * A localized long date with the time ("January 15, 2024 at 3:30 PM") from any
 * timestamp shape, with a fallback for anything unparseable.
 *
 * @example formatFirestoreTimestampToReadableDateTime({ _seconds: 1705276800 }) // "January 15, 2024 at 12:00 AM"
 */
export function formatFirestoreTimestampToReadableDateTime(
  value: unknown,
  options?: { locale?: string; fallback?: string },
): string {
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatDateToReadableDateTime(date, options?.locale),
    ) ||
    (options?.fallback ?? "—")
  );
}
