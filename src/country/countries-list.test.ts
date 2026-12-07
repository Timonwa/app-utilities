import { describe, expect, it } from "vitest";
import { COUNTRIES_LIST } from "./index.js";

describe("COUNTRIES_LIST", () => {
  it("covers the world, sorted by name, with unique codes", () => {
    expect(COUNTRIES_LIST.length).toBeGreaterThanOrEqual(240);
    const codes = COUNTRIES_LIST.map((c) => c.code);
    expect(new Set(codes).size).toBe(codes.length);
    const names = COUNTRIES_LIST.map((c) => c.name);
    // Collator compare because of entries like "Åland Islands".
    expect(names.slice(0, 3)).toEqual(["Afghanistan", "Åland Islands", "Albania"]);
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

  it("every entry is complete", () => {
    for (const country of COUNTRIES_LIST) {
      expect(country.name).toBeTruthy();
      expect(country.flag).toBeTruthy();
      expect(country.code).toMatch(/^[A-Z]{2}$/);
      expect(country.dialCode).toMatch(/^\+\d+$/);
    }
  });
});
