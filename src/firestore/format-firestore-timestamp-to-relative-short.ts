import { formatDateToRelativeShort } from "../date/index.js";
import { DEFAULT_FIRESTORE_FALLBACK, formatParsedFirestoreTimestamp } from "./_shared.js";

export interface FormatFirestoreTimestampToRelativeShortOptions {
  /** Defaults to "en"; an invalid one falls back to the runtime's. */
  locale?: string;
  /** Returned for input that doesn't parse. Defaults to "—". */
  fallback?: string;
}

/**
 * Compact relative time for tight UI ("5m ago", "in 3d", "now") from any timestamp shape,
 * through `formatDateToRelativeShort`. `locale` defaults to `"en"`; an invalid one falls
 * back to the runtime's, and the output is English where the runtime lacks
 * Intl.RelativeTimeFormat (React Native's Hermes), so install a polyfill there. The
 * `fallback` (`"—"`) is returned for anything that doesn't parse.
 *
 * @example formatFirestoreTimestampToRelativeShort({ seconds: Math.floor(Date.now() / 1000) - 300 }) // "5m ago"
 */
export function formatFirestoreTimestampToRelativeShort(
  value: unknown,
  options?: FormatFirestoreTimestampToRelativeShortOptions | null,
): string {
  return (
    formatParsedFirestoreTimestamp(value, (date) =>
      formatDateToRelativeShort(date, { locale: options?.locale }),
    ) ||
    (options?.fallback ?? DEFAULT_FIRESTORE_FALLBACK)
  );
}
