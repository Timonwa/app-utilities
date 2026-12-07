import { describe, expect, it } from "vitest";
import { authMessages, firebaseError } from "./_test-helpers.js";
import { formatError } from "./index.js";

describe("formatError", () => {
  it("prefers the server's message on HTTP errors", () => {
    expect(
      formatError({ status: 400, response: { data: { message: "Slug taken" } } }),
    ).toBe("Slug taken");
  });

  it("resolves structured codes through the caller's map, message otherwise", () => {
    expect(formatError(firebaseError, { messageForCode: (c) => authMessages[c] })).toBe(
      "Incorrect password",
    );
    expect(formatError(firebaseError)).toBe("raw sdk text");
  });

  it("degrades through Error, string, fallback", () => {
    expect(formatError(new Error("boom"))).toBe("boom");
    expect(formatError("plain")).toBe("plain");
    expect(formatError(undefined, { fallback: "Nope" })).toBe("Nope");
    expect(formatError(undefined)).toBe("Something went wrong. Try again.");
  });
});

describe("empty messages and the fallback", () => {
  const emptyFirebaseError = { name: "FirebaseError", code: "auth/x", message: "" };

  it("treats empty and whitespace-only messages as absent", () => {
    expect(formatError(new Error(""), { fallback: "Nope" })).toBe("Nope");
    expect(formatError("", { fallback: "Nope" })).toBe("Nope");
    expect(formatError(" \n ")).toBe("Something went wrong. Try again.");
    expect(formatError(emptyFirebaseError, { fallback: "Nope" })).toBe("Nope");
    expect(formatError(emptyFirebaseError)).toBe("Something went wrong. Try again.");
  });

  it("reads an empty fallback as absent in every branch", () => {
    expect(formatError(emptyFirebaseError, { fallback: "" })).toBe(
      "Something went wrong. Try again.",
    );
    expect(formatError(undefined, { fallback: "" })).toBe(
      "Something went wrong. Try again.",
    );
  });

  it("ignores an empty result from messageForCode", () => {
    expect(formatError(firebaseError, { messageForCode: () => "" })).toBe("raw sdk text");
  });

  it("skips an empty server message for the HTTP error's own message", () => {
    expect(
      formatError({
        status: 400,
        message: "Bad request",
        response: { data: { message: "" } },
      }),
    ).toBe("Bad request");
  });

  it("never throws, even on a throwing getter or messageForCode", () => {
    const hostile = {
      get name(): string {
        throw new Error("getter exploded");
      },
    };
    expect(formatError(hostile, { fallback: "Nope" })).toBe("Nope");
    expect(
      formatError(firebaseError, {
        messageForCode: () => {
          throw new Error("map exploded");
        },
      }),
    ).toBe("Something went wrong. Try again.");
  });
});
