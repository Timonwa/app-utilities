import { describe, expect, it } from "vitest";
import { createSlugFromNameAndId, extractIdFromSlug } from "./index.js";

const UUID = "3f2504e0-4f89-11d3-9a0c-0305e82c3301";

describe("extractIdFromSlug", () => {
  it("returns the segment after the last hyphen", () => {
    expect(extractIdFromSlug("summer-fete-a1b2")).toBe("a1b2");
  });

  it("round-trips ids created by createSlugFromNameAndId", () => {
    expect(extractIdFromSlug(createSlugFromNameAndId(" Summer  Fête! ", "a1b2"))).toBe(
      "a1b2",
    );
    expect(extractIdFromSlug(createSlugFromNameAndId("", "solo"))).toBe("solo");
  });

  it("returns a trailing UUID whole, in any case", () => {
    expect(extractIdFromSlug(`summer-fete-${UUID}`)).toBe(UUID);
    expect(extractIdFromSlug(UUID)).toBe(UUID);
    expect(extractIdFromSlug(`cafe-${UUID.toUpperCase()}`)).toBe(UUID.toUpperCase());
  });

  it("reads an almost-UUID by the last hyphen", () => {
    expect(extractIdFromSlug("summer-3f2504e0-4f89-11d3-9a0c-0305e82c330")).toBe(
      "0305e82c330",
    );
    expect(extractIdFromSlug("summerx3f2504e0-4f89-11d3-9a0c-0305e82c3301")).toBe(
      "0305e82c3301",
    );
  });

  it("URL-decodes the slug before splitting", () => {
    expect(extractIdFromSlug("caf%C3%A9-night-x9")).toBe("x9");
  });

  // decodeURIComponent threw URIError here, which a route turned into a 500.
  it("reads a malformed escape as typed instead of throwing", () => {
    expect(extractIdFromSlug("100%-off-x9")).toBe("x9");
    expect(extractIdFromSlug("sale-50%")).toBe("50%");
  });

  it("returns a hyphen-free slug whole", () => {
    expect(extractIdFromSlug("abc123")).toBe("abc123");
  });

  it("returns an empty string for an empty slug or trailing hyphen", () => {
    expect(extractIdFromSlug("")).toBe("");
    expect(extractIdFromSlug("name-")).toBe("");
  });

  it('reads null and undefined as empty, not as the text "null"', () => {
    expect(extractIdFromSlug(null)).toBe("");
    expect(extractIdFromSlug(undefined)).toBe("");
  });

  it("runs in linear time on a long hex run", () => {
    expect(extractIdFromSlug("0".repeat(200_000))).toHaveLength(200_000);
    expect(extractIdFromSlug("0-".repeat(100_000))).toBe("");
  });
});
