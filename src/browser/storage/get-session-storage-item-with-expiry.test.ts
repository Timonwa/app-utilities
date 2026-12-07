import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from "vitest";
import { installServerStorage, installStorageMocks } from "./_test-helpers.js";
import {
  getSessionStorageItemWithExpiry,
  hasSessionStorageItem,
  setSessionStorageItemWithExpiry,
} from "./index.js";

beforeEach(() => {
  installStorageMocks();
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("getSessionStorageItemWithExpiry", () => {
  it("returns the value while it is still fresh", () => {
    setSessionStorageItemWithExpiry("draft", "text", { expiryMillis: 60_000 });
    vi.advanceTimersByTime(59_999);
    expect(getSessionStorageItemWithExpiry<string>("draft")).toBe("text");
  });

  it("returns undefined once expired and evicts the entry", () => {
    setSessionStorageItemWithExpiry("draft", "text", { expiryMillis: 60_000 });
    vi.advanceTimersByTime(60_001);
    expect(getSessionStorageItemWithExpiry<string>("draft")).toBeUndefined();
    expect(hasSessionStorageItem("draft")).toBe(false);
  });

  it("returns undefined for a missing key", () => {
    expect(getSessionStorageItemWithExpiry("missing")).toBeUndefined();
  });

  it.each([
    ["an envelope with no expiry", { value: "forever" }],
    ["a string expiry", { value: "forever", expiry: "2999-01-01" }],
    ["a bare object", { step: 2 }],
    ["a bare boolean", true],
  ])("treats %s as missing and removes it", (_label, stored) => {
    sessionStorage.setItem("legacy", JSON.stringify(stored));
    expect(getSessionStorageItemWithExpiry("legacy")).toBeUndefined();
    expect(hasSessionStorageItem("legacy")).toBe(false);
  });

  it("treats unparseable JSON as missing, removes it and logs nothing", () => {
    const consoleError = vi.spyOn(console, "error");
    sessionStorage.setItem("legacy", "{secret-token");
    expect(getSessionStorageItemWithExpiry("legacy")).toBeUndefined();
    expect(hasSessionStorageItem("legacy")).toBe(false);
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("ignores a server's process-wide sessionStorage when there is no window", () => {
    const { session } = installServerStorage();
    session.setItem(
      "draft",
      JSON.stringify({ value: "another user's", expiry: Date.now() + 60_000 }),
    );
    expect(getSessionStorageItemWithExpiry("draft")).toBeUndefined();
  });
});

describe("getSessionStorageItemWithExpiry options", () => {
  const isString = (value: unknown): value is string => typeof value === "string";

  it("returns the default for a missing or expired entry", () => {
    expect(getSessionStorageItemWithExpiry("draft", { defaultValue: "" })).toBe("");
    setSessionStorageItemWithExpiry("draft", "Weekly update", { expiryMillis: 1_000 });
    expect(getSessionStorageItemWithExpiry("draft", { defaultValue: "" })).toBe(
      "Weekly update",
    );
    vi.advanceTimersByTime(1_001);
    expect(getSessionStorageItemWithExpiry("draft", { defaultValue: "" })).toBe("");
  });

  it("reads an unexpired value that fails validate as missing, and leaves it stored", () => {
    setSessionStorageItemWithExpiry("draft", 42, { expiryMillis: 60_000 });
    expect(
      getSessionStorageItemWithExpiry("draft", { validate: isString }),
    ).toBeUndefined();
    expect(
      getSessionStorageItemWithExpiry("draft", { validate: isString, defaultValue: "" }),
    ).toBe("");
    expect(sessionStorage.getItem("draft")).not.toBeNull();
    expect(getSessionStorageItemWithExpiry("draft", null)).toBe(42);
  });

  it('reads a null key as missing instead of the key "null"', () => {
    sessionStorage.setItem(
      "null",
      JSON.stringify({ value: "x", expiry: Date.now() + 60_000 }),
    );
    expect(getSessionStorageItemWithExpiry(null)).toBeUndefined();
    expect(getSessionStorageItemWithExpiry(undefined, { defaultValue: "fallback" })).toBe(
      "fallback",
    );
    expect(sessionStorage.getItem("null")).not.toBeNull();
  });

  it("is typed T with a default and T | undefined without", () => {
    expectTypeOf(
      getSessionStorageItemWithExpiry("draft", { defaultValue: "" }),
    ).toEqualTypeOf<string>();
    expectTypeOf(
      getSessionStorageItemWithExpiry<number>("count", { defaultValue: 0 }),
    ).toEqualTypeOf<number>();
    expectTypeOf(
      getSessionStorageItemWithExpiry("draft", { validate: isString }),
    ).toEqualTypeOf<string | undefined>();
  });
});
