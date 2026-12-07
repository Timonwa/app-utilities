import { describe, expect, it } from "vitest";
import { COUNTRIES_LIST, getCountryByDialCode } from "./index.js";

// The country each dial code shared by several entries resolves to.
const PRIMARY_COUNTRY_BY_SHARED_DIAL_CODE = {
  "+1": "US",
  "+7": "RU",
  "+44": "GB",
  "+47": "NO",
  "+61": "AU",
  "+64": "NZ",
  "+212": "MA",
  "+262": "RE",
  "+358": "FI",
  "+500": "FK",
  "+590": "GP",
  "+599": "CW",
  "+672": "NF",
};

describe("getCountryByDialCode", () => {
  it("accepts the code with or without the plus", () => {
    expect(getCountryByDialCode("+234")?.code).toBe("NG");
    expect(getCountryByDialCode("234")?.code).toBe("NG");
  });

  // The first alphabetical match won, so +44 was Guernsey and +7 Kazakhstan.
  it("returns the most populous country for a shared dial code", () => {
    expect(getCountryByDialCode("+1")?.code).toBe("US");
    expect(getCountryByDialCode("+44")?.code).toBe("GB");
    expect(getCountryByDialCode("+7")?.code).toBe("RU");
    expect(getCountryByDialCode("47")?.code).toBe("NO");
    expect(getCountryByDialCode("+358")?.code).toBe("FI");
    expect(getCountryByDialCode("+262")?.code).toBe("RE");
    expect(getCountryByDialCode("+61")?.code).toBe("AU");
  });

  it("has a primary country for every dial code the list shares", () => {
    const codesByDialCode = new Map<string, string[]>();
    for (const country of COUNTRIES_LIST) {
      codesByDialCode.set(country.dialCode, [
        ...(codesByDialCode.get(country.dialCode) ?? []),
        country.code,
      ]);
    }
    const sharedDialCodes = [...codesByDialCode]
      .filter(([, codes]) => codes.length > 1)
      .map(([dialCode]) => dialCode);
    expect(sharedDialCodes.sort()).toEqual(
      Object.keys(PRIMARY_COUNTRY_BY_SHARED_DIAL_CODE).sort(),
    );
    for (const [dialCode, code] of Object.entries(PRIMARY_COUNTRY_BY_SHARED_DIAL_CODE)) {
      const country = getCountryByDialCode(dialCode);
      expect(country?.code).toBe(code);
      expect(country?.dialCode).toBe(dialCode);
    }
  });

  it("distinguishes multi-digit codes from their prefix", () => {
    expect(getCountryByDialCode("+23")).toBeUndefined();
    expect(getCountryByDialCode("+1684")?.code).toBe("AS");
  });

  it("returns undefined for junk and missing input", () => {
    expect(getCountryByDialCode("abc")).toBeUndefined();
    expect(getCountryByDialCode("")).toBeUndefined();
    expect(getCountryByDialCode("+")).toBeUndefined();
    expect(getCountryByDialCode(null)).toBeUndefined();
    expect(getCountryByDialCode(undefined)).toBeUndefined();
  });
});
