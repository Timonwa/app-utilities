import { describe, expect, it } from "vitest";
import { extractDateFromIsoString } from "./index.js";

describe("extractDateFromIsoString", () => {
  it("returns the YYYY-MM-DD portion verbatim", () => {
    expect(extractDateFromIsoString("2024-01-15T10:30:00.000Z")).toBe("2024-01-15");
  });

  it("returns a date-only string whole", () => {
    expect(extractDateFromIsoString("2024-01-15")).toBe("2024-01-15");
  });

  // Used to return "" — extract* now says "absent" with undefined.
  it("returns undefined for empty input", () => {
    expect(extractDateFromIsoString("")).toBeUndefined();
  });

  it("returns undefined for null and strings that aren't ISO", () => {
    expect(extractDateFromIsoString(null)).toBeUndefined();
    expect(extractDateFromIsoString(undefined)).toBeUndefined();
    expect(extractDateFromIsoString("hello")).toBeUndefined();
    expect(extractDateFromIsoString("Thu Jan 15 2024")).toBeUndefined();
  });

  it("splits at the space RFC 3339 allows as well as at T", () => {
    expect(extractDateFromIsoString("2024-01-15 10:30:00Z")).toBe("2024-01-15");
  });
});
