import { getStartOfDayMillis } from "./get-start-of-day-millis.js";

export interface GetStartOfTodayMillisOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * The first instant of today in the runtime's local time zone, or in `timeZone` when
 * given — a server usually runs in UTC. `NaN` for an unknown zone.
 *
 * @example new Date(getStartOfTodayMillis({ timeZone: "UTC" })).toISOString().slice(11) // "00:00:00.000Z"
 */
export function getStartOfTodayMillis(options?: GetStartOfTodayMillisOptions): number {
  return getStartOfDayMillis(Date.now(), options);
}
