import { addHoursToIsoDate } from "./add-hours-to-iso-date.js";

/**
 * Subtracts exact hours from an ISO string and returns a full ISO string, so the result
 * is right across a DST change; `""` for a string that isn't ISO or `null`.
 *
 * @example subtractHoursFromIsoDate("2024-01-15T10:00:00.000Z", 2) // "2024-01-15T08:00:00.000Z"
 */
export function subtractHoursFromIsoDate(
  isoString: string | null | undefined,
  hours: number,
): string {
  return addHoursToIsoDate(isoString, -hours);
}
