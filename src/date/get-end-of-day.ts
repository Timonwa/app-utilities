/**
 * A new Date at the end (23:59:59.999) of the local calendar day holding `date`. Invalid
 * Date for an Invalid Date or `null`.
 *
 * @example getEndOfDay(new Date(2024, 0, 15, 15, 30)).toString().slice(0, 24) // "Mon Jan 15 2024 23:59:59"
 */
export function getEndOfDay(date: Date | null | undefined): Date {
  const result = new Date(date ?? Number.NaN);
  result.setHours(23, 59, 59, 999);
  return result;
}
