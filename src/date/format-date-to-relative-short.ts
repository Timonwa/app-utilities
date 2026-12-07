import { getRelativeTimeAmount, readValidDate } from "./_shared.js";

const SHORT_UNIT: Record<string, string> = {
  second: "s",
  minute: "m",
  hour: "h",
  day: "d",
  week: "w",
  month: "mo",
  year: "y",
};

/**
 * Compact relative time for tight UI — "5m ago", "2h ago", "in 3d", or "now" within half a
 * second. English only: the unit letters and "ago"/"in" aren't localized, so use
 * `formatDateToRelative` for other languages. Rounds to the nearest unit and carries a full
 * one up, so 59.6 seconds is "1m ago". `""` for an invalid date or `null`.
 *
 * @example formatDateToRelativeShort(new Date(Date.now() - 300_000)) // "5m ago"
 */
export function formatDateToRelativeShort(date: Date | null | undefined): string {
  const validDate = readValidDate(date);
  if (!validDate) return "";
  const { value, unit } = getRelativeTimeAmount(
    (validDate.getTime() - Date.now()) / 1000,
  );
  if (value === 0) return "now";
  const amount = `${Math.abs(value)}${SHORT_UNIT[unit] ?? unit}`;
  return value < 0 ? `${amount} ago` : `in ${amount}`;
}
