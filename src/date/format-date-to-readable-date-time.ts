import { formatDateWithIntl } from "./_shared.js";

/**
 * A localized long date with the time — "January 15, 2024 at 3:30 PM" in en-US. `""` for
 * an invalid date, `null` or an invalid locale.
 *
 * @example formatDateToReadableDateTime(new Date(2024, 0, 15, 15, 30), "en-US") // "January 15, 2024 at 3:30 PM"
 */
export function formatDateToReadableDateTime(
  date: Date | null | undefined,
  locale?: string,
): string {
  return formatDateWithIntl(date ?? null, locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
