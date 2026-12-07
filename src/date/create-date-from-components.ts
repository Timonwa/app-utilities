/**
 * Creates a local-midnight Date from a year, a 1-indexed month and a day; out-of-range
 * days roll over as they do in `Date`. Years 0–99 stay as given, unlike `new Date(99, 0)`,
 * which means 1999.
 *
 * @example createDateFromComponents(2024, 1, 15) // Date for January 15, 2024
 */
export function createDateFromComponents(year: number, month: number, day: number): Date {
  const date = new Date(2000, 0, 1);
  date.setFullYear(year, month - 1, day);
  return date;
}
