const ORDINAL_SUFFIXES = ["th", "st", "nd", "rd"];

/**
 * Converts an integer to its English ordinal string, taking the suffix from its absolute
 * value so `-1` is `"-1st"`. Returns `""` for fractions, `NaN`, ±Infinity, `null` and
 * `undefined`, which have no ordinal.
 *
 * @example formatNumberAsOrdinal(22) // "22nd"
 */
export function formatNumberAsOrdinal(value: number | null | undefined): string {
  if (typeof value !== "number" || !Number.isInteger(value)) return "";
  const remainder = Math.abs(value) % 100;
  const suffix =
    ORDINAL_SUFFIXES[(remainder - 20) % 10] ?? ORDINAL_SUFFIXES[remainder] ?? "th";
  // BigInt prints every digit, where String(1e21) would give "1e+21".
  return `${BigInt(value)}${suffix}`;
}
