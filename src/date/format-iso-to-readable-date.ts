import {
  formatDateWithIntl,
  mergeDateTimeFormatOptions,
  readIsoString,
} from "./_shared.js";

/**
 * An ISO string as a localized long date — "January 15, 2024". A bare YYYY-MM-DD is that
 * calendar day in every time zone. Pass Intl options to adjust; a `dateStyle` or
 * `timeStyle` replaces the defaults. `""` for a string that isn't ISO, `null`, an invalid
 * locale or options Intl rejects.
 *
 * @example formatISOToReadableDate("2024-01-15") // "January 15, 2024"
 */
export function formatISOToReadableDate(
  isoString: string | null | undefined,
  locale: string = "en-US",
  options?: Intl.DateTimeFormatOptions,
): string {
  return formatDateWithIntl(
    readIsoString(isoString),
    locale,
    mergeDateTimeFormatOptions(
      { year: "numeric", month: "long", day: "numeric" },
      options,
    ),
  );
}
