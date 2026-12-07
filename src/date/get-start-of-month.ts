/**
 * A new Date at the start (the 1st, 00:00:00.000) of the local calendar month holding
 * `date`. Invalid Date for an Invalid Date or `null`.
 *
 * @example getStartOfMonth(new Date(2024, 0, 15)).toDateString() // "Mon Jan 01 2024"
 */
export function getStartOfMonth(date: Date | null | undefined): Date {
  const result = new Date(date ?? Number.NaN);
  result.setDate(1);
  result.setHours(0, 0, 0, 0);
  return result;
}
