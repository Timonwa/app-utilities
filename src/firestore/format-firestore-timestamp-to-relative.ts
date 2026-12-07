import { formatDateToRelative } from "../date/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToRelativeOptions {
  /** Defaults to the runtime's; an invalid one falls back to it. */
  locale?: string;
  /** Returned for input that doesn't parse. Defaults to "—". */
  fallback?: string;
}

/**
 * Localized relative time ("2 hours ago", "in 3 days") from any timestamp shape, through
 * `formatDateToRelative`. `locale` defaults to the runtime's, which an invalid one falls
 * back to; English where the runtime lacks Intl.RelativeTimeFormat (React Native's
 * Hermes), so install a polyfill there. The `fallback` (`"—"`) is returned for anything
 * that doesn't parse.
 *
 * @example formatFirestoreTimestampToRelative({ seconds: Math.floor(Date.now() / 1000) - 7200 }, { locale: "en" }) // "2 hours ago"
 */
export function formatFirestoreTimestampToRelative(
  value: unknown,
  options?: FormatFirestoreTimestampToRelativeOptions | null,
): string {
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatDateToRelative(date, { locale: options?.locale }),
    ) ||
    (options?.fallback ?? DEFAULT_FIRESTORE_FALLBACK)
  );
}
