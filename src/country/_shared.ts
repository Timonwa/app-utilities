import { foldStringForComparison } from "../string/_shared.js";
import { COUNTRIES_LIST, type CountryCode } from "./countries-list.js";

// Names earlier releases shipped, plus common alternatives, folded like `foldStringForComparison`, so values stored under them still resolve.
export const RETIRED_COUNTRY_NAME_CODES: Readonly<Record<string, CountryCode>> = {
  "bolivia, plurinational state of bolivia": "BO",
  "bonaire, sint eustatius and saba": "BQ",
  "brunei darussalam": "BN",
  burma: "MM",
  "cabo verde": "CV",
  "congo, the democratic republic of the congo": "CD",
  "cote d'ivoire": "CI",
  "czech republic": "CZ",
  "east timor": "TL",
  "falkland islands (malvinas)": "FK",
  "holy see": "VA",
  "holy see (vatican city state)": "VA",
  "iran, islamic republic of persian gulf": "IR",
  "ivory coast": "CI",
  "korea, democratic people's republic of korea": "KP",
  "korea, republic of south korea": "KR",
  "libyan arab jamahiriya": "LY",
  macedonia: "MK",
  "micronesia, federated states of micronesia": "FM",
  "palestinian territory, occupied": "PS",
  pitcairn: "PN",
  reunion: "RE",
  "saint barthelemy": "BL",
  "sao tome and principe": "ST",
  swaziland: "SZ",
  "syrian arab republic": "SY",
  "tanzania, united republic of tanzania": "TZ",
  turkey: "TR",
  "venezuela, bolivarian republic of venezuela": "VE",
  "virgin islands, british": "VG",
  "virgin islands, u.s.": "VI",
};

// The country most callers mean by a dial code several list entries share, by population.
export const PRIMARY_COUNTRY_CODE_BY_DIAL_CODE: Readonly<Record<string, CountryCode>> = {
  "+1": "US",
  "+7": "RU",
  "+44": "GB",
  "+47": "NO",
  "+61": "AU",
  "+64": "NZ",
  "+212": "MA",
  "+262": "RE",
  "+358": "FI",
  "+500": "FK",
  "+590": "GP",
  "+599": "CW",
  "+672": "NF",
};

/**
 * Region display names for `locale` (the runtime's when omitted), or `undefined` where
 * `Intl.DisplayNames` is missing (React Native's Hermes) or the locale is invalid.
 */
export function createRegionDisplayNames(
  locale: string | undefined,
): Intl.DisplayNames | undefined {
  if (typeof Intl.DisplayNames !== "function") return undefined;
  try {
    return new Intl.DisplayNames(locale, { type: "region", fallback: "none" });
  } catch {
    return undefined;
  }
}

/** The region's name, or `undefined` when `displayNames` has none or throws. */
export function readRegionDisplayName(
  displayNames: Intl.DisplayNames,
  code: string,
): string | undefined {
  try {
    return displayNames.of(code);
  } catch {
    return undefined;
  }
}

// Built per locale on first use, not at import; keyed by the resolved locale so arbitrary tags can't grow it without bound.
let foldedLocalizedNamesByLocale: Map<string, readonly string[]> | undefined;

/**
 * Every `COUNTRIES_LIST` name in `locale`, folded like `foldStringForComparison` and in list
 * order, or `undefined` without a locale or a working `Intl.DisplayNames`.
 */
export function getFoldedLocalizedCountryNames(
  locale: string | null | undefined,
): readonly string[] | undefined {
  if (!locale) return undefined;
  const displayNames = createRegionDisplayNames(locale);
  if (!displayNames) return undefined;
  const resolvedLocale = displayNames.resolvedOptions().locale;
  foldedLocalizedNamesByLocale ??= new Map();
  let names = foldedLocalizedNamesByLocale.get(resolvedLocale);
  if (!names) {
    names = COUNTRIES_LIST.map((country) =>
      foldStringForComparison(readRegionDisplayName(displayNames, country.code)),
    );
    foldedLocalizedNamesByLocale.set(resolvedLocale, names);
  }
  return names;
}
