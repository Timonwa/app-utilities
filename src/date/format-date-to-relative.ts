import { RELATIVE_TIME_DIVISIONS, readValidDate } from "./_shared.js";

/**
 * Relative time via `Intl.RelativeTimeFormat` — "2 hours ago", "in 3 days",
 * "yesterday". Localized by the runtime, no library and no hand-kept English strings.
 * `""` for an invalid date, `null` or an invalid locale.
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
    let duration = (validDate.getTime() - Date.now()) / 1000;

    for (const division of RELATIVE_TIME_DIVISIONS) {
      if (Math.abs(duration) < division.amount) {
        return formatter.format(Math.round(duration), division.unit);
      }
      duration /= division.amount;
    }
    return formatter.format(Math.round(duration), "year");
  } catch {
    return "";
  }
}
