import { createRegionDisplayNames, readRegionDisplayName } from "./_shared.js";
import { getCountryByCode } from "./get-country-by-code.js";

export interface GetCountryDisplayNameOptions {
  /** Defaults to the runtime's; English if invalid or without Intl.DisplayNames. */
  locale?: string;
}

/**
 * A country's name in the user's language, via `Intl.DisplayNames`: "DE" is "Deutschland" in German.
 *
 * The code is read like `getCountryByCode`, so an unknown code, `null` or `undefined` returns
 * `undefined`. `locale` defaults to the runtime's. Where `Intl.DisplayNames` is missing (React
 * Native's Hermes), the locale is invalid or it has no name, the list's English name is returned.
 *
 * @example getCountryDisplayName("DE", { locale: "de" }) // "Deutschland"
 */
export function getCountryDisplayName(
  code: string | null | undefined,
  options: GetCountryDisplayNameOptions | null = {},
): string | undefined {
  const country = getCountryByCode(code);
  if (!country) return undefined;
  const displayNames = createRegionDisplayNames(options?.locale);
  return (
    (displayNames && readRegionDisplayName(displayNames, country.code)) || country.name
  );
}
