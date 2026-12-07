export interface PluralForms {
  /** The form for the locale's "zero" category, such as 0 in Arabic or Welsh. */
  zero?: string;
  /** The form for the locale's "one" category: 1 in English, 1, 21 and 31 in Russian. */
  one?: string;
  /** The form for the locale's "two" category, such as 2 in Arabic or Welsh. */
  two?: string;
  /** The form for the locale's "few" category, such as 2–4 in Polish. */
  few?: string;
  /** The form for the locale's "many" category, such as 5–21 in Polish. */
  many?: string;
  /** The form for every count no other category covers; a `#` in it marks the number. */
  other: string;
}

export interface FormatCountWithNounOptions {
  /** Plural rule and number format to use; none or an invalid one uses the runtime's. */
  locale?: string;
  /** false returns the noun alone, with any `#` placeholder dropped. Defaults to true. */
  includeCount?: boolean;
}

// English's rule, for runtimes such as React Native's Hermes that ship no `Intl.PluralRules`.
function selectEnglishPluralCategory(count: number): Intl.LDMLPluralRule {
  return Math.abs(count) === 1 ? "one" : "other";
}

function selectPluralCategory(
  count: number,
  locale: string | undefined,
): Intl.LDMLPluralRule {
  if (typeof Intl.PluralRules !== "function") return selectEnglishPluralCategory(count);
  try {
    return new Intl.PluralRules(locale).select(count);
  } catch {
    try {
      return new Intl.PluralRules().select(count);
    } catch {
      return selectEnglishPluralCategory(count);
    }
  }
}

function formatNumber(count: number, locale: string | undefined): string {
  if (typeof Intl.NumberFormat !== "function") return String(count);
  try {
    return new Intl.NumberFormat(locale).format(count);
  } catch {
    try {
      return new Intl.NumberFormat().format(count);
    } catch {
      return String(count);
    }
  }
}

/**
 * A count with its noun in the plural form the locale's rules pick — "1 task", "3 tasks" — with the number localized too ("1,200 tasks").
 *
 * A form containing `#` gets the number there instead of before it (`{ other: "#個" }` → "3個").
 * A missing form falls back to `other`; `locale` defaults to the runtime's, which an invalid
 * one also falls back to, and English's rule is used where `Intl.PluralRules` is missing
 * (Hermes). `includeCount: false` returns the noun alone; a non-finite count returns `""`.
 *
 * @example formatCountWithNoun(1200, { one: "task", other: "tasks" }, { locale: "en-US" }) // "1,200 tasks"
 */
export function formatCountWithNoun(
  count: number | null | undefined,
  forms: PluralForms | null | undefined,
  options: FormatCountWithNounOptions | null = {},
): string {
  if (typeof count !== "number" || !Number.isFinite(count)) return "";
  const { locale, includeCount = true } = options ?? {};
  const category = selectPluralCategory(count, locale);
  const noun = forms?.[category] ?? forms?.other ?? "";
  if (noun.includes("#")) {
    if (!includeCount) {
      return noun
        .split("#")
        .map((part) => part.trim())
        .filter(Boolean)
        .join(" ");
    }
    const formattedCount = formatNumber(count, locale);
    // A function, so a `$` in the formatted number is never read as a replacement pattern.
    return noun.replaceAll("#", () => formattedCount);
  }
  if (!includeCount) return noun;
  return `${formatNumber(count, locale)} ${noun}`.trimEnd();
}
