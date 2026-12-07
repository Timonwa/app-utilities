import { formatDateToRelativeShort } from "../date/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToRelativeShortOptions {
  fallback?: string;
}

/**
 * Compact relative time for tight UI ("5m ago", "in 3d", "now") from any timestamp shape;
 * English only, like `formatDateToRelativeShort`. The `fallback` (`"—"`) is returned for
 * anything that doesn't parse.
 *
 * @example formatFirestoreTimestampToRelativeShort({ seconds: Math.floor(Date.now() / 1000) - 300 }) // "5m ago"
 */
export function formatFirestoreTimestampToRelativeShort(
  value: unknown,
  options?: FormatFirestoreTimestampToRelativeShortOptions,
): string {
  return (
    formatParsedFirestoreTimestamp(value, formatDateToRelativeShort) ||
    (options?.fallback ?? DEFAULT_FIRESTORE_FALLBACK)
  );
}
