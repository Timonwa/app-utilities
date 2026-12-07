import { readIsoStringInTimeZone } from "./_shared.js";
import { formatDateToReadableDate } from "./format-date-to-readable-date.js";

export interface FormatIsoToReadableDateOptions extends Intl.DateTimeFormatOptions {
  /** A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. */
  locale?: string;
}

/**
 * An ISO string as a localized long date — "January 15, 2024" in en-US. `locale`
 * defaults to the runtime's. A bare YYYY-MM-DD is that calendar day, in the runtime's
 * zone or in `timeZone`, which also reads a string with no offset. Other Intl options
 * adjust it; a `dateStyle` or `timeStyle` replaces the defaults. `""` for a string that
 * isn't ISO, `null` or options Intl rejects.
 *
 * @example formatIsoToReadableDate("2024-01-15", { locale: "en-US" }) // "January 15, 2024"
 */
export function formatIsoToReadableDate(
  isoString: string | null | undefined,
  options?: FormatIsoToReadableDateOptions,
): string {
  return formatDateToReadableDate(
    readIsoStringInTimeZone(isoString, options?.timeZone),
    options,
  );
}
