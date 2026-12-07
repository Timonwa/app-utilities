import {
  createNumberFormat,
  type LocaleNumberSeparators,
  readLocaleNumberSeparators,
} from "./_shared.js";

export interface FormatDecimalInputWithGroupingOptions {
  /**
   * Sets the group and decimal marks and the group sizes. Defaults to "en-US"; an
   * invalid one falls back to the runtime's.
   */
  locale?: string;
}

// After group marks are removed and the decimal mark read as ".": an optional sign,
// digits, and at most one "." with digits.
const DECIMAL_INPUT_PATTERN = /^-?\d*(?:\.\d*)?$/;
const WHITESPACE_PATTERN = /^\s$/u;
const APOSTROPHES = new Set(["'", "’"]);

/**
 * Groups a decimal-input string with the locale's group and decimal marks and grouping
 * sizes (en-IN gives "12,34,567"), keeping a trailing or bare leading decimal mark so a
 * field stays usable mid-typing. `locale` defaults to "en-US"; "." also reads as the
 * decimal mark where it isn't the group mark. Groups the digits as text, so long values
 * never round. Returns `""` for input without digits or with anything else but a "-".
 *
 * @example formatDecimalInputWithGrouping("1234567,8", { locale: "de-DE" }) // "1.234.567,8"
 */
export function formatDecimalInputWithGrouping(
  raw: string | number | null | undefined,
  options?: FormatDecimalInputWithGroupingOptions | null,
): string {
  const separators = readLocaleNumberSeparators(options?.locale ?? "en-US");
  const text =
    typeof raw === "number"
      ? readNumberInputText(raw)
      : normalizeDecimalInputText(String(raw ?? "").trim(), separators);
  if (text === ".") return separators.decimal;
  if (!DECIMAL_INPUT_PATTERN.test(text)) return "";

  const isNegative = text.startsWith("-");
  const [integerPart = "", fractionPart] = text.slice(isNegative ? 1 : 0).split(".");
  if (integerPart === "" && !fractionPart) return "";

  const grouped = groupDigits(stripLeadingZeros(integerPart), separators);
  const sign = isNegative ? "-" : "";
  return fractionPart === undefined
    ? `${sign}${grouped}`
    : `${sign}${grouped}${separators.decimal}${fractionPart}`;
}

// Form values can arrive as a number from an API; String() would write 1e21 as "1e+21".
function readNumberInputText(raw: number): string {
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

// Drops group marks and writes the decimal mark as "."; a space-like group mark also
// drops a typed space, and an apostrophe-like one either apostrophe.
function normalizeDecimalInputText(
  text: string,
  { group, decimal }: LocaleNumberSeparators,
): string {
  const groupIsSpace = WHITESPACE_PATTERN.test(group);
  const groupIsApostrophe = APOSTROPHES.has(group);
  let normalized = "";
  for (const character of text) {
    if (
      character === group ||
      (groupIsSpace && WHITESPACE_PATTERN.test(character)) ||
      (groupIsApostrophe && APOSTROPHES.has(character))
    ) {
      continue;
    }
    normalized += character === decimal ? "." : character;
  }
  return normalized;
}

// Keeps one zero, so "000" is "0" — what reading the digits as a number used to give.
function stripLeadingZeros(digits: string): string {
  let start = 0;
  while (start < digits.length - 1 && digits[start] === "0") start += 1;
  return digits.slice(start);
}

function groupDigits(
  digits: string,
  {
    group,
    primaryGroupSize,
    secondaryGroupSize,
    minimumGroupingDigits,
  }: LocaleNumberSeparators,
): string {
  if (
    group === "" ||
    primaryGroupSize < 1 ||
    secondaryGroupSize < 1 ||
    digits.length < primaryGroupSize + minimumGroupingDigits
  ) {
    return digits;
  }
  const groups: string[] = [];
  let end = digits.length;
  let size = primaryGroupSize;
  while (end > size) {
    groups.push(digits.slice(end - size, end));
    end -= size;
    size = secondaryGroupSize;
  }
  groups.push(digits.slice(0, end));
  return groups.reverse().join(group);
}
