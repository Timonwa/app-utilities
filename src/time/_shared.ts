import { isPossibleWallClock } from "../date/_shared.js";

// HH:MM or HH:MM:SS on a 24-hour clock, with a one-digit hour allowed; anchored and fixed-width.
const TIME_STRING_PATTERN = /^([01]?\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/;

export interface TimeStringComponents {
  hours: number;
  minutes: number;
  seconds: number;
}

/** The components of a valid HH:MM or HH:MM:SS string, or `null` for anything else. */
export function readTimeStringComponents(value: unknown): TimeStringComponents | null {
  if (typeof value !== "string") return null;
  const match = TIME_STRING_PATTERN.exec(value);
  if (!match) return null;
  return {
    hours: Number(match[1]),
    minutes: Number(match[2]),
    seconds: Number(match[3] ?? 0),
  };
}

/** Seconds since midnight for a valid HH:MM or HH:MM:SS string, or `null` for anything else. */
export function readTimeStringSeconds(
  timeString: string | null | undefined,
): number | null {
  const components = readTimeStringComponents(timeString);
  if (!components) return null;
  return components.hours * 3600 + components.minutes * 60 + components.seconds;
}

export interface WholeDuration {
  sign: "" | "-";
  whole: number;
}

/** A duration's magnitude in whole `unitMillis`, floored, and a `-` when it is negative and
 *  not zero once floored. `null` for non-numbers, NaN, ±Infinity and magnitudes past
 *  `Number.MAX_SAFE_INTEGER` units, where the digits stop being exact. */
export function readWholeDuration(
  value: number | null | undefined,
  unitMillis: number,
): WholeDuration | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const whole = Math.floor(Math.abs(value) / unitMillis);
  if (!Number.isSafeInteger(whole)) return null;
  return { sign: value < 0 && whole > 0 ? "-" : "", whole };
}

export const padTimeSegment = (value: number): string => String(value).padStart(2, "0");

export function isWholeNumberInRange(value: unknown, min: number, max: number): boolean {
  return (
    typeof value === "number" && Number.isInteger(value) && value >= min && value <= max
  );
}

// A datetime-local value to the minute; the date and time are checked for real ranges after.
const DATE_TIME_LOCAL_MINUTE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;

/** Whether a string is exactly `YYYY-MM-DDTHH:mm` with a real date and time. */
export function isDateTimeLocalMinute(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = DATE_TIME_LOCAL_MINUTE_PATTERN.exec(value);
  return (
    match !== null &&
    isPossibleWallClock({
      year: Number(match[1]),
      month: Number(match[2]),
      day: Number(match[3]),
      hour: Number(match[4]),
      minute: Number(match[5]),
      second: 0,
    })
  );
}
