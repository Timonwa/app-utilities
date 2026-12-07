import { formatDateWithIntl } from "./_shared.js";

export interface FormatDateToShortDateOptions {
  /** A BCP 47 tag such as "fr". Defaults to the runtime's, as does an invalid one. */
  locale?: string;
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * A localized numeric date — "1/15/24" in en-US, "15/01/24" in en-GB. Locale-aware on
 * purpose: a hardcoded MM/DD/YYYY shows US ordering to everyone. `locale` defaults to the
 * runtime's, and the day is the runtime's local one unless you pass `timeZone`. `""` for
 * an invalid date, `null` or an unknown zone.
 *
 * @example formatDateToShortDate(new Date(2024, 0, 15), { locale: "en-US" }) // "1/15/24"
 */
export function formatDateToShortDate(
  date: Date | null | undefined,
  options?: FormatDateToShortDateOptions,
): string {
  return formatDateWithIntl(date ?? null, options?.locale, {
    year: "2-digit",
    month: "numeric",
    day: "numeric",
    timeZone: options?.timeZone ?? undefined,
  });
}
