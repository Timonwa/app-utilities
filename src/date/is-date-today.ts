import { getZonedDateParts, isTimeZoneGiven, readValidDate } from "./_shared.js";

export interface IsDateTodayOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * Checks whether a date falls on today's calendar day in the runtime's local time zone,
 * or in `timeZone` when given, so a server and a browser agree. `false` for an invalid
 * date, `null` or an unknown zone.
 *
 * @example isDateToday(new Date()) // true
 */
export function isDateToday(
  date: Date | null | undefined,
  options?: IsDateTodayOptions,
): boolean {
  const validDate = readValidDate(date);
  if (!validDate) return false;
  const timeZone = options?.timeZone;
  const today = new Date();
  if (isTimeZoneGiven(timeZone)) {
    const parts = getZonedDateParts(validDate, timeZone);
    const todayParts = getZonedDateParts(today, timeZone);
    return (
      parts !== null &&
      todayParts !== null &&
      parts.year === todayParts.year &&
      parts.month === todayParts.month &&
      parts.day === todayParts.day
    );
  }
  return (
    validDate.getFullYear() === today.getFullYear() &&
    validDate.getMonth() === today.getMonth() &&
    validDate.getDate() === today.getDate()
  );
}
