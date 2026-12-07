import { formatDateWithIntl } from "./_shared.js";

/**
 * A localized numeric date — "1/15/24" in en-US, "15/01/24" in en-GB. Locale-aware on
 * purpose: a hardcoded MM/DD/YYYY shows US ordering to everyone. `""` for an invalid
 * date, `null` or an invalid locale.
 *
 * @example formatDateToShortDate(new Date(2024, 0, 15), "en-US") // "1/15/24"
 */
export function formatDateToShortDate(
  date: Date | null | undefined,
  locale?: string,
): string {
  return formatDateWithIntl(date ?? null, locale, {
    year: "2-digit",
    month: "numeric",
    day: "numeric",
  });
}
