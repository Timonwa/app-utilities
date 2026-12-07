import { formatDateWithIntl, mergeDateTimeFormatOptions, readMillis } from "./_shared.js";

/**
 * Formats a millis timestamp as a localized long date — "January 15, 2024". Pass Intl
 * options to adjust; a `dateStyle` or `timeStyle` replaces the defaults. `""` for `null`,
 * `NaN`, millis beyond a Date's range, an invalid locale or options Intl rejects.
 *
 * @example formatMillisToReadableDate(new Date(2024, 0, 15).getTime()) // "January 15, 2024"
 */
export function formatMillisToReadableDate(
  millis: number | null | undefined,
  locale: string = "en-US",
  options?: Intl.DateTimeFormatOptions,
): string {
  return formatDateWithIntl(
    readMillis(millis),
    locale,
    mergeDateTimeFormatOptions(
      { year: "numeric", month: "long", day: "numeric" },
      options,
    ),
  );
}
