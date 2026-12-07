// Intl and toFixed both throw outside 0–100 fraction digits.
const MAX_FRACTION_DIGITS = 100;

export function clampFractionDigits(digits: number, fallback: number): number {
  if (Number.isNaN(digits)) return fallback;
  return Math.min(MAX_FRACTION_DIGITS, Math.max(0, Math.trunc(digits)));
}

/** An Intl formatter for the locale, or for the runtime's locale when that one is
 *  invalid; `undefined` when the options themselves are (an unknown currency). */
export function createNumberFormat(
  locale: string | undefined,
  options: Intl.NumberFormatOptions,
): Intl.NumberFormat | undefined {
  try {
    return new Intl.NumberFormat(locale, options);
  } catch {
    try {
      return new Intl.NumberFormat(undefined, options);
    } catch {
      return undefined;
    }
  }
}

/** Moves the decimal point through the number's string form, so `1.005` shifted by 2 is
 *  exactly `100.5` rather than the `100.49999999999999` multiplying gives. */
export function shiftDecimalPoint(value: number, places: number): number {
  if (!Number.isFinite(value)) return value;
  const [mantissa, exponent = "0"] = String(value).split("e");
  return Number(`${mantissa}e${Number(exponent) + places}`);
}

/** Rounds half away from zero on the decimal the number prints as, not its binary value. */
export function roundHalfAwayFromZero(value: number, fractionDigits: number): number {
  if (!Number.isFinite(value)) return value;
  const digits = Math.trunc(fractionDigits);
  const shifted = shiftDecimalPoint(Math.abs(value), digits);
  // Past 2^52 a double has no fractional part left to round.
  if (!Number.isFinite(shifted) || shifted >= 2 ** 52) return value;
  const rounded = shiftDecimalPoint(Math.round(shifted), -digits);
  // 0 - x, not -x, so a value that rounds to zero comes back as 0 rather than -0.
  return value < 0 ? 0 - rounded : rounded;
}
