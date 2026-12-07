import { createNumberFormat } from "./_shared.js";

// After commas are removed: an optional sign, digits, and at most one "." with digits.
const DECIMAL_INPUT_PATTERN = /^-?\d*(?:\.\d*)?$/;

/**
 * Groups a decimal-input string with thousands commas, keeping a trailing or bare leading
 * "." so a field stays usable mid-typing. Groups the digits themselves, so long values are
 * never rounded, and regroups commas already present. Returns `""` for input without
 * digits or with anything but digits, one "." and a leading "-" (a lone "." is kept).
 *
 * @example formatDecimalInputWithCommas("1234567.8") // "1,234,567.8"
 */
export function formatDecimalInputWithCommas(
  raw: string | number | null | undefined,
): string {
  const text = readDecimalInputText(raw).trim().replaceAll(",", "");
  if (text === ".") return text;
  if (!DECIMAL_INPUT_PATTERN.test(text)) return "";

  const isNegative = text.startsWith("-");
  const [integerPart = "", fractionPart] = text.slice(isNegative ? 1 : 0).split(".");
  if (integerPart === "" && !fractionPart) return "";

  const grouped = groupThousands(stripLeadingZeros(integerPart));
  const sign = isNegative ? "-" : "";
  return fractionPart === undefined
    ? `${sign}${grouped}`
    : `${sign}${grouped}.${fractionPart}`;
}

// Form values can arrive as a number from an API; String() would write 1e21 as "1e+21".
function readDecimalInputText(raw: string | number | null | undefined): string {
  if (typeof raw !== "number") return String(raw ?? "");
  if (!Number.isFinite(raw)) return "";
  const text = String(raw);
  if (!text.includes("e")) return text;
  return (
    createNumberFormat("en-US", {
      useGrouping: false,
      maximumFractionDigits: 100,
    })?.format(raw) ?? ""
  );
}

// Keeps one zero, so "000" is "0" — what reading the digits as a number used to give.
function stripLeadingZeros(digits: string): string {
  let start = 0;
  while (start < digits.length - 1 && digits[start] === "0") start += 1;
  return digits.slice(start);
}

function groupThousands(digits: string): string {
  let grouped = "";
  for (let index = 0; index < digits.length; index += 1) {
    if (index > 0 && (digits.length - index) % 3 === 0) grouped += ",";
    grouped += digits[index];
  }
  return grouped;
}
