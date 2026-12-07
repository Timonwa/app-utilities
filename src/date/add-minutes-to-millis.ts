import { MILLIS_PER_MINUTE } from "./millis-constants.js";

/**
 * Adds exact minutes to a millis timestamp. `NaN` for `null`.
 *
 * @example addMinutesToMillis(Date.UTC(2024, 0, 15, 10), 30) // 1705314600000
 */
export function addMinutesToMillis(
  millis: number | null | undefined,
  minutes: number,
): number {
  return (millis ?? Number.NaN) + minutes * MILLIS_PER_MINUTE;
}
