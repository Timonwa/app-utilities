import {
  MILLIS_PER_DAY,
  MILLIS_PER_HOUR,
  MILLIS_PER_MINUTE,
  MILLIS_PER_SECOND,
} from "./millis-constants.js";

export interface GetMillisDifferenceOptions {
  /** Defaults to "milliseconds". Floors to whole units; a day is exactly 24 hours. */
  unit?: "milliseconds" | "seconds" | "minutes" | "hours" | "days";
}

const MILLIS_PER_UNIT = {
  milliseconds: 1,
  seconds: MILLIS_PER_SECOND,
  minutes: MILLIS_PER_MINUTE,
  hours: MILLIS_PER_HOUR,
  days: MILLIS_PER_DAY,
} as const;

/**
 * The absolute difference between two millis timestamps in whole `unit`s (default
 * `"milliseconds"`), floored, so 36 hours is 1 day. A day is exactly 24 hours here; for
 * calendar days use `getDaysBetweenDates`. `NaN` when either is `null` or `NaN`.
 *
 * @example getMillisDifference(1705276800000, 1705708800000, { unit: "days" }) // 5
 */
export function getMillisDifference(
  startMillis: number | null | undefined,
  endMillis: number | null | undefined,
  options?: GetMillisDifferenceOptions,
): number {
  const unit = options?.unit ?? "milliseconds";
  const unitMillis = Object.hasOwn(MILLIS_PER_UNIT, unit)
    ? MILLIS_PER_UNIT[unit]
    : Number.NaN;
  const difference = Math.abs((endMillis ?? Number.NaN) - (startMillis ?? Number.NaN));
  return Math.floor(difference / unitMillis);
}
