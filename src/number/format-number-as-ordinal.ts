import { createNumberFormat } from "./_shared.js";

type OrdinalCategory = Intl.LDMLPluralRule;

export interface FormatNumberAsOrdinalOptions {
  /**
   * Picks the ordinal category and the digits. Defaults to "en-US"; an invalid one falls
   * back to the runtime's.
   */
  locale?: string;
  /**
   * Suffix per ordinal category; a missing one uses `other`. Defaults to "st", "nd",
   * "rd" and "th" for an English locale, else none, which gives the bare number.
   */
  suffixes?: Partial<Record<OrdinalCategory, string>> | null;
}

const ENGLISH_ORDINAL_SUFFIXES: Readonly<Record<OrdinalCategory, string>> = {
  zero: "th",
  one: "st",
  two: "nd",
  few: "rd",
  many: "th",
  other: "th",
};

/**
 * Formats an integer as an ordinal, picking the suffix by the locale's ordinal plural
 * category (`Intl.PluralRules`) from `suffixes`, which default to English ("st", "nd",
 * "rd", "th") and fall back to `other`. `locale` defaults to "en-US"; a non-English one
 * without `suffixes` gives the bare number, never English suffixes. Without
 * `Intl.PluralRules` the English rule picks the category. `""` for anything but an integer.
 *
 * @example formatNumberAsOrdinal(22) // "22nd"
 */
export function formatNumberAsOrdinal(
  value: number | null | undefined,
  options?: FormatNumberAsOrdinalOptions | null,
): string {
  if (typeof value !== "number" || !Number.isInteger(value)) return "";
  const locale = options?.locale ?? "en-US";
  const pluralRules = createOrdinalPluralRules(locale);
  // Ungrouped, as an ordinal is usually written; BigInt prints every digit if Intl can't.
  const formatter = createNumberFormat(locale, {
    useGrouping: false,
    maximumFractionDigits: 0,
  });
  const number = formatter?.format(value) ?? String(BigInt(value));

  const resolvedLocale =
    pluralRules?.resolvedOptions().locale ?? formatter?.resolvedOptions().locale ?? "en";
  const suffixes =
    options?.suffixes ??
    (isEnglishLocale(resolvedLocale) ? ENGLISH_ORDINAL_SUFFIXES : undefined);
  if (!suffixes) return number;

  const category: OrdinalCategory = pluralRules
    ? pluralRules.select(value)
    : getEnglishOrdinalCategory(value);
  const suffix = Object.hasOwn(suffixes, category) ? suffixes[category] : suffixes.other;
  return `${number}${suffix ?? ""}`;
}

// Hermes ships without Intl.PluralRules, and an invalid tag throws; both fall back.
function createOrdinalPluralRules(locale: string): Intl.PluralRules | undefined {
  if (typeof Intl === "undefined" || typeof Intl.PluralRules !== "function") {
    return undefined;
  }
  for (const attempt of [locale, undefined]) {
    try {
      return new Intl.PluralRules(attempt, { type: "ordinal" });
    } catch {}
  }
  return undefined;
}

function isEnglishLocale(locale: string): boolean {
  return locale === "en" || locale.toLowerCase().startsWith("en-");
}

// The English rule by absolute value, so -1 is "one" like 1; 11–13 are "other".
function getEnglishOrdinalCategory(value: number): OrdinalCategory {
  const lastTwo = Math.abs(value) % 100;
  if (lastTwo >= 11 && lastTwo <= 13) return "other";
  const last = lastTwo % 10;
  if (last === 1) return "one";
  if (last === 2) return "two";
  if (last === 3) return "few";
  return "other";
}
