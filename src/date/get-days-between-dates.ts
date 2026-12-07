import { differenceInCalendarDays } from "date-fns";
import { readValidDate } from "./_shared.js";

/**
 * Whole local calendar days between two dates, always positive. Counts day boundaries
 * crossed, so Jan 1 23:00 to Jan 2 01:00 is 1 day, and a 23- or 25-hour DST day is still
 * one. `NaN` when either is an Invalid Date or `null`.
 *
 * @example getDaysBetweenDates(new Date(2024, 0, 1), new Date(2024, 0, 15)) // 14
 */
export function getDaysBetweenDates(
  dateA: Date | null | undefined,
  dateB: Date | null | undefined,
): number {
  const validDateA = readValidDate(dateA);
  const validDateB = readValidDate(dateB);
  if (!validDateA || !validDateB) return Number.NaN;
  return Math.abs(differenceInCalendarDays(validDateB, validDateA));
}
