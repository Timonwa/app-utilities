import { describe, expect, it } from "vitest";
import { convertStringToTitleCase } from "./index.js";

describe("convertStringToTitleCase", () => {
  // It threw a TypeError on `null`.
  it("reads null and undefined as an empty string", () => {
    expect(convertStringToTitleCase(null)).toBe("");
    expect(convertStringToTitleCase(undefined)).toBe("");
  });

  it("splits on camelCase humps as well as spaces", () => {
    expect(convertStringToTitleCase("hello world")).toBe("Hello World");
    expect(convertStringToTitleCase("helloWorld")).toBe("Hello World");
  });

  it("splits on hyphens and underscores too", () => {
    expect(convertStringToTitleCase("hello-world_foo")).toBe("Hello World Foo");
  });

  it("lowers the rest of shouty input", () => {
    expect(convertStringToTitleCase("HELLO WORLD")).toBe("Hello World");
  });
});

describe("convertStringToTitleCase covers dotted identifiers", () => {
  // Replaces a separate formatDelimitedToTitleCase that split on "." too.
  it("splits on dots as well", () => {
    expect(convertStringToTitleCase("user.first_name")).toBe("User First Name");
  });

  // Documented rule: title case is for identifiers, so a camelCase hump in a name splits.
  it("splits a name's inner capital, unlike capitalizeString", () => {
    expect(convertStringToTitleCase("McDonald")).toBe("Mc Donald");
  });

  it("returns an empty string when there are no words", () => {
    expect(convertStringToTitleCase("...")).toBe("");
  });
});

// Turkish dotted and dotless i upper-case differently: "istanbul" is "İstanbul" in Turkish.
describe("convertStringToTitleCase with a locale", () => {
  it("applies the locale's casing rules", () => {
    expect(convertStringToTitleCase("istanbul izmir", { locale: "tr" })).toBe(
      "İstanbul İzmir",
    );
    // Capital I lower-cases to dotless ı in Turkish.
    expect(convertStringToTitleCase("ISPARTA_ILI", { locale: "tr" })).toBe("Isparta Ilı");
    expect(convertStringToTitleCase("İSTANBUL", { locale: "tr" })).toBe("İstanbul");
  });

  it("keeps locale-independent casing without a locale or with an invalid one", () => {
    expect(convertStringToTitleCase("istanbul izmir")).toBe("Istanbul Izmir");
    expect(convertStringToTitleCase("istanbul izmir", null)).toBe("Istanbul Izmir");
    expect(convertStringToTitleCase("istanbul", { locale: "not a locale!!" })).toBe(
      "Istanbul",
    );
  });
});
