export interface ParseCurrencyStringOptions {
  /**
   * Forces the decimal mark, so the other one must form 3-digit groups. Unset, it is
   * the last of "." and "," when both appear, else ".".
   */
  decimalSeparator?: "." | ",";
}

// A leading group of 1–3 digits (never 0) then groups of exactly 3, or plain digits; the
// fraction is only reachable through the separator, so both stay linear.
const AMOUNT_PATTERNS = {
  ".": /^(?:[1-9]\d{0,2}(?:,\d{3})+|\d*)(?:\.\d+)?$/,
  ",": /^(?:[1-9]\d{0,2}(?:\.\d{3})+|\d*)(?:,\d+)?$/,
} as const;

// "USD", "US$", "CHF", "zł": enough for a code or symbol, too short for a stray word.
const MAX_AFFIX_LETTERS = 3;
const WHITESPACE_PATTERN = /^\s$/u;
const LETTER_PATTERN = /^\p{L}$/u;
const CURRENCY_SYMBOL_PATTERN = /^\p{Sc}$/u;

interface CurrencyAffix {
  isValid: boolean;
  hasSign: boolean;
  isNegative: boolean;
  hasParenthesis: boolean;
}

/**
 * Parses a currency string such as `"$1,234.50"` or `"(₦1,234)"` into a number, or `null`
 * when it isn't one — it never guesses. Symbols, codes and spaces only at the edges; a
 * sign or accounting parentheses make it negative. `decimalSeparator` fixes the decimal
 * point; without it, the last of `.` and `,` is the decimal point when both appear
 * (`"1.234,56"`) and `.` when only one kind does. Thousands groups must be exactly 3
 * digits, so `"1,5"` is `null`.
 *
 * @example parseCurrencyString("₦1,234.50") // 1234.5
 * @example parseCurrencyString("1.234,50") // 1234.5
 * @example parseCurrencyString("1,5") // null
 */
export function parseCurrencyString(
  value: string | null | undefined,
  options?: ParseCurrencyStringOptions | null,
): number | null {
  const text = String(value ?? "");

  let start = findFirstDigitIndex(text);
  const end = findLastDigitIndex(text) + 1;
  if (start === -1) return null;
  const requestedSeparator = options?.decimalSeparator;
  const decimalSeparator =
    requestedSeparator === "." || requestedSeparator === ","
      ? requestedSeparator
      : getDecimalSeparatorFromAmount(text.slice(start, end));
  // ".50" and "$.50": a separator just before the first digit belongs to the amount.
  if (text[start - 1] === decimalSeparator) start -= 1;

  const prefix = readCurrencyAffix(text.slice(0, start), "(");
  const suffix = readCurrencyAffix(text.slice(end), ")");
  if (!prefix.isValid || !suffix.isValid || suffix.hasSign) return null;
  if (prefix.hasParenthesis !== suffix.hasParenthesis) return null;
  if (prefix.hasParenthesis && prefix.hasSign) return null;

  const amountText = text.slice(start, end);
  if (!AMOUNT_PATTERNS[decimalSeparator].test(amountText)) return null;

  const thousandsSeparator = decimalSeparator === "." ? "," : ".";
  const amount = Number(
    amountText.replaceAll(thousandsSeparator, "").replace(decimalSeparator, "."),
  );
  if (!Number.isFinite(amount)) return null;
  // 0 - x, not -x, so "-0" and "(0.00)" read as 0 rather than -0.
  return prefix.isNegative || prefix.hasParenthesis ? 0 - amount : amount;
}

// Both kinds present is unambiguous: the last one is the decimal point, and the pattern
// then requires the other to form 3-digit groups.
function getDecimalSeparatorFromAmount(amountText: string): "." | "," {
  const lastDot = amountText.lastIndexOf(".");
  const lastComma = amountText.lastIndexOf(",");
  return lastDot !== -1 && lastComma > lastDot ? "," : ".";
}

function findFirstDigitIndex(text: string): number {
  for (let index = 0; index < text.length; index += 1) {
    if (isAsciiDigit(text[index])) return index;
  }
  return -1;
}

function findLastDigitIndex(text: string): number {
  for (let index = text.length - 1; index >= 0; index -= 1) {
    if (isAsciiDigit(text[index])) return index;
  }
  return -1;
}

function isAsciiDigit(character: string | undefined): boolean {
  return character !== undefined && character >= "0" && character <= "9";
}

function readCurrencyAffix(affix: string, parenthesis: "(" | ")"): CurrencyAffix {
  const result: CurrencyAffix = {
    isValid: true,
    hasSign: false,
    isNegative: false,
    hasParenthesis: false,
  };
  let letterCount = 0;
  let symbolCount = 0;

  for (const character of affix) {
    if (WHITESPACE_PATTERN.test(character)) continue;
    if (LETTER_PATTERN.test(character)) {
      letterCount += 1;
    } else if (CURRENCY_SYMBOL_PATTERN.test(character)) {
      symbolCount += 1;
    } else if (character === parenthesis && !result.hasParenthesis) {
      result.hasParenthesis = true;
    } else if ((character === "-" || character === "+") && !result.hasSign) {
      result.hasSign = true;
      result.isNegative = character === "-";
    } else {
      return { ...result, isValid: false };
    }
  }

  if (letterCount > MAX_AFFIX_LETTERS || symbolCount > 1)
    return { ...result, isValid: false };
  return result;
}
