import { padTimeSegment, readWholeDuration } from "./_shared.js";

/**
 * Formats a duration in milliseconds as HH:MM:SS, flooring partial seconds and letting hours
 * pass 99 rather than wrap. A negative duration is its absolute value with a leading `-`
 * (`-61000` → `"-00:01:01"`). `""` for `null`, `NaN` and ±Infinity.
 *
 * @example formatMillisToClockDuration(3661000) // "01:01:01"
 */
export function formatMillisToClockDuration(ms: number | null | undefined): string {
  const duration = readWholeDuration(ms, 1000);
  if (!duration) return "";
  const { sign, whole: totalSeconds } = duration;
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  return `${sign}${[hours, minutes, totalSeconds % 60].map(padTimeSegment).join(":")}`;
}
