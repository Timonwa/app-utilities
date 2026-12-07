import { describe, expect, it } from "vitest";
import { joinFullName, splitFullName } from "./index.js";

describe("joinFullName", () => {
  it("joins, trims and collapses whitespace", () => {
    expect(joinFullName(" Ada ", "Lovelace")).toBe("Ada Lovelace");
    expect(joinFullName("Mary  Ann", "  Evans ")).toBe("Mary Ann Evans");
  });

  it("skips missing parts without stray spaces", () => {
    expect(joinFullName(null, "Lovelace")).toBe("Lovelace");
    expect(joinFullName("Ada", undefined)).toBe("Ada");
    expect(joinFullName("  ", "")).toBe("");
  });

  it("inverts splitFullName", () => {
    const { firstName, lastName } = splitFullName("Ada King Lovelace");
    expect(joinFullName(firstName, lastName)).toBe("Ada King Lovelace");
  });
});
