import { formatDateToRelative } from "../date/format-date-to-relative.js";
import { formatParsedFirestoreTimestamp } from "./_shared.js";

/**
 * Relative time ("2 hours ago", "in 3 days") from any timestamp shape, with a
 * fallback for anything unparseable.
 *
 * @example formatFirestoreTimestampToRelative(doc.createdAt) // "2 hours ago"
 */
export function formatFirestoreTimestampToRelative(
  value: unknown,
  options?: { locale?: string; fallback?: string },
): string {
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatDateToRelative(date, options?.locale),
    ) ||
    (options?.fallback ?? "—")
  );
}
