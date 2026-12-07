/**
 * The next date falling on a weekday (0 = Sunday … 6 = Saturday), on or after `from`
 * (now by default), keeping `from`'s time of day. Pass 5 for the coming Friday. Invalid
 * Date for a weekday that isn't a whole number from 0 to 6, or a `null` or invalid `from`.
 *
 * @example getNextWeekdayDate(5, new Date(2024, 0, 15)).toDateString() // "Fri Jan 19 2024"
 */
export function getNextWeekdayDate(
  weekday: number,
  from: Date | null = new Date(),
): Date {
  if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6 || from === null)
    return new Date(Number.NaN);
  const result = new Date(from);
  result.setDate(from.getDate() + ((weekday - from.getDay() + 7) % 7));
  return result;
}
