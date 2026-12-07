/**
 * A new Date at the end (the last day, 23:59:59.999) of the local calendar month holding
 * `date`. Invalid Date for an Invalid Date or `null`.
 *
 * @example getEndOfMonth(new Date(2024, 1, 15)).toDateString() // "Thu Feb 29 2024"
 */
export function getEndOfMonth(date: Date | null | undefined): Date {
  const result = new Date(date ?? Number.NaN);
  result.setMonth(result.getMonth() + 1, 0);
  result.setHours(23, 59, 59, 999);
  return result;
}
