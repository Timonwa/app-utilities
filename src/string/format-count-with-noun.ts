export type PluralForms = { other: string } & Partial<
  Record<Exclude<Intl.LDMLPluralRule, "other">, string>
>;

export interface FormatCountWithNounOptions {
  locale?: string;
  includeCount?: boolean;
}

function createPluralRules(locale: string | undefined): Intl.PluralRules {
  try {
    return new Intl.PluralRules(locale);
  } catch {
    return new Intl.PluralRules();
  }
}

function createNumberFormat(locale: string | undefined): Intl.NumberFormat {
  try {
    return new Intl.NumberFormat(locale);
  } catch {
    return new Intl.NumberFormat();
  }
}

/**
 * A count with its noun in the plural form the locale's rules pick — "1 task", "3 tasks" —
 * via `Intl.PluralRules`, with the number localized too ("1,200 tasks"). A missing form
 * falls back to `other`; `locale` defaults to the runtime's, which an invalid one also
 * falls back to. `includeCount: false` returns the noun alone; a non-finite or missing count returns `""`.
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
  const category = createPluralRules(locale).select(count);
  const noun = forms?.[category] ?? forms?.other ?? "";
  if (!includeCount) return noun;
  return `${createNumberFormat(locale).format(count)} ${noun}`.trimEnd();
}
