import { isDateTimeLocalValue } from "./_shared.js";

/**
 * Floors a `YYYY-MM-DDTHH:mm` string — the value `<input type="datetime-local">` produces
 * — to the top of its hour, for schedulers that only fire on the hour. The `:ss` or
 * `:ss.sss` a `step` under 60 adds is accepted and dropped. `""` for anything else or a
 * date or time that doesn't exist, including `null`.
 *
 * @example floorDateTimeLocalToHour("2026-09-23T10:42") // "2026-09-23T10:00"
 */
export function floorDateTimeLocalToHour(value: string | null | undefined): string {
  return isDateTimeLocalValue(value) ? `${value.slice(0, 13)}:00` : "";
}
