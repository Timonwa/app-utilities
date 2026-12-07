import { isWholeNumberInRange } from "./_shared.js";

export interface FormatTimeComponentsTo12HourOptions {
  hours: number;
  minutes: number;
}

/**
 * Converts 24-hour components to a 12-hour string with AM/PM: midnight is `"12:00 AM"`,
 * noon `"12:00 PM"`. `""` unless `hours` is a whole number from 0 to 23 and `minutes` one
 * from 0 to 59.
 *
 * @example formatTimeComponentsTo12Hour({ hours: 14, minutes: 30 }) // "2:30 PM"
 */
export function formatTimeComponentsTo12Hour(
  time: FormatTimeComponentsTo12HourOptions,
): string {
  const hours = time?.hours;
  const minutes = time?.minutes;
  if (!isWholeNumberInRange(hours, 0, 23) || !isWholeNumberInRange(minutes, 0, 59))
    return "";
  const period = hours >= 12 ? "PM" : "AM";
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${period}`;
}
