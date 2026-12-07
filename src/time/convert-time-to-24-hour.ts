import { isWholeNumberInRange } from "./_shared.js";

export interface ConvertTimeTo24HourOptions {
  /** A whole number from 1 to 12; anything else gives `null`. */
  hours: number;
  /** A whole number from 0 to 59; anything else gives `null`. */
  minutes: number;
  /** Read in any case. 12 AM becomes hour 0 and 12 PM hour 12. */
  period: "AM" | "PM" | "am" | "pm";
}

/**
 * Converts 12-hour components to 24-hour ones: 12 AM is hour 0, 12 PM hour 12, and the
 * period is read in any case. `null` unless `hours` is a whole number from 1 to 12,
 * `minutes` one from 0 to 59 and the period AM or PM.
 *
 * @example convertTimeTo24Hour({ hours: 2, minutes: 30, period: "PM" }) // { hours: 14, minutes: 30 }
 */
export function convertTimeTo24Hour(
  time: ConvertTimeTo24HourOptions,
): { hours: number; minutes: number } | null {
  const hours = time?.hours;
  const minutes = time?.minutes;
  const period = typeof time?.period === "string" ? time.period.trim().toUpperCase() : "";
  if (
    !isWholeNumberInRange(hours, 1, 12) ||
    !isWholeNumberInRange(minutes, 0, 59) ||
    (period !== "AM" && period !== "PM")
  )
    return null;
  if (period === "AM") return { hours: hours === 12 ? 0 : hours, minutes };
  return { hours: hours === 12 ? 12 : hours + 12, minutes };
}
