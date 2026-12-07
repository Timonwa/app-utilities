import type { Country } from "./countries-list.js";
import { COUNTRIES_LIST } from "./countries-list.js";

/**
 * Looks a country up by its ISO 3166-1 alpha-2 code, ignoring case and surrounding spaces.
 *
 * Returns the frozen list entry, or `undefined` for an unknown code, `null` or `undefined`.
 *
 * @example getCountryByCode("ng")?.name // "Nigeria"
 */
export function getCountryByCode(code: string | null | undefined): Country | undefined {
  const normalized = String(code ?? "")
    .trim()
    .toUpperCase();
  return COUNTRIES_LIST.find((country) => country.code === normalized);
}
