import { foldStringForComparison } from "../string/_shared.js";
import { RETIRED_COUNTRY_NAME_CODES } from "./_shared.js";
import type { Country } from "./countries-list.js";
import { COUNTRIES_LIST } from "./countries-list.js";

/**
 * Looks a country up by its full English name, ignoring case, accents and surrounding spaces.
 *
 * "cote d'ivoire" finds Côte d'Ivoire. Names earlier releases used ("Turkey", "Czech Republic",
 * "Macedonia") still resolve, so a stored country name keeps working after a correction.
 *
 * @example getCountryByName("reunion")?.name // "Réunion"
 */
export function getCountryByName(name: string | null | undefined): Country | undefined {
  const folded = foldStringForComparison(String(name ?? "").trim());
  if (!folded) return undefined;
  const retiredNameCode = Object.hasOwn(RETIRED_COUNTRY_NAME_CODES, folded)
    ? RETIRED_COUNTRY_NAME_CODES[folded]
    : undefined;
  return COUNTRIES_LIST.find(
    (country) =>
      foldStringForComparison(country.name) === folded ||
      country.code === retiredNameCode,
  );
}
