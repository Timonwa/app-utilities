import { describe, expect, it } from "vitest";
import { getErrorMessage } from "./index.js";

const GENERIC = "An unexpected error occurred";

describe("getErrorMessage", () => {
  it("drills into message, error, errors — joining arrays", () => {
    expect(
      getErrorMessage({ status: 400, response: { data: { errors: ["a", "b"] } } }),
    ).toBe("a, b");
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
    ).toBe("Email is taken, Name is too long");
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
