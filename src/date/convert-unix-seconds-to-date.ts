import { readUnixSeconds } from "./_shared.js";

/**
 * Converts seconds since the Unix epoch to a Date, keeping a fraction to the millisecond.
 * Invalid Date for `null`, `NaN` or seconds beyond a Date's range, never the epoch.
 *
 * @example convertUnixSecondsToDate(1705276800).toISOString() // "2024-01-15T00:00:00.000Z"
 */
export function convertUnixSecondsToDate(unixSeconds: number | null | undefined): Date {
  return readUnixSeconds(unixSeconds) ?? new Date(Number.NaN);
}
