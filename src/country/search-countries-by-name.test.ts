import { describe, expect, it } from "vitest";
import { COUNTRIES_LIST, searchCountriesByName } from "./index.js";

describe("searchCountriesByName", () => {
  it("returns the full list for an empty query", () => {
    expect(searchCountriesByName("")).toHaveLength(COUNTRIES_LIST.length);
  });

  it("matches case-insensitively anywhere in the name", () => {
    const names = searchCountriesByName("SOUTH").map((c) => c.name);
    expect(names).toContain("South Africa");
    expect(names).toContain("South Sudan");
  });

  it("trims the query and returns a fresh array", () => {
    expect(searchCountriesByName("  nigeria  ")).toHaveLength(1);
    // The empty-query result must be a copy, not the module's own list.
    expect(searchCountriesByName("")).not.toBe(COUNTRIES_LIST);
  });

  it("matches the names earlier releases shipped", () => {
    expect(searchCountriesByName("turkey").map((c) => c.code)).toEqual(["TR"]);
    // Accents fold, so "türk" also finds Turkmenistan and Turks and Caicos Islands.
    expect(searchCountriesByName("türk").map((c) => c.code)).toEqual(["TR", "TM", "TC"]);
    expect(searchCountriesByName("czech").map((c) => c.code)).toEqual(["CZ"]);
  });

  // Only case was folded, so a query typed without accents found nothing.
  it("ignores accents in the query and the names", () => {
    expect(searchCountriesByName("curacao").map((c) => c.code)).toEqual(["CW"]);
    expect(searchCountriesByName("Côte").map((c) => c.code)).toEqual(["CI"]);
    expect(searchCountriesByName("cote d’").map((c) => c.code)).toEqual(["CI"]);
    expect(searchCountriesByName("principe").map((c) => c.code)).toEqual(["ST"]);
    expect(searchCountriesByName("Réu").map((c) => c.code)).toEqual(["RE"]);
    expect(searchCountriesByName("ÅLAND").map((c) => c.code)).toEqual(["AX", "NZ"]);
    expect(searchCountriesByName("Curaçao").map((c) => c.code)).toEqual(["CW"]);
  });

  it("reads null and undefined as an empty query", () => {
    expect(searchCountriesByName(null)).toHaveLength(COUNTRIES_LIST.length);
    expect(searchCountriesByName(undefined)).toHaveLength(COUNTRIES_LIST.length);
  });

  it("returns an empty list for no matches", () => {
    expect(searchCountriesByName("atlantis")).toEqual([]);
  });

  it("returns the frozen list entries", () => {
    expect(searchCountriesByName("nigeria").every((c) => Object.isFrozen(c))).toBe(true);
  });
});
