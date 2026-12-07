import { readIsoStringInTimeZone } from "./_shared.js";
import { formatDateToReadableDateTime } from "./format-date-to-readable-date-time.js";

export interface FormatIsoToReadableDateTimeOptions {
  /** A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. */
  locale?: string;
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone.
   *  A string with no offset is read as wall time there. */
  timeZone?: string;
}

/**
 * An ISO string as a localized date and time — "January 15, 2024 at 10:30 AM" in en-US.
 * `locale` defaults to the runtime's. Shown in the runtime's local time zone, or in
 * `timeZone` when given; a string with no offset is wall time in that same zone. `""` for
 * a string that isn't ISO, `null` or an unknown zone.
 *
 * @example formatIsoToReadableDateTime("2024-01-15T10:30:00", { locale: "en-US" }) // "January 15, 2024 at 10:30 AM"
 */
export function formatIsoToReadableDateTime(
  isoString: string | null | undefined,
  options?: FormatIsoToReadableDateTimeOptions,
): string {
  return formatDateToReadableDateTime(
    readIsoStringInTimeZone(isoString, options?.timeZone),
    options,
  );
}
