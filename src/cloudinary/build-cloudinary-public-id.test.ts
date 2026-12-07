import { describe, expect, it } from "vitest";
import { buildCloudinaryPublicId, extractPublicIdFromCloudinaryUrl } from "./index.js";

describe("buildCloudinaryPublicId", () => {
  it("joins segments and drops empties", () => {
    expect(buildCloudinaryPublicId(["events", "ev_1", "ph_2"])).toBe("events/ev_1/ph_2");
    expect(buildCloudinaryPublicId(["events", "", "ph_2"])).toBe("events/ph_2");
  });

  it("replaces characters that would break the URL", () => {
    expect(buildCloudinaryPublicId(["users", "a b?c"])).toBe("users/a-b-c");
    expect(buildCloudinaryPublicId(["a#b", "c&d"])).toBe("a-b/c-d");
  });

  it("accepts numbers", () => {
    expect(buildCloudinaryPublicId(["events", 42])).toBe("events/42");
  });

  // These used to write "null"/"undefined" into stored ids, or throw on a null array.
  it("drops null and undefined segments and reads a missing array as empty", () => {
    expect(buildCloudinaryPublicId(["events", null, undefined, "ph_2"])).toBe(
      "events/ph_2",
    );
    expect(buildCloudinaryPublicId(null)).toBe("");
    expect(buildCloudinaryPublicId(undefined)).toBe("");
  });

  // Apps rebuild ids from the same segments to find existing assets, so this stays as before.
  it("keeps a version-shaped segment unchanged", () => {
    expect(buildCloudinaryPublicId(["albums", "v2", "a"])).toBe("albums/v2/a");
    const publicId = "albums/v2/a";
    const versioned = `https://res.cloudinary.com/demo/image/upload/v1/${publicId}.jpg`;
    expect(extractPublicIdFromCloudinaryUrl(versioned)).toBe(publicId);
  });

  it("trims hyphens at both ends but keeps them inside a segment", () => {
    expect(buildCloudinaryPublicId(["--a-b--", " ?x? "])).toBe("a-b/x");
  });

  // The old /^-+|-+$/g never finished on this; the test timeout catches a regression.
  it("handles a 200 000-character hyphen run in linear time", () => {
    const run = "-".repeat(200_000);
    expect(buildCloudinaryPublicId([`a${run}b`])).toBe(`a${run}b`);
    expect(buildCloudinaryPublicId([run, `a${" ".repeat(200_000)}b`])).toBe("a-b");
  });
});
