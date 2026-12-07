/**
 * A new Date at the start (00:00:00.000) of the local calendar day holding `date`.
 * Invalid Date for an Invalid Date or `null`.
 *
 * @example getStartOfDay(new Date(2024, 0, 15, 15, 30)).toString().slice(0, 24) // "Mon Jan 15 2024 00:00:00"
 */
export function getStartOfDay(date: Date | null | undefined): Date {
  const result = new Date(date ?? Number.NaN);
  result.setHours(0, 0, 0, 0);
  return result;
}
