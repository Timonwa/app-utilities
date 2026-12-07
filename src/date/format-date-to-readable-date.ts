import { formatDateWithIntl, mergeDateTimeFormatOptions } from "./_shared.js";

export interface FormatDateToReadableDateOptions extends Intl.DateTimeFormatOptions {
  /** A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. */
  locale?: string;
}

/**
 * A localized long date — "January 15, 2024" in en-US. `locale` defaults to the
 * runtime's, and the day is the runtime's local one unless `timeZone` is set. Other Intl
 * options adjust it; a `dateStyle` or `timeStyle` replaces the long-date defaults. `""`
 * for an invalid date, `null` or options Intl rejects.
 *
 * @example formatDateToReadableDate(new Date(2024, 0, 15), { locale: "en-US" }) // "January 15, 2024"
 */
export function formatDateToReadableDate(
  date: Date | null | undefined,
  options?: FormatDateToReadableDateOptions,
): string {
  const { locale, ...intlOptions } = options ?? {};
  return formatDateWithIntl(
    date ?? null,
    locale,
    mergeDateTimeFormatOptions(
      { year: "numeric", month: "long", day: "numeric" },
      intlOptions,
    ),
  );
}
