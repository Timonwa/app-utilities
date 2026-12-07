import { describe, expect, it } from "vitest";
import { createSlugFromNameAndId, extractNameFromSlug } from "./index.js";

const UUID = "3f2504e0-4f89-11d3-9a0c-0305e82c3301";

describe("extractNameFromSlug", () => {
  it("returns everything before the last hyphen, with hyphens as spaces", () => {
    expect(extractNameFromSlug("summer-fete-a1b2")).toBe("summer fete");
  });

  it("round-trips the name part of createSlugFromNameAndId", () => {
    expect(extractNameFromSlug(createSlugFromNameAndId("Summer Fete", "a1b2"))).toBe(
      "summer fete",
    );
  });

  // The UUID's hyphens used to leak into the name ("summer fete 3f2504e0 4f89 11d3 9a0c").
  it("stops before a trailing UUID", () => {
    expect(extractNameFromSlug(`summer-fete-${UUID}`)).toBe("summer fete");
    expect(extractNameFromSlug(UUID)).toBe("");
  });

  it("URL-decodes the slug before splitting", () => {
    expect(extractNameFromSlug("caf%C3%A9%20night-x9")).toBe("café night");
  });

  it("reads a malformed escape as typed instead of throwing", () => {
    expect(extractNameFromSlug("100%-off-x9")).toBe("100% off");
  });

  it("returns an empty string when there is no name part", () => {
    expect(extractNameFromSlug("abc123")).toBe("");
    expect(extractNameFromSlug("")).toBe("");
    expect(extractNameFromSlug(null)).toBe("");
    expect(extractNameFromSlug(undefined)).toBe("");
  });
});
