import { addMonths } from "date-fns";

/**
 * Adds months, clamping to the last day when the target month is shorter — Jan 31 + 1
 * month is Feb 29/28, not Mar 2/3 the way a raw `setMonth` overflows. Uses the runtime's
 * local time zone; Invalid Date for `null`.
 *
 * @example addMonthsToDate(new Date(2024, 0, 31), 1).toDateString() // "Thu Feb 29 2024"
 */
export function addMonthsToDate(date: Date | null | undefined, months: number): Date {
  return addMonths(date ?? Number.NaN, months);
}
