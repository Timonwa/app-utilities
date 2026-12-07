import { readMillis } from "./_shared.js";
import { formatDateToRelative } from "./format-date-to-relative.js";

export interface FormatMillisToRelativeOptions {
  /** A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. */
  locale?: string;
}

/**
 * A millis timestamp as localized relative time — "2 hours ago", "in 3 days". `locale`
 * defaults to the runtime's, which an invalid one falls back to. English where the
 * runtime lacks Intl.RelativeTimeFormat (React Native's Hermes); install a polyfill
 * there. `""` for `null`, `NaN` or millis beyond a Date's range.
 *
 * @example formatMillisToRelative(Date.now() - 7_200_000, { locale: "en" }) // "2 hours ago"
 */
export function formatMillisToRelative(
  millis: number | null | undefined,
  options?: FormatMillisToRelativeOptions | null,
): string {
  return formatDateToRelative(readMillis(millis), options);
}
