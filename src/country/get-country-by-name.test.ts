import { afterEach, describe, expect, it, vi } from "vitest";
import { getCountryByName, searchCountriesByName } from "./index.js";

// Spreading Intl copies nothing (its members are non-enumerable), so copy every own property.
function stubIntlWithout(...members: string[]): void {
  const intl = Object.defineProperties({}, Object.getOwnPropertyDescriptors(Intl));
  for (const member of members) Reflect.deleteProperty(intl, member);
  vi.stubGlobal("Intl", intl);
}

describe("name lookups", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("searches by substring, exact-matches by full name", () => {
    expect(searchCountriesByName("guinea").length).toBeGreaterThanOrEqual(4);
    expect(getCountryByName(" NIGERIA ")?.code).toBe("NG");
    expect(getCountryByName("nige")).toBeUndefined();
  });

  it("matches accented names exactly", () => {
    expect(getCountryByName("åland islands")?.code).toBe("AX");
  });

  it("returns undefined for empty input", () => {
    expect(getCountryByName("")).toBeUndefined();
    expect(getCountryByName(null)).toBeUndefined();
    expect(getCountryByName(undefined)).toBeUndefined();
  });

  it("finds countries by their current names", () => {
    expect(getCountryByName("Türkiye")?.code).toBe("TR");
    expect(getCountryByName("south korea")?.code).toBe("KR");
    expect(getCountryByName("Iran")?.code).toBe("IR");
    expect(getCountryByName("Czechia")?.code).toBe("CZ");
  });

  // Values stored before the names were corrected must keep resolving.
  it("still resolves the names earlier releases shipped", () => {
    expect(getCountryByName("Turkey")?.code).toBe("TR");
    expect(getCountryByName("Czech Republic")?.code).toBe("CZ");
    expect(getCountryByName("Macedonia")?.code).toBe("MK");
    expect(getCountryByName("Libyan Arab Jamahiriya")?.code).toBe("LY");
    expect(getCountryByName("Korea, Republic of South Korea")?.code).toBe("KR");
    expect(getCountryByName("Iran, Islamic Republic of Persian Gulf")?.code).toBe("IR");
    expect(getCountryByName("heard island and mcdonald islands")?.code).toBe("HM");
  });

  it("does not resolve prototype keys", () => {
    expect(getCountryByName("__proto__")).toBeUndefined();
    expect(getCountryByName("constructor")).toBeUndefined();
  });

  // Exact lookups compared lower-cased text, so a name typed without its accents found nothing.
  it("ignores accents in the query and the names", () => {
    expect(getCountryByName("aland islands")?.code).toBe("AX");
    expect(getCountryByName("Turkiye")?.code).toBe("TR");
    expect(getCountryByName("Réunion")?.code).toBe("RE");
    expect(getCountryByName("SÃO TOMÉ AND PRÍNCIPE")?.code).toBe("ST");
    expect(getCountryByName("Côte d’Ivoire")?.code).toBe("CI");
  });

  it("finds the countries that used to carry ISO's long forms by their short names", () => {
    expect(getCountryByName("Syria")?.code).toBe("SY");
    expect(getCountryByName("Brunei")?.code).toBe("BN");
    expect(getCountryByName("Vatican City")?.code).toBe("VA");
    expect(getCountryByName("British Virgin Islands")?.code).toBe("VG");
    expect(getCountryByName("u.s. virgin islands")?.code).toBe("VI");
    expect(getCountryByName("Falkland Islands")?.code).toBe("FK");
    expect(getCountryByName("Caribbean Netherlands")?.code).toBe("BQ");
    expect(getCountryByName("Pitcairn Islands")?.code).toBe("PN");
  });

  it("still resolves the ISO long forms earlier releases shipped", () => {
    expect(getCountryByName("Syrian Arab Republic")?.code).toBe("SY");
    expect(getCountryByName("Brunei Darussalam")?.code).toBe("BN");
    expect(getCountryByName("Holy See (Vatican City State)")?.code).toBe("VA");
    expect(getCountryByName("Virgin Islands, British")?.code).toBe("VG");
    expect(getCountryByName("Virgin Islands, U.S.")?.code).toBe("VI");
    expect(getCountryByName("Falkland Islands (Malvinas)")?.code).toBe("FK");
    expect(getCountryByName("Bonaire, Sint Eustatius and Saba")?.code).toBe("BQ");
    expect(getCountryByName("Pitcairn")?.code).toBe("PN");
  });

  it("resolves common alternative names", () => {
    expect(getCountryByName("Cabo Verde")?.code).toBe("CV");
    expect(getCountryByName("Burma")?.code).toBe("MM");
    expect(getCountryByName("Ivory Coast")?.code).toBe("CI");
    expect(getCountryByName("Holy See")?.code).toBe("VA");
    expect(getCountryByName("East Timor")?.code).toBe("TL");
    expect(getCountryByName("Swaziland")?.code).toBe("SZ");
  });

  // Names were English-only, so "Deutschland" found nothing.
  it("matches the name in the given locale as well as the English one", () => {
    expect(getCountryByName("Deutschland", { locale: "de" })?.code).toBe("DE");
    expect(getCountryByName("deutschland", { locale: "de-AT" })?.code).toBe("DE");
    expect(getCountryByName("Germany", { locale: "de" })?.code).toBe("DE");
    expect(getCountryByName("Turkey", { locale: "de" })?.code).toBe("TR");
    const regionNames = (locale: string) =>
      new Intl.DisplayNames(locale, { type: "region" });
    expect(getCountryByName(regionNames("ja").of("JP"), { locale: "ja" })?.code).toBe(
      "JP",
    );
    expect(getCountryByName(regionNames("ar").of("EG"), { locale: "ar" })?.code).toBe(
      "EG",
    );
    expect(getCountryByName(regionNames("tr").of("TR"), { locale: "tr" })?.code).toBe(
      "TR",
    );
    expect(getCountryByName(regionNames("fr").of("CI"), { locale: "fr" })?.code).toBe(
      "CI",
    );
  });

  it("folds accents and case in a localized name", () => {
    const frenchName = new Intl.DisplayNames("fr", { type: "region" }).of("SN") ?? "";
    const folded = frenchName.normalize("NFKD").replace(/\p{M}/gu, "").toUpperCase();
    expect(getCountryByName(folded, { locale: "fr" })?.code).toBe("SN");
  });

  it("matches English only without a locale, with an invalid one, or without Intl.DisplayNames", () => {
    expect(getCountryByName("Deutschland")).toBeUndefined();
    expect(getCountryByName("Deutschland", null)).toBeUndefined();
    expect(getCountryByName("Deutschland", { locale: "not a locale!!" })).toBeUndefined();
    expect(getCountryByName("Germany", { locale: "not a locale!!" })?.code).toBe("DE");
    stubIntlWithout("DisplayNames");
    expect(getCountryByName("Deutschland", { locale: "de" })).toBeUndefined();
    expect(getCountryByName("Germany", { locale: "de" })?.code).toBe("DE");
  });

  it("does not resolve prototype keys with a locale", () => {
    expect(getCountryByName("__proto__", { locale: "de" })).toBeUndefined();
    expect(getCountryByName("constructor", { locale: "de" })).toBeUndefined();
  });

  it("still resolves the unaccented names earlier releases shipped", () => {
    expect(getCountryByName("Cote d'Ivoire")?.code).toBe("CI");
    expect(getCountryByName("Reunion")?.code).toBe("RE");
    expect(getCountryByName("Saint Barthelemy")?.code).toBe("BL");
    expect(getCountryByName("Sao Tome and Principe")?.code).toBe("ST");
  });
});
