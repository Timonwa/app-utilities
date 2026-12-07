import { addHoursToMillis } from "./add-hours-to-millis.js";

/**
 * Subtracts exact hours from a millis timestamp. `NaN` for `null`.
 *
 * @example subtractHoursFromMillis(Date.UTC(2024, 0, 15, 10), 2) // 1705305600000
 */
export function subtractHoursFromMillis(
  millis: number | null | undefined,
  hours: number,
): number {
  return addHoursToMillis(millis, -hours);
}
