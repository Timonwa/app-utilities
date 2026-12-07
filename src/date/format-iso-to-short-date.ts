import { readIsoStringInTimeZone } from "./_shared.js";
import { formatDateToShortDate } from "./format-date-to-short-date.js";

export interface FormatIsoToShortDateOptions {
  locale?: string;
  timeZone?: string;
}

/**
 * An ISO string as a localized numeric date — "1/15/24" in en-US. `locale` defaults to
 * the runtime's. A bare YYYY-MM-DD is that calendar day; the day is the runtime's local
 * one, or `timeZone`'s when given, which also reads a string with no offset. `""` for a
 * string that isn't ISO, `null`, an invalid locale or an unknown zone.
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
