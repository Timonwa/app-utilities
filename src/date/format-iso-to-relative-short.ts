import { readIsoString } from "./_shared.js";
import { formatDateToRelativeShort } from "./format-date-to-relative-short.js";

export interface FormatIsoToRelativeShortOptions {
  /** A BCP 47 tag such as "fr". Defaults to "en"; an invalid one gives the runtime's. */
  locale?: string;
}

/**
 * An ISO string as compact relative time — "5m ago", "in 3d", or "now" within half a
 * second — through `formatDateToRelativeShort`. `locale` defaults to `"en"`; an invalid
 * one falls back to the runtime's, and the output is English where the runtime lacks
 * Intl.RelativeTimeFormat (React Native's Hermes), so install a polyfill there. A bare
 * YYYY-MM-DD counts from local midnight. `""` for a string that isn't ISO or `null`.
 *
 * @example formatIsoToRelativeShort(new Date(Date.now() - 300_000).toISOString()) // "5m ago"
 */
export function formatIsoToRelativeShort(
  isoString: string | null | undefined,
  options?: FormatIsoToRelativeShortOptions | null,
): string {
  return formatDateToRelativeShort(readIsoString(isoString), options);
}
