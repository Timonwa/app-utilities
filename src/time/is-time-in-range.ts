import { readTimeStringSeconds } from "./_shared.js";

/**
 * Checks whether an HH:MM (or HH:MM:SS) time is within an inclusive range. A start later than
 * the end is a range across midnight (`"23:00"` is in 22:00–06:00). `false` if any time is
 * invalid or `null`.
 *
 * @example isTimeInRange("14:00", "09:00", "17:00") // true
 */
export function isTimeInRange(
  time: string | null | undefined,
  startTime: string | null | undefined,
  endTime: string | null | undefined,
): boolean {
  const timeSeconds = readTimeStringSeconds(time);
  const startSeconds = readTimeStringSeconds(startTime);
  const endSeconds = readTimeStringSeconds(endTime);
  if (timeSeconds === null || startSeconds === null || endSeconds === null) return false;
  if (startSeconds <= endSeconds) {
    return timeSeconds >= startSeconds && timeSeconds <= endSeconds;
  }
  return timeSeconds >= startSeconds || timeSeconds <= endSeconds;
}
