import { readUnixSeconds, toIsoStringOrEmpty } from "./_shared.js";

/**
 * Converts seconds since the Unix epoch to a full ISO 8601 string in UTC, keeping a
 * fraction to the millisecond. `""` for `null`, `NaN` or seconds beyond a Date's range,
 * where `toISOString()` would throw.
 *
 * @example convertUnixSecondsToIsoString(1705276800) // "2024-01-15T00:00:00.000Z"
 */
export function convertUnixSecondsToIsoString(
  unixSeconds: number | null | undefined,
): string {
  return toIsoStringOrEmpty(readUnixSeconds(unixSeconds));
}
