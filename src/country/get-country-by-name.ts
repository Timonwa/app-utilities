import { foldStringForComparison } from "../string/_shared.js";
import { getFoldedLocalizedCountryNames, RETIRED_COUNTRY_NAME_CODES } from "./_shared.js";
import type { Country } from "./countries-list.js";
import { COUNTRIES_LIST } from "./countries-list.js";

export interface GetCountryByNameOptions {
  /** Also matches names in this language, such as "de"; English names always match. */
  locale?: string;
}

/**
 * Looks a country up by its full name, ignoring case, accents and surrounding spaces.
 *
 * Matches the English name ("cote d'ivoire" finds Côte d'Ivoire), names earlier releases used
 * ("Turkey", "Syrian Arab Republic") and common alternatives ("Burma", "Cabo Verde"). With
 * `locale` it also matches the `Intl.DisplayNames` name in that language ("Deutschland" for
 * `"de"`); where `Intl.DisplayNames` is missing (Hermes) or the locale is invalid, English only.
 *
 * @example getCountryByName("reunion")?.name // "Réunion"
 */
export function getCountryByName(
  name: string | null | undefined,
  options: GetCountryByNameOptions | null = {},
): Country | undefined {
  const folded = foldStringForComparison(String(name ?? "").trim());
  if (!folded) return undefined;
  const retiredNameCode = Object.hasOwn(RETIRED_COUNTRY_NAME_CODES, folded)
    ? RETIRED_COUNTRY_NAME_CODES[folded]
    : undefined;
  const localizedNames = getFoldedLocalizedCountryNames(options?.locale);
  return COUNTRIES_LIST.find(
    (country, index) =>
      foldStringForComparison(country.name) === folded ||
      country.code === retiredNameCode ||
      localizedNames?.[index] === folded,
  );
}
