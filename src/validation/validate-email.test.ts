import { describe, expect, it } from "vitest";
import { DEFAULT_EMAIL_MESSAGES, validateEmail } from "./index.js";

const FORMAT_MESSAGE =
  "Enter an email address in the correct format, like name@example.com";

describe("one result shape everywhere", () => {
  it("valid results carry no message; invalid ones do", () => {
    expect(validateEmail("a@b.co")).toEqual({ valid: true });
    expect(validateEmail("nope").valid).toBe(false);
    expect(validateEmail("nope").message).toBe(FORMAT_MESSAGE);
  });

  it("treats empty and whitespace-only input as missing, not malformed", () => {
    expect(validateEmail("").message).toBe("Enter an email address");
    expect(validateEmail("   ").message).toBe("Enter an email address");
  });

  it("rejects addresses missing a TLD, a local part, or with extra @s", () => {
    expect(validateEmail("user@domain").valid).toBe(false);
    expect(validateEmail("@example.com").valid).toBe(false);
    expect(validateEmail("a@b@c.co").valid).toBe(false);
    expect(validateEmail("has space@example.com").valid).toBe(false);
  });

  it("stays loose enough for real-world addresses", () => {
    expect(validateEmail("first.last+tag@sub.example.co.uk").valid).toBe(true);
    expect(validateEmail("o'brien@example.com").valid).toBe(true);
  });

  it("needs a dot inside the domain, not at its edges", () => {
    expect(validateEmail("a@.com").valid).toBe(false);
    expect(validateEmail("a@com.").valid).toBe(false);
    expect(validateEmail("a@b.c").valid).toBe(true);
    expect(validateEmail("a@b.c.").valid).toBe(true);
  });

  it("rejects addresses longer than 254 characters", () => {
    const domain = "@example.com";
    expect(validateEmail(`${"a".repeat(254 - domain.length)}${domain}`).valid).toBe(true);
    expect(validateEmail(`${"a".repeat(255 - domain.length)}${domain}`).valid).toBe(
      false,
    );
  });

  it("stays linear on a 200 000-character input that made the old regex backtrack", () => {
    expect(validateEmail(`a@${".".repeat(200_000)} `).valid).toBe(false);
    expect(validateEmail(`a@${"a.".repeat(100_000)}`).valid).toBe(false);
  });
});

describe("messages", () => {
  it("replaces either message and keeps the default for the other", () => {
    const messages = { required: "Saisissez une adresse" };
    expect(validateEmail("", { messages }).message).toBe("Saisissez une adresse");
    expect(validateEmail("nope", { messages }).message).toBe(FORMAT_MESSAGE);
    expect(
      validateEmail("a@b", { messages: { invalidFormat: "Adresse invalide" } }).message,
    ).toBe("Adresse invalide");
  });

  it("reads null as missing and exports the defaults", () => {
    expect(validateEmail(null).message).toBe(DEFAULT_EMAIL_MESSAGES.required);
    expect(validateEmail("a@b.co", null as never)).toEqual({ valid: true });
  });

  // Was "Invalid email format", which named the problem but not the fix.
  it("says how to fix a malformed address, with an example", () => {
    expect(validateEmail("ada@")).toEqual({ valid: false, message: FORMAT_MESSAGE });
    expect(DEFAULT_EMAIL_MESSAGES).toEqual({
      required: "Enter an email address",
      invalidFormat: FORMAT_MESSAGE,
    });
  });
});
