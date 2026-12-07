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
    expect(extractNameFromSlug(UUID)).toBeUndefined();
  });

  it("URL-decodes the name part", () => {
    expect(extractNameFromSlug("caf%C3%A9%20night-x9")).toBe("café night");
  });

  it("reads a malformed escape as typed instead of throwing", () => {
    expect(extractNameFromSlug("100%-off-x9")).toBe("100% off");
  });

  // An `extract*` returns undefined for "not there"; it returned "".
  it("returns undefined when there is no name part", () => {
    expect(extractNameFromSlug("abc123")).toBeUndefined();
    expect(extractNameFromSlug("-abc123")).toBeUndefined();
    expect(extractNameFromSlug("")).toBeUndefined();
    expect(extractNameFromSlug(null)).toBeUndefined();
    expect(extractNameFromSlug(undefined)).toBeUndefined();
  });

  it("stops before a percent-encoded id", () => {
    expect(extractNameFromSlug("summer-fete-a%2Fb")).toBe("summer fete");
  });
});
