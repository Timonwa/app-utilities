import { readValidDate } from "../date/_shared.js";

/**
 * The local hours, minutes and seconds of a Date, as numbers. `null` for an Invalid Date
 * or `null`.
 *
 * @example getTimeComponents(new Date(2024, 0, 15, 15, 30, 45)) // { hours: 15, minutes: 30, seconds: 45 }
 */
export function getTimeComponents(
  date: Date | null | undefined,
): { hours: number; minutes: number; seconds: number } | null {
  const validDate = readValidDate(date);
  if (!validDate) return null;
  return {
    hours: validDate.getHours(),
    minutes: validDate.getMinutes(),
    seconds: validDate.getSeconds(),
  };
}
