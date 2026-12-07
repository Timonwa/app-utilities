import { addMinutesToMillis } from "./add-minutes-to-millis.js";

/**
 * Subtracts exact minutes from a millis timestamp. `NaN` for `null`.
 *
 * @example subtractMinutesFromMillis(Date.UTC(2024, 0, 15, 10, 30), 20) // 1705313400000
 */
export function subtractMinutesFromMillis(
  millis: number | null | undefined,
  minutes: number,
): number {
  return addMinutesToMillis(millis, -minutes);
}
