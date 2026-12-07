import { foldStringForComparison } from "../string/_shared.js";
import { RETIRED_COUNTRY_NAME_CODES } from "./_shared.js";
import type { Country } from "./countries-list.js";
import { COUNTRIES_LIST } from "./countries-list.js";

/**
 * All countries whose name contains the query, ignoring case and accents — for filtering a
 * country picker as the user types ("curacao" finds Curaçao). An empty query returns
 * everything, so an untouched search box shows the full list. Names earlier releases used
 * ("Turkey") match too.
 *
 * @example searchCountriesByName("guinea").length // 4
 */
export function searchCountriesByName(
  query: string | null | undefined,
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
  return COUNTRIES_LIST.filter(
    (country) =>
      foldStringForComparison(country.name).includes(normalized) ||
      retiredNameCodes.has(country.code),
  );
}
