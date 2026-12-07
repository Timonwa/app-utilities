/**
 * Checks whether a string is a valid HH:MM or HH:MM:SS time on a 24-hour clock (a one-digit
 * hour is allowed). `false` for anything else, including `null`.
 *
 * @example isValidTimeString("25:00") // false
 */
export function isValidTimeString(timeString: string | null | undefined): boolean {
  if (typeof timeString !== "string") return false;
  return /^([01]?[0-9]|2[0-3]):([0-5][0-9])(:([0-5][0-9]))?$/.test(timeString);
}
