import { formatDateWithIntl, readIsoString } from "./_shared.js";

/**
 * An ISO string as a localized date and time in the runtime's zone — "January 15, 2024
 * at 10:30 AM" in en-US. A string with no offset is read as local time. `""` for a string
 * that isn't ISO, `null` or an invalid locale.
 *
 * @example formatISOToReadableDateTime("2024-01-15T10:30:00") // "January 15, 2024 at 10:30 AM"
 */
export function formatISOToReadableDateTime(
  isoString: string | null | undefined,
  locale: string = "en-US",
): string {
  return formatDateWithIntl(readIsoString(isoString), locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
