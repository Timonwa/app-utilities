import { readUnixSeconds } from "./_shared.js";

/**
 * Checks whether a Unix seconds timestamp is strictly in the future; `false` for `null`,
 * `NaN` or seconds beyond a Date's range.
 *
 * @example isUnixSecondsInFuture(Date.UTC(2030, 0, 1) / 1000) // true
 */
export function isUnixSecondsInFuture(unixSeconds: number | null | undefined): boolean {
  const date = readUnixSeconds(unixSeconds);
  return date !== null && date.getTime() > Date.now();
}
