import { describe, expect, it } from "vitest";
import { DEFAULT_PASSWORD_MESSAGES, validatePassword } from "./index.js";

describe("form validators", () => {
  it("password collects every failed rule", () => {
    const weak = validatePassword("abc");
    expect(weak.valid).toBe(false);
    expect(weak.messages.length).toBeGreaterThanOrEqual(2);
    expect(weak.message).toBe(weak.messages[0]);
    expect(validatePassword("Password123").valid).toBe(true);
  });

  it("every rule is toggleable", () => {
    expect(
      validatePassword("password", { requireUppercase: false, requireNumbers: false })
        .valid,
    ).toBe(true);
    expect(validatePassword("Password123", { requireSpecialChars: true }).valid).toBe(
      false,
    );
    expect(validatePassword("Password123!", { requireSpecialChars: true }).valid).toBe(
      true,
    );
  });

  it("respects a custom minimum length exactly", () => {
    expect(validatePassword("Ab1", { minLength: 3 }).valid).toBe(true);
    expect(validatePassword("Ab1", { minLength: 4 }).messages).toContain(
      "Password must be at least 4 characters",
    );
  });

  it("a valid password reports no messages", () => {
    const strong = validatePassword("Password123");
    expect(strong.messages).toEqual([]);
    expect(strong.message).toBeUndefined();
  });
});

describe("Unicode-aware rules", () => {
  // minLength counted UTF-16 units, so "👍👍👍👍Aa1" passed a minimum of 8.
  it("counts user-perceived characters toward minLength", () => {
    expect(validatePassword("👍👍👍👍Aa1").messages).toEqual([
      "Password must be at least 8 characters",
    ]);
    expect(validatePassword("🇳🇬🇳🇬🇳🇬🇳🇬🇳🇬Aa1").valid).toBe(true);
  });

  it("fails a NaN minLength without printing NaN", () => {
    expect(validatePassword("Password123", { minLength: Number.NaN }).messages).toEqual([
      "Password is not an allowed length",
    ]);
  });

  // Was "Password must be at least 1 characters".
  it("picks character or characters by count and groups large minimums", () => {
    expect(validatePassword("", { minLength: 1 }).message).toBe(
      "Password must be at least 1 character",
    );
    expect(validatePassword("Aa1", { minLength: 1000 }).message).toBe(
      "Password must be at least 1,000 characters",
    );
  });

  it("counts any character that is not a letter or number as special", () => {
    for (const special of ["-", "_", " ", "+", "/", "£", "€", "~", "'"]) {
      expect(
        validatePassword(`Password123${special}`, { requireSpecialChars: true }).valid,
        special,
      ).toBe(true);
    }
  });

  it("never counts a letter or digit from another script as special", () => {
    expect(
      validatePassword("Pässwort123", { requireSpecialChars: true }).messages,
    ).toEqual(["Password must contain at least one symbol, like ! or #"]);
  });

  it("recognizes upper- and lower-case letters and digits beyond ASCII", () => {
    expect(validatePassword("ÉCOLEécole1").valid).toBe(true);
    expect(validatePassword("STRAßENBAHN1").valid).toBe(true);
    expect(validatePassword("Passwörter٣").valid).toBe(true);
    expect(validatePassword("ÉCOLE1234").messages).toEqual([
      "Password must contain at least one lowercase letter",
    ]);
  });
});

describe("null input and messages", () => {
  it("reads null and undefined as an empty password instead of throwing", () => {
    const result = validatePassword(null);
    expect(result.valid).toBe(false);
    expect(result.message).toBe("Password must be at least 8 characters");
    expect(validatePassword(undefined, null as never).valid).toBe(false);
  });

  it("replaces any message, as a string or built from the minimum length", () => {
    const result = validatePassword("abc", {
      messages: {
        tooShort: ({ minLength }) => `Au moins ${minLength} caractères`,
        missingNumber: "Au moins un chiffre",
      },
    });
    expect(result.messages).toEqual([
      "Au moins 8 caractères",
      "Password must contain at least one uppercase letter",
      "Au moins un chiffre",
    ]);
  });

  it("exports the English defaults it uses", () => {
    expect(DEFAULT_PASSWORD_MESSAGES.missingUppercase).toBe(
      "Password must contain at least one uppercase letter",
    );
  });
});
