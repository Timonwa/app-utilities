import { formatDateToRelative } from "../date/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToRelativeOptions {
  locale?: string;
  fallback?: string;
}

/**
 * Localized relative time ("2 hours ago", "in 3 days") from any timestamp shape, through
 * `formatDateToRelative`. `locale` defaults to the runtime's. The `fallback` (`"—"`) is
 * returned for anything that doesn't parse or an invalid locale.
 *
 * @example formatFirestoreTimestampToRelative({ seconds: Math.floor(Date.now() / 1000) - 7200 }, { locale: "en" }) // "2 hours ago"
 */
export function formatFirestoreTimestampToRelative(
  value: unknown,
  options?: FormatFirestoreTimestampToRelativeOptions,
): string {
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatDateToRelative(date, options?.locale),
    ) ||
    (options?.fallback ?? DEFAULT_FIRESTORE_FALLBACK)
  );
}
