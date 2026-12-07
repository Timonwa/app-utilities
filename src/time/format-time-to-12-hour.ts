import { readTimeStringComponents } from "./_shared.js";
import { formatTimeComponentsTo12Hour } from "./format-time-components-to-12-hour.js";

/**
 * Formats an HH:MM or HH:MM:SS time on a 24-hour clock as a 12-hour string with AM/PM,
 * dropping any seconds. `""` for anything `isValidTimeString` rejects, such as `"24:00"`,
 * `"25:99"` or `null`.
 *
 * @example formatTimeTo12Hour("14:30") // "2:30 PM"
 */
export function formatTimeTo12Hour(time: string | null | undefined): string {
  const components = readTimeStringComponents(time);
  return components ? formatTimeComponentsTo12Hour(components) : "";
}
