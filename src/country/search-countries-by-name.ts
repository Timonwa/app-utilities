import { foldStringForComparison } from "../string/_shared.js";
import { getFoldedLocalizedCountryNames, RETIRED_COUNTRY_NAME_CODES } from "./_shared.js";
import type { Country } from "./countries-list.js";
import { COUNTRIES_LIST } from "./countries-list.js";

export interface SearchCountriesByNameOptions {
  /** Also matches names in this language, such as "de"; English names always match. */
  locale?: string;
}

/**
 * All countries whose name contains the query, ignoring case and accents — for filtering a country picker as the user types ("curacao" finds Curaçao).
 *
 * An empty query returns everything, so an untouched search box shows the full list. Names
 * earlier releases used ("Turkey") and common alternatives ("Burma") match too. With `locale`
 * the `Intl.DisplayNames` name in that language matches as well as the English one ("deutsch"
 * for `"de"`); where `Intl.DisplayNames` is missing (Hermes) or the locale is invalid, English only.
 *
 * @example searchCountriesByName("guinea").length // 4
 */
export function searchCountriesByName(
  query: string | null | undefined,
  options: SearchCountriesByNameOptions | null = {},
): readonly Country[] {
  const normalized = foldStringForComparison(String(query ?? "").trim());
  if (!normalized) return [...COUNTRIES_LIST];
  const retiredNameCodes = new Set(
    Object.entries(RETIRED_COUNTRY_NAME_CODES)
      .filter(([retiredName]) =>
        foldStringForComparison(retiredName).includes(normalized),
      )
      .map(([, code]) => code),
  );
  const localizedNames = getFoldedLocalizedCountryNames(options?.locale);
  return COUNTRIES_LIST.filter(
    (country, index) =>
      foldStringForComparison(country.name).includes(normalized) ||
      retiredNameCodes.has(country.code) ||
      (localizedNames?.[index]?.includes(normalized) ?? false),
  );
}
