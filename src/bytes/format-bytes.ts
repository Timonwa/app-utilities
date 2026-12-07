import { clampFractionDigits } from "../number/_shared.js";
import { formatNumberToDecimal } from "../number/format-number-to-decimal.js";
import { isNumber } from "../number/is-number.js";
import { BYTE_UNITS, BYTES_IN_KB } from "./_shared.js";

export type ByteUnit = (typeof BYTE_UNITS)[number];

export interface FormatBytesOptions {
  /**
   * Sets the decimal mark. Defaults to "en-US"; an invalid one falls back to the
   * runtime's.
   */
  locale?: string;
  /** Renames units, such as `{ KB: "KiB" }`; the rest keep B, KB, MB, GB, TB and PB. */
  unitLabels?: Partial<Record<ByteUnit, string>> | null;
}

/**
 * Formats a size in binary units (1 KB = 1024 B), picking the largest unit the rounded
 * value fits into, with 2 decimals by default — so 1023.999 KB is "1.00 MB". `locale` sets
 * the decimal mark (default "en-US") and `unitLabels` renames units, such as
 * `{ KB: "KiB" }`; labels default to B, KB, MB, GB, TB and PB. Returns `""` for a missing
 * or non-finite size, zero for a negative one, and clamps `decimals` to 0–100.
 *
 * @example formatBytes(1572864) // "1.50 MB"
 * @example formatBytes(1572864, 0) // "2 MB"
 */
export function formatBytes(
  bytes: number | null | undefined,
  decimals = 2,
  options?: FormatBytesOptions | null,
): string {
  if (!isNumber(bytes)) return "";
  const digits = clampFractionDigits(decimals, 2);
  const largestExponent = BYTE_UNITS.length - 1;
  const numberOptions = { locale: options?.locale ?? "en-US" };
  const label = (exponent: number): string => {
    const unit = BYTE_UNITS[exponent] ?? "B";
    const labels = options?.unitLabels;
    return (labels && Object.hasOwn(labels, unit) ? labels[unit] : undefined) ?? unit;
  };

  // A negative size is not a size.
  if (bytes <= 0) return `${formatNumberToDecimal(0, digits, numberOptions)} ${label(0)}`;

  // Dividing by 1024 is exact in binary floating point, unlike Math.log at a boundary.
  let exponent = 0;
  let value = bytes;
  while (value >= BYTES_IN_KB && exponent < largestExponent) {
    value /= BYTES_IN_KB;
    exponent += 1;
  }

  // Rounding can carry into the next unit: 1023.999 KB rounds to 1024.00. The check reads
  // the en-US form, which Number() can parse whatever the display locale.
  if (
    Number(formatNumberToDecimal(value, digits)) >= BYTES_IN_KB &&
    exponent < largestExponent
  ) {
    exponent += 1;
    value /= BYTES_IN_KB;
  }
  return `${formatNumberToDecimal(value, digits, numberOptions)} ${label(exponent)}`;
}
