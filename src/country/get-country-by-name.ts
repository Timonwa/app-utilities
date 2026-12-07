import { RETIRED_COUNTRY_NAME_CODES } from "./_shared.js";
import type { CountryProps } from "./countries-list.js";
import { COUNTRIES_LIST } from "./countries-list.js";

/**
 * Looks a country up by its full name, case-insensitively and trimmed.
 *
 * Names earlier releases used ("Turkey", "Czech Republic", "Macedonia") still resolve, so a
 * stored country name keeps working after the list's names were corrected.
 *
 * @example getCountryByName("nigeria")?.code // "NG"
 */
export function getCountryByName(
  name: string | null | undefined,
): CountryProps | undefined {
  const normalized = String(name ?? "")
    .trim()
    .toLowerCase();
  if (!normalized) return undefined;
  const retiredNameCode = Object.hasOwn(RETIRED_COUNTRY_NAME_CODES, normalized)
    ? RETIRED_COUNTRY_NAME_CODES[normalized]
    : undefined;
  return COUNTRIES_LIST.find(
    (country) =>
      country.name.toLowerCase() === normalized || country.code === retiredNameCode,
  );
}
