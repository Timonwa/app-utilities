import { describe, expect, it } from "vitest";
import { formatAuthError, formatError, getErrorMessage } from "./index.js";

const GENERIC = "Something went wrong. Try again.";

describe("getErrorMessage", () => {
  it("drills into message, error, errors — joining arrays", () => {
    expect(
      getErrorMessage({ status: 400, response: { data: { errors: ["a", "b"] } } }),
    ).toBe("a; b");
    expect(getErrorMessage({ message: "objecty" })).toBe("objecty");
  });
});

describe("non-HTTP degradation", () => {
  it("prefers data.message, then data.error, then data.errors", () => {
    expect(
      getErrorMessage({ status: 400, response: { data: { message: "first" } } }),
    ).toBe("first");
    expect(
      getErrorMessage({ status: 400, response: { data: { error: "second" } } }),
    ).toBe("second");
  });

  it("reads Error instances, strings, and message-bearing objects", () => {
    expect(getErrorMessage(new Error("boom"))).toBe("boom");
    expect(getErrorMessage("plain")).toBe("plain");
  });

  // Was "An unexpected error occurred", while formatError said "An unknown error occurred".
  it("returns the same next-step fallback as formatError and formatAuthError", () => {
    expect(getErrorMessage(null)).toBe(formatError(null));
    expect(getErrorMessage(null)).toBe(formatAuthError(null));
  });

  it("returns the generic message for anything else", () => {
    expect(getErrorMessage(undefined)).toBe(GENERIC);
    expect(getErrorMessage(null)).toBe(GENERIC);
    expect(getErrorMessage({ status: 500, response: {} })).toBe(GENERIC);
  });
});

describe("unusable messages", () => {
  it("joins the message of each object in an errors array instead of printing [object Object]", () => {
    expect(
      getErrorMessage({
        status: 422,
        response: {
          data: {
            errors: [
              { field: "email", message: "Email is taken" },
              { field: "name", message: "Name is too long" },
            ],
          },
        },
      }),
    ).toBe("Email is taken; Name is too long");
  });

  it("skips empty and non-string entries in an errors array", () => {
    expect(
      getErrorMessage({
        status: 422,
        response: { data: { errors: ["", "Kept", { message: "" }, { code: 1 }, null] } },
      }),
    ).toBe("Kept");
    expect(
      getErrorMessage({
        status: 422,
        message: "Request failed with status code 422",
        response: { data: { errors: [{ field: "email" }] } },
      }),
    ).toBe("Request failed with status code 422");
  });

  it("skips empty or non-string messages instead of printing undefined or a number", () => {
    expect(getErrorMessage({ message: undefined })).toBe(GENERIC);
    expect(getErrorMessage({ message: 42 })).toBe(GENERIC);
    expect(getErrorMessage({ message: "" })).toBe(GENERIC);
    expect(getErrorMessage(new Error(""))).toBe(GENERIC);
    expect(getErrorMessage("")).toBe(GENERIC);
    expect(
      getErrorMessage({
        status: 400,
        response: { data: { message: "", error: "Used" } },
      }),
    ).toBe("Used");
  });

  it("never throws, even on a null-prototype message or a throwing getter", () => {
    expect(getErrorMessage({ message: Object.create(null) })).toBe(GENERIC);
    const hostile = {
      get message(): string {
        throw new Error("getter exploded");
      },
    };
    expect(getErrorMessage(hostile)).toBe(GENERIC);
  });
});

describe("fallback option", () => {
  it("returns the caller's fallback instead of the generic message", () => {
    expect(getErrorMessage(undefined, { fallback: "Something went wrong" })).toBe(
      "Something went wrong",
    );
    expect(getErrorMessage({ message: "" }, { fallback: "Try again" })).toBe("Try again");
  });

  it("keeps a real message over the fallback", () => {
    expect(getErrorMessage(new Error("boom"), { fallback: "Try again" })).toBe("boom");
  });

  it("reads an empty fallback or a null options object as absent", () => {
    expect(getErrorMessage(undefined, { fallback: "" })).toBe(GENERIC);
    expect(getErrorMessage(undefined, null as never)).toBe(GENERIC);
  });

  it("uses the fallback when a getter throws", () => {
    const hostile = {
      get message(): string {
        throw new Error("getter exploded");
      },
    };
    expect(getErrorMessage(hostile, { fallback: "Try again" })).toBe("Try again");
  });

  it("treats a whitespace-only message as absent", () => {
    expect(getErrorMessage({ message: "   " })).toBe(GENERIC);
  });
});

describe("separator option", () => {
  const listError = {
    status: 422,
    response: { data: { errors: ["Enter a date, like 27 3 2007", "Name is required"] } },
  };

  // A comma separator made "Enter a date, like 27 3 2007, Name is required" ambiguous.
  it("joins with a semicolon by default, since commas occur inside messages", () => {
    expect(getErrorMessage(listError)).toBe(
      "Enter a date, like 27 3 2007; Name is required",
    );
  });

  it("joins with the caller's separator, including an empty one", () => {
    expect(getErrorMessage(listError, { separator: "\n" })).toBe(
      "Enter a date, like 27 3 2007\nName is required",
    );
    expect(getErrorMessage(listError, { separator: "" })).toBe(
      "Enter a date, like 27 3 2007Name is required",
    );
  });

  it("ignores a non-string separator", () => {
    expect(getErrorMessage(listError, { separator: 1 as never })).toBe(
      "Enter a date, like 27 3 2007; Name is required",
    );
  });
});
