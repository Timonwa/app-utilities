import { describe, expect, it } from "vitest";
import { humanizeConstant } from "./index.js";

describe("humanizeConstant", () => {
  // It returned `null` despite its `string` return type.
  it("reads null and undefined as an empty string", () => {
    expect(humanizeConstant(null)).toBe("");
    expect(humanizeConstant(undefined)).toBe("");
  });

  it("sentence-cases, so it reads inside a label", () => {
    expect(humanizeConstant("arts_and_culture")).toBe("Arts and culture");
  });

  it("lowers the rest of an UPPER_SNAKE constant", () => {
    expect(humanizeConstant("ARTS_AND_CULTURE")).toBe("Arts and culture");
    expect(humanizeConstant("MUSIC")).toBe("Music");
  });

  it("returns empty input untouched", () => {
    expect(humanizeConstant("")).toBe("");
  });

  // A double underscore gave a double space, and leading underscores left the label uncapitalized.
  it("collapses underscore runs, trims and capitalizes the first word", () => {
    expect(humanizeConstant("ARTS__AND___CULTURE")).toBe("Arts and culture");
    expect(humanizeConstant("_PRIVATE_FIELD_")).toBe("Private field");
    expect(humanizeConstant("  _ music _ ")).toBe("Music");
    expect(humanizeConstant("___")).toBe("");
  });

  it("capitalizes a non-ASCII first letter", () => {
    expect(humanizeConstant("ÉTAT_CIVIL")).toBe("État civil");
  });

  it("runs in linear time on a long underscore run", () => {
    expect(humanizeConstant(`a${"_".repeat(200_000)}b`)).toBe("A b");
  });

  it("applies a locale's casing rules when given one", () => {
    expect(humanizeConstant("İZMİR_İLİ", { locale: "tr" })).toBe("İzmir ili");
    expect(humanizeConstant("IRMAK", { locale: "tr" })).toBe("Irmak");
    expect(humanizeConstant("ISTANBUL")).toBe("Istanbul");
    expect(humanizeConstant("ISTANBUL", null)).toBe("Istanbul");
    expect(humanizeConstant("ISTANBUL", { locale: "not a locale!!" })).toBe("Istanbul");
  });
});
