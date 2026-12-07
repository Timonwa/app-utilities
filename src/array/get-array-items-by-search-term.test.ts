import { describe, expect, it } from "vitest";
import { getArrayItemsBySearchTerm } from "./index.js";

describe("getArrayItemsBySearchTerm", () => {
  const people = [{ name: "Alice" }, { name: "Bob" }];

  it("matches case-insensitively on the given fields", () => {
    expect(getArrayItemsBySearchTerm(people, "ali", { fields: ["name"] })).toEqual([
      { name: "Alice" },
    ]);
  });

  it("returns everything for an empty term, so an untouched search box shows the list", () => {
    expect(getArrayItemsBySearchTerm(people, "   ", { fields: ["name"] })).toEqual(
      people,
    );
  });

  it("returns nothing when there are no fields to search", () => {
    expect(getArrayItemsBySearchTerm(people, "ali", { fields: [] })).toEqual([]);
  });

  it("matches when any of the fields contains the term, reading numbers as text", () => {
    const events = [
      { title: "Launch", year: 2026 },
      { title: "Recap", year: 2025 },
    ];
    expect(
      getArrayItemsBySearchTerm(events, "2026", { fields: ["title", "year"] }),
    ).toEqual([{ title: "Launch", year: 2026 }]);
    expect(
      getArrayItemsBySearchTerm(events, "cap", { fields: ["title", "year"] }),
    ).toEqual([{ title: "Recap", year: 2025 }]);
  });

  // Only case was folded, so a user typing without accents found nothing.
  it("ignores accents on either side", () => {
    const places = [{ name: "Curaçao" }, { name: "İstanbul" }, { name: "Cafe" }];
    expect(getArrayItemsBySearchTerm(places, "curacao", { fields: ["name"] })).toEqual([
      { name: "Curaçao" },
    ]);
    expect(getArrayItemsBySearchTerm(places, "istanbul", { fields: ["name"] })).toEqual([
      { name: "İstanbul" },
    ]);
    expect(getArrayItemsBySearchTerm(places, "CAFÉ", { fields: ["name"] })).toEqual([
      { name: "Cafe" },
    ]);
  });

  it("reads null and undefined as empty", () => {
    expect(getArrayItemsBySearchTerm(people, null, { fields: ["name"] })).toEqual(people);
    expect(getArrayItemsBySearchTerm(people, "ali", { fields: [] })).toEqual([]);
    // @ts-expect-error -- a JavaScript caller can pass null options
    expect(getArrayItemsBySearchTerm(people, "ali", null)).toEqual([]);
    expect(getArrayItemsBySearchTerm(null, "ali", { fields: ["name"] })).toEqual([]);
  });

  // Objects matched as "[object Object]" and inherited keys were read through the prototype.
  it("searches only own string and number values", () => {
    const rows: Array<Record<string, unknown>> = [
      { name: "Ada", tags: { label: "object" }, isActive: true },
      { name: "Ben", tags: ["admin"], when: new Date(2026, 0, 1) },
    ];
    const fields = ["tags", "isActive", "when", "constructor", "toString"];
    expect(getArrayItemsBySearchTerm(rows, "object", { fields })).toEqual([]);
    expect(getArrayItemsBySearchTerm(rows, "true", { fields })).toEqual([]);
    expect(getArrayItemsBySearchTerm(rows, "admin", { fields })).toEqual([]);
    expect(getArrayItemsBySearchTerm(rows, "function", { fields })).toEqual([]);
    expect(getArrayItemsBySearchTerm(rows, "2026", { fields })).toEqual([]);
    expect(getArrayItemsBySearchTerm(rows, "ben", { fields: ["name"] })).toEqual([
      rows[1],
    ]);
  });

  it("matches a typographic apostrophe against a typed one", () => {
    const places = [{ name: "Côte d'Ivoire" }];
    expect(getArrayItemsBySearchTerm(places, "cote d’", { fields: ["name"] })).toEqual(
      places,
    );
  });
});
