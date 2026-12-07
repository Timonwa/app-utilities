import { addYearsToMillis } from "./add-years-to-millis.js";

export interface SubtractYearsFromMillisOptions {
  /** An IANA zone such as "Africa/Lagos". Defaults to the runtime's time zone. */
  timeZone?: string;
}

/**
 * Subtracts calendar years from a millis timestamp, clamping Feb 29 to Feb 28 in a
 * non-leap target year. Without `timeZone` it uses the runtime's local calendar, so a
 * UTC server and a New York browser can disagree; a `timeZone` gives one answer
 * everywhere, moving a DST-skipped wall time forward by the gap and taking the earlier
 * of a repeated one. `NaN` for `null`, an invalid timestamp or an unknown zone.
 *
 * @example subtractYearsFromMillis(Date.UTC(2024, 1, 29, 12), 1, { timeZone: "UTC" }) // 1677585600000
 */
export function subtractYearsFromMillis(
  millis: number | null | undefined,
  years: number,
  options?: SubtractYearsFromMillisOptions,
): number {
  return addYearsToMillis(millis, -years, options);
}
