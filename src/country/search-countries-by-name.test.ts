import { afterEach, describe, expect, it, vi } from "vitest";
import { COUNTRIES_LIST, searchCountriesByName } from "./index.js";

// Spreading Intl copies nothing (its members are non-enumerable), so copy every own property.
function stubIntlWithout(...members: string[]): void {
  const intl = Object.defineProperties({}, Object.getOwnPropertyDescriptors(Intl));
  for (const member of members) Reflect.deleteProperty(intl, member);
  vi.stubGlobal("Intl", intl);
}

describe("searchCountriesByName", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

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

  it("matches the ISO long forms and common alternative names", () => {
    expect(searchCountriesByName("syrian").map((c) => c.code)).toEqual(["SY"]);
    expect(searchCountriesByName("malvinas").map((c) => c.code)).toEqual(["FK"]);
    expect(searchCountriesByName("burma").map((c) => c.code)).toEqual(["MM"]);
    expect(searchCountriesByName("virgin islands").map((c) => c.code)).toEqual([
      "VG",
      "VI",
    ]);
  });

  it("matches the name in the given locale as well as the English one", () => {
    expect(searchCountriesByName("deutsch", { locale: "de" }).map((c) => c.code)).toEqual(
      ["DE"],
    );
    expect(searchCountriesByName("german", { locale: "de" }).map((c) => c.code)).toEqual([
      "DE",
    ]);
    const japaneseName = new Intl.DisplayNames("ja", { type: "region" }).of("JP") ?? "";
    expect(
      searchCountriesByName(japaneseName, { locale: "ja" }).map((c) => c.code),
    ).toContain("JP");
    const hebrewName = new Intl.DisplayNames("he", { type: "region" }).of("IL") ?? "";
    expect(
      searchCountriesByName(hebrewName, { locale: "he" }).map((c) => c.code),
    ).toContain("IL");
  });

  it("returns the full list for an empty query with a locale", () => {
    expect(searchCountriesByName("", { locale: "de" })).toHaveLength(
      COUNTRIES_LIST.length,
    );
  });

  it("matches English only with an invalid locale or without Intl.DisplayNames", () => {
    expect(searchCountriesByName("deutsch", { locale: "not a locale!!" })).toEqual([]);
    expect(searchCountriesByName("deutsch", null)).toEqual([]);
    stubIntlWithout("DisplayNames");
    expect(searchCountriesByName("deutsch", { locale: "de" })).toEqual([]);
    expect(searchCountriesByName("german", { locale: "de" }).map((c) => c.code)).toEqual([
      "DE",
    ]);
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
