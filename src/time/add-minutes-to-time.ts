import { readTimeStringSeconds } from "./_shared.js";

/**
 * Adds minutes to an HH:MM (or HH:MM:SS) time and returns HH:MM, wrapping around midnight;
 * a negative amount subtracts. Seconds are dropped and fractional minutes are floored
 * (`0.5` adds nothing, `-0.5` subtracts one). `""` for an invalid time or non-finite minutes.
 *
 * @example addMinutesToTime("14:30", 45) // "15:15"
 */
export function addMinutesToTime(
  timeString: string | null | undefined,
  minutesToAdd: number,
): string {
  const startSeconds = readTimeStringSeconds(timeString);
  if (startSeconds === null || !Number.isFinite(minutesToAdd)) return "";
  const totalMinutes = Math.floor(startSeconds / 60) + Math.floor(minutesToAdd);
  // Double modulo keeps negative totals wrapping backwards across midnight.
  const wrapped = ((totalMinutes % 1440) + 1440) % 1440;
  const newHours = Math.floor(wrapped / 60);
  const newMinutes = wrapped % 60;
  return `${newHours.toString().padStart(2, "0")}:${newMinutes.toString().padStart(2, "0")}`;
}
