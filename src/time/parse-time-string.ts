/**
 * Parses an HH:MM or HH:MM:SS string into numeric components; missing or unreadable fields,
 * and a `null` input, read as 0. It doesn't validate: check with `isValidTimeString` first.
 *
 * @example parseTimeString("14:30") // { hours: 14, minutes: 30, seconds: 0 }
 */
export function parseTimeString(timeString: string | null | undefined): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  const parts = (typeof timeString === "string" ? timeString : "").split(":").map(Number);
  return {
    hours: parts[0] || 0,
    minutes: parts[1] || 0,
    seconds: parts[2] || 0,
  };
}
