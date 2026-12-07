import { readMillis } from "./_shared.js";
import { formatDateToShortDate } from "./format-date-to-short-date.js";

export interface FormatMillisToShortDateOptions {
  locale?: string;
  timeZone?: string;
}

/**
 * A millis timestamp as a localized numeric date — "1/15/24" in en-US. `locale` defaults
 * to the runtime's, and the day is the runtime's local one unless you pass `timeZone`.
 * `""` for `null`, `NaN`, millis beyond a Date's range, an invalid locale or an unknown
 * zone.
 *
 * @example formatMillisToShortDate(1705320000000, { locale: "en-US", timeZone: "UTC" }) // "1/15/24"
 */
export function formatMillisToShortDate(
  millis: number | null | undefined,
  options?: FormatMillisToShortDateOptions,
): string {
  return formatDateToShortDate(readMillis(millis), options);
}
