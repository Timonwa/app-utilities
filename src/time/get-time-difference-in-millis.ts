import { readTimeStringSeconds } from "./_shared.js";

/**
 * The signed difference in milliseconds from one HH:MM or HH:MM:SS time to another on the
 * same day — negative when `endTime` is earlier. `NaN` when either time is invalid or `null`.
 *
 * @example getTimeDifferenceInMillis("14:00", "16:30") // 9000000
 */
export function getTimeDifferenceInMillis(
  startTime: string | null | undefined,
  endTime: string | null | undefined,
): number {
  const startSeconds = readTimeStringSeconds(startTime);
  const endSeconds = readTimeStringSeconds(endTime);
  if (startSeconds === null || endSeconds === null) return Number.NaN;
  return (endSeconds - startSeconds) * 1000;
}
