import { PRIMARY_COUNTRY_CODE_BY_DIAL_CODE } from "./_shared.js";
import type { Country } from "./countries-list.js";
import { COUNTRIES_LIST } from "./countries-list.js";

/**
 * Looks a country up by its international dial code, with or without the `+`.
 *
 * A dial code several entries share returns the most populous of them: `+1` is the US,
 * `+7` Russia, `+44` the UK, `+47` Norway, `+358` Finland, `+262` Réunion, `+61` Australia.
 * Prefer the ISO code as the identifier and treat the dial code as display data.
 *
 * @example getCountryByDialCode("+234")?.code // "NG"
 * @example getCountryByDialCode("234")?.code // "NG"
 */
export function getCountryByDialCode(
  dialCode: string | null | undefined,
): Country | undefined {
  const raw = String(dialCode ?? "").trim();
  const normalized = raw.startsWith("+") ? raw : `+${raw}`;
  const primaryCode = Object.hasOwn(PRIMARY_COUNTRY_CODE_BY_DIAL_CODE, normalized)
    ? PRIMARY_COUNTRY_CODE_BY_DIAL_CODE[normalized]
    : undefined;
  return (
    COUNTRIES_LIST.find((country) => country.code === primaryCode) ??
    COUNTRIES_LIST.find((country) => country.dialCode === normalized)
  );
}
