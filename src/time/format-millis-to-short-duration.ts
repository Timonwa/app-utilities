import { readWholeDuration } from "./_shared.js";

/**
 * Formats a duration in milliseconds as hours and minutes (`"2h 30m"`) with English unit
 * letters, not localized. Days roll into hours and partial minutes are floored, so under a
 * minute is `"0m"`. A negative duration is its absolute value with a leading `-`
 * (`"-2h 30m"`). `""` for `null`, `NaN` and ±Infinity.
 *
 * @example formatMillisToShortDuration(9000000) // "2h 30m"
 */
export function formatMillisToShortDuration(ms: number | null | undefined): string {
  const duration = readWholeDuration(ms, 60_000);
  if (!duration) return "";
  const { sign, whole: totalMinutes } = duration;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0 && minutes > 0) return `${sign}${hours}h ${minutes}m`;
  if (hours > 0) return `${sign}${hours}h`;
  if (minutes > 0) return `${sign}${minutes}m`;
  return "0m";
}
