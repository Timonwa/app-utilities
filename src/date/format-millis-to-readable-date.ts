import { readMillis } from "./_shared.js";
import { formatDateToReadableDate } from "./format-date-to-readable-date.js";

export interface FormatMillisToReadableDateOptions extends Intl.DateTimeFormatOptions {
  /** A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. */
  locale?: string;
}

/**
 * A millis timestamp as a localized long date — "January 15, 2024" in en-US. `locale`
 * defaults to the runtime's, and the day is the runtime's local one unless `timeZone` is
 * set. Other Intl options adjust it; a `dateStyle` or `timeStyle` replaces the defaults.
 * `""` for `null`, `NaN`, out-of-range millis or options Intl rejects.
 *
 * @example formatMillisToReadableDate(1705320000000, { locale: "en-US", timeZone: "UTC" }) // "January 15, 2024"
 */
export function formatMillisToReadableDate(
  millis: number | null | undefined,
  options?: FormatMillisToReadableDateOptions,
): string {
  return formatDateToReadableDate(readMillis(millis), options);
}
