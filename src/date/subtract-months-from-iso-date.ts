import { addMonthsToISODate } from "./add-months-to-iso-date.js";

export interface SubtractMonthsFromISODateOptions {
  timeZone?: string;
}

/**
 * Subtracts calendar months from an ISO string, clamping to the target month's last day
 * (Mar 31 − 1 month is Feb 29). Without `timeZone` it uses the runtime's local calendar,
 * so a UTC server and a New York browser can disagree; a `timeZone` gives one answer
 * everywhere, moving a DST-skipped wall time forward by the gap and taking the earlier
 * of a repeated one. `""` for a string that isn't ISO, `null` or an unknown zone.
 *
 * @example subtractMonthsFromISODate("2024-03-31T12:00:00.000Z", 1, { timeZone: "UTC" }) // "2024-02-29T12:00:00.000Z"
 */
export function subtractMonthsFromISODate(
  isoString: string | null | undefined,
  months: number,
  options?: SubtractMonthsFromISODateOptions,
): string {
  return addMonthsToISODate(isoString, -months, options);
}
