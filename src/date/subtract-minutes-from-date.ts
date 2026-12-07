import { addMinutesToDate } from "./add-minutes-to-date.js";

/**
 * Subtracts exact minutes from a Date, so the result is right across a DST change.
 * Invalid Date for `null`.
 *
 * @example subtractMinutesFromDate(new Date("2024-01-15T10:30:00Z"), 20).toISOString() // "2024-01-15T10:10:00.000Z"
 */
export function subtractMinutesFromDate(
  date: Date | null | undefined,
  minutes: number,
): Date {
  return addMinutesToDate(date, -minutes);
}
