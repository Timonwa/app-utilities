import { readTimeStringSeconds } from "./_shared.js";

export interface IsTimeInRangeOptions {
  /** HH:MM or HH:MM:SS, inclusive. Later than `end`, the range crosses midnight. */
  start: string | null | undefined;
  /** HH:MM or HH:MM:SS, inclusive. An invalid or `null` bound makes the check `false`. */
  end: string | null | undefined;
}

/**
 * Checks whether an HH:MM (or HH:MM:SS) time is within an inclusive range. A `start` later
 * than `end` is a range across midnight (`"23:00"` is in 22:00–06:00). `false` if any
 * time is invalid or `null`.
 *
 * @example isTimeInRange("14:00", { start: "09:00", end: "17:00" }) // true
 */
export function isTimeInRange(
  time: string | null | undefined,
  range: IsTimeInRangeOptions,
): boolean {
  const timeSeconds = readTimeStringSeconds(time);
  const startSeconds = readTimeStringSeconds(range?.start);
  const endSeconds = readTimeStringSeconds(range?.end);
  if (timeSeconds === null || startSeconds === null || endSeconds === null) return false;
  if (startSeconds <= endSeconds) {
    return timeSeconds >= startSeconds && timeSeconds <= endSeconds;
  }
  return timeSeconds >= startSeconds || timeSeconds <= endSeconds;
}
