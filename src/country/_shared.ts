import type { CountryCode } from "./countries-list.js";

// Names earlier releases shipped, lowercased, so values stored under them still resolve.
export const RETIRED_COUNTRY_NAME_CODES: Readonly<Record<string, CountryCode>> = {
  "bolivia, plurinational state of bolivia": "BO",
  "congo, the democratic republic of the congo": "CD",
  "czech republic": "CZ",
  "iran, islamic republic of persian gulf": "IR",
  "korea, democratic people's republic of korea": "KP",
  "korea, republic of south korea": "KR",
  "libyan arab jamahiriya": "LY",
  macedonia: "MK",
  "micronesia, federated states of micronesia": "FM",
  "palestinian territory, occupied": "PS",
  "tanzania, united republic of tanzania": "TZ",
  turkey: "TR",
  "venezuela, bolivarian republic of venezuela": "VE",
};
