import { RETIRED_COUNTRY_NAME_CODES } from "./_shared.js";
import type { CountryProps } from "./countries-list.js";
import { COUNTRIES_LIST } from "./countries-list.js";

/**
 * All countries whose name contains the query, case-insensitively — for filtering a
 * country picker as the user types. An empty query returns everything, so an untouched
 * search box shows the full list. Names earlier releases used ("Turkey") match too.
 *
 * @example searchCountriesByName("guinea").length // 4
 */
export function searchCountriesByName(query: string | null | undefined): CountryProps[] {
  const normalized = String(query ?? "")
    .trim()
    .toLowerCase();
  if (!normalized) return [...COUNTRIES_LIST];
  const retiredNameCodes = new Set(
    Object.entries(RETIRED_COUNTRY_NAME_CODES)
      .filter(([retiredName]) => retiredName.includes(normalized))
      .map(([, code]) => code),
  );
  return COUNTRIES_LIST.filter(
    (country) =>
      country.name.toLowerCase().includes(normalized) ||
      retiredNameCodes.has(country.code),
  );
}
