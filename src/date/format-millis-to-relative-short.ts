import { readMillis } from "./_shared.js";
import { formatDateToRelativeShort } from "./format-date-to-relative-short.js";

export interface FormatMillisToRelativeShortOptions {
  /** A BCP 47 tag such as "fr". Defaults to "en"; an invalid one gives the runtime's. */
  locale?: string;
}

/**
 * A millis timestamp as compact relative time — "5m ago", "in 3d", or "now" within half a
 * second — through `formatDateToRelativeShort`. `locale` defaults to `"en"`; an invalid
 * one falls back to the runtime's, and the output is English where the runtime lacks
 * Intl.RelativeTimeFormat (React Native's Hermes), so install a polyfill there. `""` for
 * `null`, `NaN` or millis beyond a Date's range.
 *
 * @example formatMillisToRelativeShort(Date.now() - 300_000) // "5m ago"
 */
export function formatMillisToRelativeShort(
  millis: number | null | undefined,
  options?: FormatMillisToRelativeShortOptions | null,
): string {
  return formatDateToRelativeShort(readMillis(millis), options);
}
