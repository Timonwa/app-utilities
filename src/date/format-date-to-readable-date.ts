import { formatDateWithIntl, mergeDateTimeFormatOptions } from "./_shared.js";

/**
 * A localized long date — "January 15, 2024". Pass Intl options to adjust; a `dateStyle`
 * or `timeStyle` replaces the long-date defaults. `""` for an invalid date, `null`, an
 * invalid locale or options Intl rejects.
 *
 * @example formatDateToReadableDate(new Date(2024, 0, 15), "en-US") // "January 15, 2024"
 */
export function formatDateToReadableDate(
  date: Date | null | undefined,
  locale?: string,
  options?: Intl.DateTimeFormatOptions,
): string {
  return formatDateWithIntl(
    date ?? null,
    locale,
    mergeDateTimeFormatOptions(
      { year: "numeric", month: "long", day: "numeric" },
      options,
    ),
  );
}
