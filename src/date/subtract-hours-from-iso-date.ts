import { addHoursToISODate } from "./add-hours-to-iso-date.js";

/**
 * Subtracts hours from an ISO string and returns a full ISO string; `""` for a string that
 * isn't ISO or `null`.
 *
 * @example subtractHoursFromISODate("2024-01-15T10:00:00.000Z", 2) // "2024-01-15T08:00:00.000Z"
 */
export function subtractHoursFromISODate(
  isoString: string | null | undefined,
  hours: number,
): string {
  return addHoursToISODate(isoString, -hours);
}
