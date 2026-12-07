import { readIsoString } from "./_shared.js";
import { formatDateToRelative } from "./format-date-to-relative.js";

export interface FormatIsoToRelativeOptions {
  /** A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. */
  locale?: string;
}

/**
 * An ISO string as localized relative time — "2 hours ago", "in 3 days", "yesterday" —
 * through `formatDateToRelative`, so the two never drift apart. `locale` defaults to the
 * runtime's, which an invalid one falls back to; English where the runtime lacks
 * Intl.RelativeTimeFormat (React Native's Hermes), so install a polyfill there. A bare
 * YYYY-MM-DD counts from local midnight. `""` for a string that isn't ISO or `null`.
 *
 * @example formatIsoToRelative(new Date(Date.now() - 7_200_000).toISOString(), { locale: "en" }) // "2 hours ago"
 */
export function formatIsoToRelative(
  isoString: string | null | undefined,
  options?: FormatIsoToRelativeOptions | null,
): string {
  return formatDateToRelative(readIsoString(isoString), options);
}
