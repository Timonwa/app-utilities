import { MILLIS_PER_HOUR } from "./millis-constants.js";

/**
 * Adds exact hours to a millis timestamp. `NaN` for `null`.
 *
 * @example addHoursToMillis(Date.UTC(2024, 0, 15, 10), 3) // 1705323600000
 */
export function addHoursToMillis(
  millis: number | null | undefined,
  hours: number,
): number {
  return (millis ?? Number.NaN) + hours * MILLIS_PER_HOUR;
}
