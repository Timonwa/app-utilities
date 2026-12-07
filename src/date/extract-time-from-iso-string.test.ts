import { describe, expect, it } from "vitest";
import { extractTimeFromIsoString } from "./index.js";

describe("extractTimeFromIsoString", () => {
  it("returns everything after the T verbatim", () => {
    expect(extractTimeFromIsoString("2024-01-15T10:30:00.000Z")).toBe("10:30:00.000Z");
  });

  // Used to return "" — extract* now says "absent" with undefined.
  it("returns undefined when there is no time portion", () => {
    expect(extractTimeFromIsoString("2024-01-15")).toBeUndefined();
    expect(extractTimeFromIsoString("")).toBeUndefined();
  });

  it("returns undefined for null and strings that aren't ISO", () => {
    expect(extractTimeFromIsoString(null)).toBeUndefined();
    expect(extractTimeFromIsoString(undefined)).toBeUndefined();
    expect(extractTimeFromIsoString("helloThere")).toBeUndefined();
  });

  it("splits at the space RFC 3339 allows as well as at T", () => {
    expect(extractTimeFromIsoString("2024-01-15 10:30:00Z")).toBe("10:30:00Z");
  });
});
