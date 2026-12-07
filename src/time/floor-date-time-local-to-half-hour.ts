import { isDateTimeLocalValue } from "./_shared.js";

/**
 * Floors a `YYYY-MM-DDTHH:mm` string — the value `<input type="datetime-local">` produces
 * — to the preceding half-hour (`:00` or `:30`). The `:ss` or `:ss.sss` a `step` under 60
 * adds is accepted and dropped. `""` for anything else or a date or time that doesn't
 * exist, including `null`.
 *
 * @example floorDateTimeLocalToHalfHour("2026-09-23T10:42") // "2026-09-23T10:30"
 */
export function floorDateTimeLocalToHalfHour(value: string | null | undefined): string {
  if (!isDateTimeLocalValue(value)) return "";
  return `${value.slice(0, 14)}${Number(value.slice(14, 16)) < 30 ? "00" : "30"}`;
}
