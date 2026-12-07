import { compareTimesInvalidLast, readValidDate } from "./_shared.js";

/**
 * Comparator for sorting Dates — `dates.sort(compareDates)` ascends. Returns -1, 0, or
 * 1, matching `compareIsoDates`. An Invalid Date or `null` sorts last, and two of them
 * compare equal.
 *
 * @example compareDates(new Date(2024, 1, 1), new Date(2024, 0, 1)) // 1
 */
export function compareDates(
  dateA: Date | null | undefined,
  dateB: Date | null | undefined,
): number {
  return compareTimesInvalidLast(
    readValidDate(dateA)?.getTime(),
    readValidDate(dateB)?.getTime(),
  );
}
