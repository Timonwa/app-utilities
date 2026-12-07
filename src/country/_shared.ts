import type { CountryCode } from "./countries-list.js";

// Names earlier releases shipped, folded like `foldStringForComparison`, so values stored under them still resolve.
export const RETIRED_COUNTRY_NAME_CODES: Readonly<Record<string, CountryCode>> = {
  "bolivia, plurinational state of bolivia": "BO",
  "congo, the democratic republic of the congo": "CD",
  "cote d'ivoire": "CI",
  "czech republic": "CZ",
  "iran, islamic republic of persian gulf": "IR",
  "korea, democratic people's republic of korea": "KP",
  "korea, republic of south korea": "KR",
  "libyan arab jamahiriya": "LY",
  macedonia: "MK",
  "micronesia, federated states of micronesia": "FM",
  "palestinian territory, occupied": "PS",
  reunion: "RE",
  "saint barthelemy": "BL",
  "sao tome and principe": "ST",
  "tanzania, united republic of tanzania": "TZ",
  turkey: "TR",
  "venezuela, bolivarian republic of venezuela": "VE",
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
