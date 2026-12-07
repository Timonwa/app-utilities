import { MILLIS_PER_MINUTE } from "./millis-constants.js";

/**
 * Adds exact minutes to a Date — elapsed time, so the result is right across a DST change,
 * and a fraction counts (1.5 is 90 seconds). Invalid Date for `null`.
 *
 * @example addMinutesToDate(new Date("2024-01-15T10:00:00Z"), 30).toISOString() // "2024-01-15T10:30:00.000Z"
 */
export function addMinutesToDate(date: Date | null | undefined, minutes: number): Date {
  return new Date(new Date(date ?? Number.NaN).getTime() + minutes * MILLIS_PER_MINUTE);
}
