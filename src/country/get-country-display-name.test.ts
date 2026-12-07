import { afterEach, describe, expect, it, vi } from "vitest";
import { getCountryDisplayName } from "./index.js";

// Spreading Intl copies nothing (its members are non-enumerable), so copy every own property.
function stubIntlWithout(...members: string[]): void {
  const intl = Object.defineProperties({}, Object.getOwnPropertyDescriptors(Intl));
  for (const member of members) Reflect.deleteProperty(intl, member);
  vi.stubGlobal("Intl", intl);
}

function getRegionName(locale: string | undefined, code: string): string | undefined {
  return new Intl.DisplayNames(locale, { type: "region" }).of(code);
}

describe("getCountryDisplayName", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("names the country in the given locale", () => {
    expect(getCountryDisplayName("DE", { locale: "de" })).toBe("Deutschland");
    expect(getCountryDisplayName("DE", { locale: "en" })).toBe("Germany");
    expect(getCountryDisplayName("JP", { locale: "ja" })).toBe(getRegionName("ja", "JP"));
    expect(getCountryDisplayName("EG", { locale: "ar" })).toBe(getRegionName("ar", "EG"));
    expect(getCountryDisplayName("TR", { locale: "tr" })).toBe(getRegionName("tr", "TR"));
    expect(getCountryDisplayName("XK", { locale: "de" })).toBe(getRegionName("de", "XK"));
  });

  it("reads the code like getCountryByCode", () => {
    expect(getCountryDisplayName(" de ", { locale: "de" })).toBe("Deutschland");
  });

  it("defaults to the runtime's locale", () => {
    expect(getCountryDisplayName("DE")).toBe(getRegionName(undefined, "DE"));
    expect(getCountryDisplayName("DE", null)).toBe(getRegionName(undefined, "DE"));
  });

  it("returns undefined for an unknown or missing code", () => {
    expect(getCountryDisplayName("ZZ", { locale: "de" })).toBeUndefined();
    expect(getCountryDisplayName("", { locale: "de" })).toBeUndefined();
    expect(getCountryDisplayName(null, { locale: "de" })).toBeUndefined();
    expect(getCountryDisplayName(undefined)).toBeUndefined();
    expect(getCountryDisplayName("__proto__", { locale: "de" })).toBeUndefined();
  });

  it("falls back to the English list name for an invalid locale", () => {
    expect(getCountryDisplayName("DE", { locale: "not a locale!!" })).toBe("Germany");
    expect(getCountryDisplayName("CI", { locale: "not a locale!!" })).toBe(
      "Côte d'Ivoire",
    );
  });

  // React Native's Hermes ships no Intl.DisplayNames.
  it("falls back to the English list name where Intl.DisplayNames is missing", () => {
    stubIntlWithout("DisplayNames");
    expect(getCountryDisplayName("DE", { locale: "de" })).toBe("Germany");
    expect(getCountryDisplayName("SY", { locale: "ar" })).toBe("Syria");
  });

  it("falls back to the English list name when Intl.DisplayNames throws", () => {
    const intl = Object.defineProperties({}, Object.getOwnPropertyDescriptors(Intl));
    Reflect.set(
      intl,
      "DisplayNames",
      class {
        of(): never {
          throw new RangeError("unsupported");
        }
      },
    );
    vi.stubGlobal("Intl", intl);
    expect(getCountryDisplayName("DE", { locale: "de" })).toBe("Germany");
  });
});
