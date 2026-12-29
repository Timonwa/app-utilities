import { readUnixSeconds } from "./_shared.js";

/**
 * Checks whether a Unix seconds timestamp is strictly in the past; `false` for `null`,
 * `NaN` or seconds beyond a Date's range.
 *
 * @example isUnixSecondsInPast(Date.UTC(2020, 0, 1) / 1000) // true
 */
export function isUnixSecondsInPast(unixSeconds: number | null | undefined): boolean {
  const date = readUnixSeconds(unixSeconds);
  return date !== null && date.getTime() < Date.now();
}
