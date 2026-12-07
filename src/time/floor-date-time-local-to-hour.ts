import { isDateTimeLocalMinute } from "./_shared.js";

/**
 * Floors a `YYYY-MM-DDTHH:mm` string — the value `<input type="datetime-local">` produces
 * — to the top of its hour, for schedulers that only fire on the hour. `""` for anything
 * that isn't exactly that shape with a real date and time, including `null`.
 *
 * @example floorDateTimeLocalToHour("2026-09-23T10:42") // "2026-09-23T10:00"
 */
export function floorDateTimeLocalToHour(value: string | null | undefined): string {
  return isDateTimeLocalMinute(value) ? `${value.slice(0, 13)}:00` : "";
}
