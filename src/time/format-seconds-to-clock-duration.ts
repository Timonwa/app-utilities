import { padTimeSegment, readWholeDuration } from "./_shared.js";

/**
 * Formats a duration in seconds as HH:MM:SS, or MM:SS when `includeHours` is `false` and there
 * are no hours. Fractional seconds are floored; a negative duration is its absolute value with a
 * leading `-` (`-61` → `"-00:01:01"`). `""` for `null`, `NaN` and ±Infinity.
 *
 * @example formatSecondsToClockDuration(3661) // "01:01:01"
 */
export function formatSecondsToClockDuration(
  totalSeconds: number | null | undefined,
  includeHours: boolean = true,
): string {
  const duration = readWholeDuration(totalSeconds, 1);
  if (!duration) return "";
  const { sign, whole } = duration;
  const hours = Math.floor(whole / 3600);
  const minutes = Math.floor((whole % 3600) / 60);
  const segments =
    includeHours || hours > 0 ? [hours, minutes, whole % 60] : [minutes, whole % 60];
  return `${sign}${segments.map(padTimeSegment).join(":")}`;
}
