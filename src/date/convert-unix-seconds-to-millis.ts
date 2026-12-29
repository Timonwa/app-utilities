import { readUnixSeconds } from "./_shared.js";

/**
 * Converts seconds since the Unix epoch to milliseconds. A fraction gives whole millis, so
 * a value from `convertMillisToUnixSeconds` comes back exactly. `NaN` for `null`, `NaN` or
 * seconds beyond a Date's range, never the epoch.
 *
 * @example convertUnixSecondsToMillis(1705276800) // 1705276800000
 */
export function convertUnixSecondsToMillis(
  unixSeconds: number | null | undefined,
): number {
  return readUnixSeconds(unixSeconds)?.getTime() ?? Number.NaN;
}
