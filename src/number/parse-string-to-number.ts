import { isNumber } from "./is-number.js";

// Decimal only: Number() alone also reads "0x10", "0b11" and "0o17". Linear, because
// the digits after the point are only reachable through the point.
const DECIMAL_NUMBER_PATTERN = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;

/**
 * Parses a decimal string to a finite number, or `null` — never a guess. `Number("")` is
 * 0 in JavaScript, which silently turns an empty input into a valid amount, and
 * `Number("0x10")` is 16; both return `null` here, as does anything but plain decimal.
 *
 * @example parseStringToNumber("12.5") // 12.5
 * @example parseStringToNumber("") // null
 */
export function parseStringToNumber(value: string | null | undefined): number | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!DECIMAL_NUMBER_PATTERN.test(trimmed)) return null;
  const parsed = Number(trimmed);
  return isNumber(parsed) ? parsed : null;
}
