// Intl and toFixed both throw outside 0–100 fraction digits.
const MAX_FRACTION_DIGITS = 100;

// Past ±1000 places every double rounds to itself or to 0, and the shifted exponent
// stays a plain integer that `Number()` can read.
const MAX_ROUNDING_PLACES = 1000;

export function clampFractionDigits(digits: number, fallback: number): number {
  if (Number.isNaN(digits)) return fallback;
  return Math.min(MAX_FRACTION_DIGITS, Math.max(0, Math.trunc(digits)));
}

/** An Intl formatter that never shows a minus on a value that rounds to zero (`"-0.00"`),
 *  for the locale or, when that one is invalid, the runtime's; `undefined` when the
 *  options themselves are (an unknown currency). Explicit `signDisplay` options win. */
export function createNumberFormat(
  locale: string | undefined,
  options: Intl.NumberFormatOptions,
): Intl.NumberFormat | undefined {
  const withoutNegativeZero: Intl.NumberFormatOptions = {
    signDisplay: "negative",
    ...options,
  };
  // An engine without ES2023's "negative" (e.g. older Hermes) rejects it and gets the plain options.
  const attempts: ReadonlyArray<[string | undefined, Intl.NumberFormatOptions]> = [
    [locale, withoutNegativeZero],
    [locale, options],
    [undefined, withoutNegativeZero],
    [undefined, options],
  ];
  for (const [attemptLocale, attemptOptions] of attempts) {
    try {
      return new Intl.NumberFormat(attemptLocale, attemptOptions);
    } catch {}
  }
  return undefined;
}

/** Moves the decimal point through the number's string form, so `1.005` shifted by 2 is
 *  exactly `100.5` rather than the `100.49999999999999` multiplying gives. */
export function shiftDecimalPoint(value: number, places: number): number {
  if (!Number.isFinite(value)) return value;
  const [mantissa, exponent = "0"] = String(value).split("e");
  return Number(`${mantissa}e${Number(exponent) + places}`);
}

/** How many decimal places a number prints with: 2 for `0.25`, 7 for `1e-7`, 0 for `5`. */
export function countDecimalPlaces(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const [mantissa = "", exponent = "0"] = String(Math.abs(value)).split("e");
  const fractionLength = mantissa.split(".")[1]?.length ?? 0;
  return Math.max(0, fractionLength - Number(exponent));
}

/** Rounds half away from zero on the decimal the number prints as, not its binary value;
 *  `NaN` for non-finite places. */
export function roundHalfAwayFromZero(value: number, fractionDigits: number): number {
  if (!Number.isFinite(fractionDigits)) return Number.NaN;
  if (!Number.isFinite(value)) return value;
  const digits = Math.min(
    MAX_ROUNDING_PLACES,
    Math.max(-MAX_ROUNDING_PLACES, Math.trunc(fractionDigits)),
  );
  const shifted = shiftDecimalPoint(Math.abs(value), digits);
  // Past 2^52 a double has no fractional part left to round.
  if (!Number.isFinite(shifted) || shifted >= 2 ** 52) return value;
  const rounded = shiftDecimalPoint(Math.round(shifted), -digits);
  // 0 - x, not -x, so a value that rounds to zero comes back as 0 rather than -0.
  return value < 0 ? 0 - rounded : rounded;
}

/** `percent` per cent of `value`. Multiplying first keeps whole results whole: 7% of 100
 *  is 7, where `(7 / 100) * 100` is 7.000000000000001. */
export function calculatePercentOfValue(value: number, percent: number): number {
  return (value * percent) / 100;
}

/** Puts inverted bounds in order, reading a missing bound as unbounded on that side. */
export function readNumberRangeBounds(
  min: number | null | undefined,
  max: number | null | undefined,
): { lower: number; upper: number } {
  const lower = min ?? Number.NEGATIVE_INFINITY;
  const upper = max ?? Number.POSITIVE_INFINITY;
  return lower > upper ? { lower: upper, upper: lower } : { lower, upper };
}
