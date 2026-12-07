import { getZonedDateParts, padNumber } from "./_shared.js";

export interface FormatDateToDateTimeLocalOptions {
  /** An IANA zone such as "Africa/Lagos"; the value is wall-clock time there. */
  timeZone: string;
  /** Appends ":ss" to the value. Defaults to `false`. */
  includeSeconds?: boolean;
}

/**
 * The `<input type="datetime-local">` value ("2026-03-08T14:30") for an instant on an
 * IANA zone's wall clock — the inverse of `parseDateTimeLocal`. `includeSeconds`
 * adds ":ss". `""` for an invalid date or an unknown zone.
 *
 * @example formatDateToDateTimeLocal(new Date("2026-03-08T13:30:00Z"), { timeZone: "Africa/Lagos" }) // "2026-03-08T14:30"
 */
export function formatDateToDateTimeLocal(
  date: Date | null | undefined,
  options: FormatDateToDateTimeLocalOptions,
): string {
  const parts = getZonedDateParts(date ?? new Date(Number.NaN), options?.timeZone);
  if (!parts) return "";
  const value = `${padNumber(parts.year, 4)}-${padNumber(parts.month)}-${padNumber(parts.day)}T${padNumber(parts.hour)}:${padNumber(parts.minute)}`;
  return options?.includeSeconds ? `${value}:${padNumber(parts.second)}` : value;
}
