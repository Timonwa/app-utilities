import { getRelativeTimeAmount, readValidDate } from "./_shared.js";

/**
 * Localized relative time through `Intl.RelativeTimeFormat` — "2 hours ago", "in 3 days",
 * "yesterday", "now". `locale` defaults to the runtime's. Rounds to the nearest unit and
 * carries a full one up, so 59.6 seconds is "1 minute ago". `""` for an invalid date,
 * `null` or an invalid locale.
 *
 * @example formatDateToRelative(new Date(Date.now() - 3_600_000), "en") // "1 hour ago"
 */
export function formatDateToRelative(
  date: Date | null | undefined,
  locale?: string,
): string {
  const validDate = readValidDate(date);
  if (!validDate) return "";
  try {
    const formatter = new Intl.RelativeTimeFormat(locale ?? undefined, {
      numeric: "auto",
    });
    const { value, unit } = getRelativeTimeAmount(
      (validDate.getTime() - Date.now()) / 1000,
    );
    return formatter.format(value, unit);
  } catch {
    return "";
  }
}
