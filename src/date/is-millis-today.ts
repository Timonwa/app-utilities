import { isDateToday } from "./is-date-today.js";

export interface IsMillisTodayOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * Checks whether a millis timestamp falls on today's calendar day in the runtime's local
 * time zone, or in `timeZone` when given. `false` for `NaN`, `null` or an unknown zone.
 *
 * @example isMillisToday(Date.now(), { timeZone: "Africa/Lagos" }) // true
 */
export function isMillisToday(
  millis: number | null | undefined,
  options?: IsMillisTodayOptions,
): boolean {
  return (
    typeof millis === "number" &&
    Number.isFinite(millis) &&
    isDateToday(new Date(millis), options)
  );
}
