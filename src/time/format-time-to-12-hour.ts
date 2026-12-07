import { readTimeStringComponents } from "./_shared.js";
import { formatTimeComponentsTo12Hour } from "./format-time-components-to-12-hour.js";

export interface FormatTimeTo12HourOptions {
  /** Defaults to "en-US"; an invalid one falls back to the runtime's. */
  locale?: string;
}

/**
 * Formats an HH:MM or HH:MM:SS time on a 24-hour clock as a localized 12-hour string,
 * dropping any seconds — "2:30 PM" with the default `locale`, `"en-US"`; an invalid
 * locale falls back to the runtime's. `""` for anything `isValidTimeString` rejects, such
 * as `"24:00"`, `"25:99"` or `null`.
 *
 * @example formatTimeTo12Hour("14:30") // "2:30 PM"
 */
export function formatTimeTo12Hour(
  time: string | null | undefined,
  options?: FormatTimeTo12HourOptions | null,
): string {
  const components = readTimeStringComponents(time);
  return components
    ? formatTimeComponentsTo12Hour({ ...components, locale: options?.locale })
    : "";
}
