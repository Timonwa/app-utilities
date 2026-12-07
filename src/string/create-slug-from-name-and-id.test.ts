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
});
