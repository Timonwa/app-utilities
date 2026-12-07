import { MILLIS_PER_HOUR } from "./millis-constants.js";

/**
 * Adds exact hours to a Date — elapsed time, so +2 hours across a DST change is still two
 * hours later, and a fraction counts (1.5 is 90 minutes). Invalid Date for `null`.
 *
 * @example addHoursToDate(new Date("2024-01-15T10:00:00Z"), 3).toISOString() // "2024-01-15T13:00:00.000Z"
 */
export function addHoursToDate(date: Date | null | undefined, hours: number): Date {
  return new Date(new Date(date ?? Number.NaN).getTime() + hours * MILLIS_PER_HOUR);
}
