import { describe, expect, it } from "vitest";
import { authMessages, firebaseError } from "./_test-helpers.js";
import { formatAuthError } from "./index.js";

describe("formatAuthError", () => {
  it("unwraps response.data.error before formatting", () => {
    const wrapped = { response: { data: { error: firebaseError } } };
    expect(formatAuthError(wrapped, { messageForCode: (c) => authMessages[c] })).toBe(
      "Incorrect password",
    );
  });
});

describe("degradation and defaults", () => {
  it("formats an unwrapped Firebase-shaped error directly", () => {
    expect(
      formatAuthError(firebaseError, { messageForCode: (c) => authMessages[c] }),
    ).toBe("Incorrect password");
  });

  it("falls back to the raw SDK message without a code map", () => {
    expect(formatAuthError(firebaseError)).toBe("raw sdk text");
  });

  it("degrades through Error, string, then the fallback", () => {
    expect(formatAuthError(new Error("boom"))).toBe("boom");
    expect(formatAuthError("plain")).toBe("plain");
    expect(formatAuthError(undefined, { fallback: "Nope" })).toBe("Nope");
    expect(formatAuthError(undefined)).toBe("Something went wrong. Try again.");
  });
});

describe("Identity Toolkit REST errors", () => {
  const restError = (message: string) => ({
    response: { data: { error: { code: 400, message, errors: [] } } },
  });
  const restMessages: Record<string, string> = {
    INVALID_PASSWORD: "Incorrect password",
    WEAK_PASSWORD: "Choose a longer password",
  };

  it("resolves the inner message through messageForCode", () => {
    expect(
      formatAuthError(restError("INVALID_PASSWORD"), {
        messageForCode: (c) => restMessages[c],
      }),
    ).toBe("Incorrect password");
  });

  it("resolves the code before a ' : ' detail", () => {
    expect(
      formatAuthError(
        restError("WEAK_PASSWORD : Password should be at least 6 characters"),
        {
          messageForCode: (c) => restMessages[c],
        },
      ),
    ).toBe("Choose a longer password");
  });

  it("shows the inner message itself when the map has no entry", () => {
    expect(formatAuthError(restError("USER_DISABLED"), { fallback: "Nope" })).toBe(
      "USER_DISABLED",
    );
  });

  it("falls back when the inner error has no usable message", () => {
    expect(
      formatAuthError(
        { response: { data: { error: { code: 400 } } } },
        { fallback: "Nope" },
      ),
    ).toBe("Nope");
    expect(formatAuthError(restError(""), { fallback: "Nope" })).toBe("Nope");
  });
});

describe("empty messages and the fallback", () => {
  const emptyFirebaseError = { name: "FirebaseError", code: "auth/x", message: "" };

  it("treats empty and whitespace-only messages as absent", () => {
    expect(formatAuthError(new Error(""), { fallback: "Nope" })).toBe("Nope");
    expect(formatAuthError("", { fallback: "Nope" })).toBe("Nope");
    expect(formatAuthError("   ")).toBe("Something went wrong. Try again.");
    expect(formatAuthError(emptyFirebaseError, { fallback: "Nope" })).toBe("Nope");
    expect(formatAuthError({ response: { data: { error: "" } } })).toBe(
      "Something went wrong. Try again.",
    );
  });

  it("reads an empty fallback as absent in every branch", () => {
    expect(formatAuthError(emptyFirebaseError, { fallback: "" })).toBe(
      "Something went wrong. Try again.",
    );
    expect(formatAuthError(undefined, { fallback: "" })).toBe(
      "Something went wrong. Try again.",
    );
  });

  it("ignores an empty result from messageForCode", () => {
    expect(formatAuthError(firebaseError, { messageForCode: () => "" })).toBe(
      "raw sdk text",
    );
  });

  it("never throws, even on a throwing getter or messageForCode", () => {
    const hostile = {
      get response(): unknown {
        throw new Error("getter exploded");
      },
    };
    expect(formatAuthError(hostile, { fallback: "Nope" })).toBe("Nope");
    expect(
      formatAuthError(firebaseError, {
        messageForCode: () => {
          throw new Error("map exploded");
        },
      }),
    ).toBe("Something went wrong. Try again.");
  });
});

describe("plain-string auth errors", () => {
  const oauthMessages: Record<string, string> = { invalid_grant: "Your session expired" };
  const messageForCode = (code: string) => oauthMessages[code];

  // An OAuth `{ error: "invalid_grant" }` body used to show the raw code to the user.
  it("resolves a string inner error through messageForCode", () => {
    expect(
      formatAuthError(
        { response: { status: 400, data: { error: "invalid_grant" } } },
        { messageForCode },
      ),
    ).toBe("Your session expired");
  });

  it("resolves a bare string error the same way, and shows unmapped text as it is", () => {
    expect(formatAuthError("invalid_grant", { messageForCode })).toBe(
      "Your session expired",
    );
    expect(
      formatAuthError(
        { response: { status: 400, data: { error: "unsupported_grant_type" } } },
        { messageForCode },
      ),
    ).toBe("unsupported_grant_type");
  });

  it("gives the fallback for a whitespace-only string error", () => {
    expect(
      formatAuthError({ response: { data: { error: "  " } } }, { fallback: "Try again" }),
    ).toBe("Try again");
  });

  it("never throws on a revoked proxy", () => {
    const { proxy, revoke } = Proxy.revocable({}, {});
    revoke();
    expect(formatAuthError(proxy, { fallback: "Nope" })).toBe("Nope");
  });
});
