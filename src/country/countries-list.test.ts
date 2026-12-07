import { describe, expect, it } from "vitest";
import { COUNTRIES_LIST } from "./index.js";

describe("COUNTRIES_LIST", () => {
  it("holds 250 entries with unique codes", () => {
    expect(COUNTRIES_LIST).toHaveLength(250);
    const codes = COUNTRIES_LIST.map((c) => c.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  // Only the first entries were checked, so Rwanda sat before Reunion and Eswatini after Svalbard.
  it("is sorted by English name from first to last", () => {
    const names = COUNTRIES_LIST.map((c) => c.name);
    // A collator, not code-unit order, because of entries like "Åland Islands".
    expect(names).toEqual([...names].sort(new Intl.Collator("en").compare));
    expect(names.slice(0, 3)).toEqual(["Afghanistan", "Åland Islands", "Albania"]);
  });

  it("includes the US Minor Outlying Islands and Western Sahara", () => {
    const byCode = new Map(COUNTRIES_LIST.map((c) => [c.code, c]));
    expect(byCode.get("UM")).toEqual({
      name: "United States Minor Outlying Islands",
      flag: "\u{1F1FA}\u{1F1F2}",
      code: "UM",
      dialCode: "+1",
    });
    expect(byCode.get("EH")).toEqual({
      name: "Western Sahara",
      flag: "\u{1F1EA}\u{1F1ED}",
      code: "EH",
      dialCode: "+212",
    });
  });

  it("gives every entry the flag its code spells in regional indicators", () => {
    for (const country of COUNTRIES_LIST) {
      const flag = String.fromCodePoint(
        ...[...country.code].map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65),
      );
      expect(country.flag, country.code).toBe(flag);
    }
  });

  // Earlier releases shipped garbled names ("Iran, Islamic Republic of Persian Gulf") and retired ones ("Turkey").
  it("uses current English names", () => {
    const nameByCode = new Map(COUNTRIES_LIST.map((c) => [c.code, c.name]));
    expect(nameByCode.get("BO")).toBe("Bolivia");
    expect(nameByCode.get("CD")).toBe("Democratic Republic of the Congo");
    expect(nameByCode.get("CZ")).toBe("Czechia");
    expect(nameByCode.get("FM")).toBe("Micronesia");
    expect(nameByCode.get("HM")).toBe("Heard Island and McDonald Islands");
    expect(nameByCode.get("IR")).toBe("Iran");
    expect(nameByCode.get("KP")).toBe("North Korea");
    expect(nameByCode.get("KR")).toBe("South Korea");
    expect(nameByCode.get("LY")).toBe("Libya");
    expect(nameByCode.get("MK")).toBe("North Macedonia");
    expect(nameByCode.get("PS")).toBe("Palestinian Territories");
    expect(nameByCode.get("SH")).toBe("Saint Helena, Ascension and Tristan da Cunha");
    expect(nameByCode.get("TR")).toBe("Türkiye");
    expect(nameByCode.get("TZ")).toBe("Tanzania");
    expect(nameByCode.get("VE")).toBe("Venezuela");
  });

  // These kept ISO's long forms, so getCountryByName("Syria") found nothing.
  it("uses CLDR's English name where the list used ISO's long form", () => {
    const nameByCode = new Map(COUNTRIES_LIST.map((c) => [c.code, c.name]));
    const regionNames = new Intl.DisplayNames("en", { type: "region" });
    for (const code of ["SY", "BN", "VA", "VG", "VI", "FK", "BQ", "PN"] as const) {
      expect(nameByCode.get(code), code).toBe(regionNames.of(code));
    }
    expect(nameByCode.get("SY")).toBe("Syria");
    expect(nameByCode.get("VI")).toBe("U.S. Virgin Islands");
  });

  it("every entry is complete", () => {
    for (const country of COUNTRIES_LIST) {
      expect(country.name).toBeTruthy();
      expect(country.flag).toBeTruthy();
      expect(country.code).toMatch(/^[A-Z]{2}$/);
      expect(country.dialCode).toMatch(/^\+\d+$/);
    }
  });

  // A caller mutating a lookup result changed the shared list for every later request.
  it("is frozen, list and entries alike", () => {
    expect(Object.isFrozen(COUNTRIES_LIST)).toBe(true);
    expect(COUNTRIES_LIST.every((country) => Object.isFrozen(country))).toBe(true);
    const nigeria = COUNTRIES_LIST.find((country) => country.code === "NG");
    expect(() => {
      Reflect.set(nigeria ?? {}, "name", "Changed");
    }).not.toThrow();
    expect(nigeria?.name).toBe("Nigeria");
  });

  // The accents were dropped while search couldn't fold them; CLDR's English names keep them.
  it("spells names with the accents CLDR's English names use", () => {
    const nameByCode = new Map(COUNTRIES_LIST.map((c) => [c.code, c.name]));
    expect(nameByCode.get("CI")).toBe("Côte d'Ivoire");
    expect(nameByCode.get("RE")).toBe("Réunion");
    expect(nameByCode.get("BL")).toBe("Saint Barthélemy");
    expect(nameByCode.get("ST")).toBe("São Tomé and Príncipe");
    const regionNames = new Intl.DisplayNames("en", { type: "region" });
    const fold = (text: string): string => text.normalize("NFKD").replace(/\p{M}/gu, "");
    for (const country of COUNTRIES_LIST) {
      const cldrName = regionNames.of(country.code) ?? "";
      if (cldrName !== fold(cldrName)) {
        // CLDR's own name can differ in style ("St.", "&", a curly apostrophe), never in accents.
        expect(fold(country.name), country.code).not.toBe(country.name);
      }
    }
  });
});
