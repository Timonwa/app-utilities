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
 *  `NaN` for a non-number or non-finite places, while `NaN` and ±Infinity pass through. */
export function roundHalfAwayFromZero(
  value: number | null | undefined,
  fractionDigits: number | null | undefined,
): number {
  if (typeof value !== "number" || typeof fractionDigits !== "number") return Number.NaN;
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

/** `percent` per cent of `value`, multiplied as scaled integers so the result is the exact
 *  decimal: 15% of 4.1 is 0.615, where `(4.1 * 15) / 100` is 0.6149999999999999. */
export function calculatePercentOfValue(
  value: number | null | undefined,
  percent: number | null | undefined,
): number {
  if (typeof value !== "number" || typeof percent !== "number") return Number.NaN;
  if (!Number.isFinite(value) || !Number.isFinite(percent))
    return (value * percent) / 100;
  const valuePlaces = countDecimalPlaces(value);
  const percentPlaces = countDecimalPlaces(percent);
  const product =
    shiftDecimalPoint(value, valuePlaces) * shiftDecimalPoint(percent, percentPlaces);
  return shiftDecimalPoint(product, -(valuePlaces + percentPlaces + 2));
}

/** Adds two numbers as scaled integers so the sum is the exact decimal: 4.1 + 0.615 is
 *  4.715, where `+` gives 4.715000000000001 and a cent can round the wrong way. */
export function addDecimals(a: number, b: number): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return a + b;
  const places = Math.max(countDecimalPlaces(a), countDecimalPlaces(b));
  return shiftDecimalPoint(
    shiftDecimalPoint(a, places) + shiftDecimalPoint(b, places),
    -places,
  );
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

export interface LocaleNumberSeparators {
  group: string;
  decimal: string;
  primaryGroupSize: number;
  secondaryGroupSize: number;
  minimumGroupingDigits: number;
}

const EN_US_SEPARATORS: LocaleNumberSeparators = {
  group: ",",
  decimal: ".",
  primaryGroupSize: 3,
  secondaryGroupSize: 3,
  minimumGroupingDigits: 1,
};

/** A locale's group and decimal marks and grouping sizes (en-IN groups 12,34,567), read
 *  from Intl with Latin digits; en-US's when the engine lacks `formatToParts`. */
export function readLocaleNumberSeparators(
  locale: string | undefined,
): LocaleNumberSeparators {
  const formatter = createNumberFormat(locale, { numberingSystem: "latn" });
  if (typeof formatter?.formatToParts !== "function") return EN_US_SEPARATORS;
  try {
    const parts = formatter.formatToParts(123456789.5);
    const integers = parts.filter((part) => part.type === "integer");
    const decimal = parts.find((part) => part.type === "decimal")?.value ?? ".";
    const group = parts.find((part) => part.type === "group")?.value ?? "";
    const primaryGroupSize = integers.at(-1)?.value.length ?? 3;
    // es and pl leave 4-digit numbers ungrouped (1000) but group 5 digits (12 345).
    const groupsFourDigits = formatter
      .formatToParts(1000)
      .some((part) => part.type === "group");
    return {
      group,
      decimal,
      primaryGroupSize,
      secondaryGroupSize: integers.at(-2)?.value.length ?? primaryGroupSize,
      minimumGroupingDigits: groupsFourDigits ? 1 : 2,
    };
  } catch {
    return EN_US_SEPARATORS;
  }
}
