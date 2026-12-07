import { describe, expect, it } from "vitest";
import {
  createSlugFromNameAndId,
  extractIdFromSlug,
  extractNameFromSlug,
} from "./index.js";

const UUID = "3f2504e0-4f89-11d3-9a0c-0305e82c3301";

describe("slug round trip", () => {
  it("strips accents and punctuation without leaving stray hyphens", () => {
    expect(createSlugFromNameAndId(" Summer  Fête! ", "a1b2")).toBe("summer-fete-a1b2");
  });

  it("drops every combining mark, not only the basic diacritics block", () => {
    expect(createSlugFromNameAndId("Fe\u1DC0te", "a1b2")).toBe("fete-a1b2");
  });

  it("recovers the id and the name", () => {
    const slug = createSlugFromNameAndId("Summer Fete", "a1b2");
    expect(extractIdFromSlug(slug)).toBe("a1b2");
    expect(extractNameFromSlug(slug)).toBe("summer fete");
  });

  // The UUID's own hyphens used to be read as the separator, so only "0305e82c3301" came back.
  it("recovers a UUID id whole, keeping the slug format unchanged", () => {
    const slug = createSlugFromNameAndId("Summer Fete", UUID);
    expect(slug).toBe(`summer-fete-${UUID}`);
    expect(extractIdFromSlug(slug)).toBe(UUID);
    expect(extractNameFromSlug(slug)).toBe("summer fete");
  });

  it("falls back to the bare id when the name has nothing usable", () => {
    expect(createSlugFromNameAndId("!!!", "a1b2")).toBe("a1b2");
    expect(extractIdFromSlug(createSlugFromNameAndId("!!!", UUID))).toBe(UUID);
  });

  // A missing id was written into the URL as "x-undefined" or "x-null".
  it("gives the bare id for a null or undefined name", () => {
    expect(createSlugFromNameAndId(null, "a1b2")).toBe("a1b2");
    expect(createSlugFromNameAndId(undefined, UUID)).toBe(UUID);
  });

  // "hello-world" came back, and extractIdFromSlug then read "world" as the id.
  it("returns an empty string for a missing or empty id, so no id is ever misread", () => {
    expect(createSlugFromNameAndId("Hello World", "")).toBe("");
    expect(createSlugFromNameAndId("Summer Fete", null)).toBe("");
    expect(createSlugFromNameAndId("x", undefined)).toBe("");
    expect(createSlugFromNameAndId("", "")).toBe("");
    expect(createSlugFromNameAndId(undefined, undefined)).toBe("");
    expect(extractIdFromSlug(createSlugFromNameAndId("Hello World", ""))).toBeUndefined();
  });

  // The name had its own weaker folding, so "Straße" became "stra-e" and "Don't" "don-t".
  it("slugifies the name exactly like createSlugFromString", () => {
    expect(createSlugFromNameAndId("Straße", "a1")).toBe("strasse-a1");
    expect(createSlugFromNameAndId("Don't Stop", "a1")).toBe("dont-stop-a1");
    expect(createSlugFromNameAndId("Øresund Bridge", "a1")).toBe("oresund-bridge-a1");
  });

  // The id went in raw, so a "/" or "?" in it broke the route.
  it("percent-encodes the id and round-trips alphanumeric ids and UUIDs", () => {
    expect(createSlugFromNameAndId("Summer Fête!", "a1b2")).toBe("summer-fete-a1b2");
    expect(createSlugFromNameAndId("x", "a/b?c")).toBe("x-a%2Fb%3Fc");
    for (const id of ["a1b2", "Xk9fQ2LmP0aB7cD3eF4g", UUID, "a/b?c#d", "café", "100%"]) {
      const slug = createSlugFromNameAndId("Summer Fete", id);
      expect(extractIdFromSlug(slug), id).toBe(id);
      expect(extractNameFromSlug(slug), id).toBe("summer fete");
    }
  });

  it("runs in linear time on long punctuation and hyphen runs", () => {
    expect(createSlugFromNameAndId("!".repeat(200_000), "a1")).toBe("a1");
    expect(createSlugFromNameAndId(`a${"-".repeat(200_000)}b`, "a1")).toBe("a-b-a1");
  });

  // Documented limit: hyphens are left as they are, so only a UUID id may contain one.
  it("cuts a non-UUID id containing a hyphen at its last hyphen", () => {
    const slug = createSlugFromNameAndId("Summer Fete", "a1-b2");
    expect(slug).toBe("summer-fete-a1-b2");
    expect(extractIdFromSlug(slug)).toBe("b2");
  });
});
