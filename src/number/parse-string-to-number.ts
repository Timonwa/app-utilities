// Decimal only: Number() alone also reads "0x10", "0b11" and "0o17". Linear, because
// the digits after the point are only reachable through the point.
const DECIMAL_NUMBER_PATTERN = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;

/**
 * Parses a decimal string to a number, or `null` — never a guess. `Number("")` is 0 and
 * `Number("0x10")` is 16; both are `null` here, as is anything but plain decimal. So is a
 * magnitude past `Number.MAX_SAFE_INTEGER`, where `"9007199254740993"` would silently
 * become 9007199254740992.
 *
 * @example parseStringToNumber("12.5") // 12.5
 */
export function parseStringToNumber(value: string | null | undefined): number | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!DECIMAL_NUMBER_PATTERN.test(trimmed)) return null;
  const parsed = Number(trimmed);
  // `+ 0` reads "-0" as 0, as parseCurrencyString does.
  return Math.abs(parsed) <= Number.MAX_SAFE_INTEGER ? parsed + 0 : null;
}
