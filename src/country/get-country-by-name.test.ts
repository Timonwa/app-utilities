import { describe, expect, it } from "vitest";
import { getCountryByName, searchCountriesByName } from "./index.js";

describe("name lookups", () => {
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

  it("still resolves the unaccented names earlier releases shipped", () => {
    expect(getCountryByName("Cote d'Ivoire")?.code).toBe("CI");
    expect(getCountryByName("Reunion")?.code).toBe("RE");
    expect(getCountryByName("Saint Barthelemy")?.code).toBe("BL");
    expect(getCountryByName("Sao Tome and Principe")?.code).toBe("ST");
  });
});
