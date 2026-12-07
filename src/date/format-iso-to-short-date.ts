import { readIsoStringInTimeZone } from "./_shared.js";
import { formatDateToShortDate } from "./format-date-to-short-date.js";

export interface FormatIsoToShortDateOptions {
  /** A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. */
  locale?: string;
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.
   *  A string with no offset is read as wall time there. */
  timeZone?: string;
}

/**
 * An ISO string as a localized numeric date — "1/15/24" in en-US. `locale` defaults to
 * the runtime's. A bare YYYY-MM-DD is that calendar day; the day is the runtime's local
 * one, or `timeZone`'s when given, which also reads a string with no offset. `""` for a
 * string that isn't ISO, `null` or an unknown zone.
 *
 * @example formatIsoToShortDate("2024-01-15", { locale: "en-US" }) // "1/15/24"
 */
export function formatIsoToShortDate(
  isoString: string | null | undefined,
  options?: FormatIsoToShortDateOptions,
): string {
  return formatDateToShortDate(
    readIsoStringInTimeZone(isoString, options?.timeZone),
    options,
  );
}
