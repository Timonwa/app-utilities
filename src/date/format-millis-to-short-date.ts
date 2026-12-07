import { readMillis } from "./_shared.js";
import { formatDateToShortDate } from "./format-date-to-short-date.js";

/**
 * Formats a millis timestamp as a locale-aware short date like "1/15/24". `""` for
 * `null`, `NaN`, millis beyond a Date's range or an invalid locale.
 *
 * @example formatMillisToShortDate(new Date(2024, 0, 15).getTime(), "en-US") // "1/15/24"
 */
export function formatMillisToShortDate(
  millis: number | null | undefined,
  locale?: string,
): string {
  return formatDateToShortDate(readMillis(millis), locale);
}
