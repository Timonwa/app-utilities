import { addHoursToDate } from "./add-hours-to-date.js";

/**
 * Subtracts exact hours from a Date, so the result is right across a DST change. Invalid
 * Date for `null`.
 *
 * @example subtractHoursFromDate(new Date("2024-01-15T10:00:00Z"), 2).toISOString() // "2024-01-15T08:00:00.000Z"
 */
export function subtractHoursFromDate(
  date: Date | null | undefined,
  hours: number,
): Date {
  return addHoursToDate(date, -hours);
}
