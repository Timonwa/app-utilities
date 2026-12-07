import { readMillis, toIsoStringOrEmpty } from "./_shared.js";

/**
 * Converts milliseconds since the Unix epoch to a full ISO 8601 string in UTC. `""` for
 * `null`, `NaN` or millis beyond a Date's range, where `toISOString()` would throw.
 *
 * @example convertMillisToIsoString(1705276800000) // "2024-01-15T00:00:00.000Z"
 */
export function convertMillisToIsoString(millis: number | null | undefined): string {
  return toIsoStringOrEmpty(readMillis(millis));
}
