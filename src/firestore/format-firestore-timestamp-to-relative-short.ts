import { formatDateToRelativeShort } from "../date/format-date-to-relative-short.js";
import { formatParsedFirestoreTimestamp } from "./_shared.js";

/**
 * Compact relative time for tight UI ("5m ago", "in 3d") from any timestamp
 * shape, with a fallback for anything unparseable.
 *
 * @example formatFirestoreTimestampToRelativeShort(doc.createdAt) // "5m ago"
 */
export function formatFirestoreTimestampToRelativeShort(
  value: unknown,
  fallback = "—",
): string {
  return formatParsedFirestoreTimestamp(value, formatDateToRelativeShort) || fallback;
}
