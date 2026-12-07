import { getEndOfDayMillis } from "./get-end-of-day-millis.js";

export interface GetEndOfTodayMillisOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * The last instant (23:59:59.999) of today in the runtime's local time zone, or in
 * `timeZone` when given — a server usually runs in UTC. `NaN` for an unknown zone.
 *
 * @example new Date(getEndOfTodayMillis({ timeZone: "UTC" })).toISOString().slice(11) // "23:59:59.999Z"
 */
export function getEndOfTodayMillis(options?: GetEndOfTodayMillisOptions): number {
  return getEndOfDayMillis(Date.now(), options);
}
