import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from "vitest";
import { installServerStorage, installStorageMocks } from "./_test-helpers.js";
import {
  getLocalStorageItemWithExpiry,
  getSessionStorageItemWithExpiry,
  hasLocalStorageItem,
  setLocalStorageItemWithExpiry,
  setSessionStorageItemWithExpiry,
} from "./index.js";

beforeEach(() => {
  installStorageMocks();
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("getLocalStorageItemWithExpiry", () => {
  it("returns the value before expiry and evicts after, in both storages", () => {
    setLocalStorageItemWithExpiry("dismissed-banner", true, { expiryMillis: 60_000 });
    expect(getLocalStorageItemWithExpiry<boolean>("dismissed-banner")).toBe(true);
    setLocalStorageItemWithExpiry("stale", "x", { expiryMillis: 1_000 });
    vi.advanceTimersByTime(1_001);
    expect(getLocalStorageItemWithExpiry("stale")).toBeUndefined();
    expect(hasLocalStorageItem("stale")).toBe(false); // evicted on access

    setSessionStorageItemWithExpiry("draft", { step: 2 }, { expiryMillis: 60_000 });
    expect(getSessionStorageItemWithExpiry<{ step: number }>("draft")).toEqual({
      step: 2,
    });
  });

  it("honours the expiry boundary exactly", () => {
    setLocalStorageItemWithExpiry("boundary", "v", { expiryMillis: 60_000 });
    vi.advanceTimersByTime(60_000);
    // Eviction is strictly-after: at the exact expiry instant the value survives.
    expect(getLocalStorageItemWithExpiry("boundary")).toBe("v");
    vi.advanceTimersByTime(1);
    expect(getLocalStorageItemWithExpiry("boundary")).toBeUndefined();
  });

  it("keeps falsy values that haven't expired", () => {
    setLocalStorageItemWithExpiry("count", 0, { expiryMillis: 60_000 });
    expect(getLocalStorageItemWithExpiry<number>("count")).toBe(0);
  });

  it.each([
    ["an envelope with no expiry", { value: "forever" }],
    ["a string expiry", { value: "forever", expiry: "2999-01-01" }],
    ["a null expiry", { value: "x", expiry: null }],
    ["an envelope with no value", { expiry: Date.now() + 60_000 }],
    ["a bare number", 42],
    ["a bare string", "hello"],
    ["an array", [1, 2]],
    ["null", null],
  ])("treats %s as missing and removes it", (_label, stored) => {
    localStorage.setItem("legacy", JSON.stringify(stored));
    expect(getLocalStorageItemWithExpiry("legacy")).toBeUndefined();
    expect(hasLocalStorageItem("legacy")).toBe(false);
  });

  it("treats unparseable JSON as missing, removes it and logs nothing", () => {
    const consoleError = vi.spyOn(console, "error");
    localStorage.setItem("legacy", "not json");
    expect(getLocalStorageItemWithExpiry("legacy")).toBeUndefined();
    expect(hasLocalStorageItem("legacy")).toBe(false);
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("returns undefined for a missing key", () => {
    expect(getLocalStorageItemWithExpiry("missing")).toBeUndefined();
  });

  it("ignores a server's process-wide localStorage when there is no window", () => {
    const { local } = installServerStorage();
    local.setItem(
      "draft",
      JSON.stringify({ value: "another user's", expiry: Date.now() + 60_000 }),
    );
    expect(getLocalStorageItemWithExpiry("draft")).toBeUndefined();
    expect(local.getItem("draft")).not.toBeNull();
  });
});

describe("getLocalStorageItemWithExpiry options", () => {
  const isString = (value: unknown): value is string => typeof value === "string";

  it("returns the default for a missing or expired entry", () => {
    expect(getLocalStorageItemWithExpiry("draft", { defaultValue: "" })).toBe("");
    setLocalStorageItemWithExpiry("draft", "Weekly update", { expiryMillis: 1_000 });
    expect(getLocalStorageItemWithExpiry("draft", { defaultValue: "" })).toBe(
      "Weekly update",
    );
    vi.advanceTimersByTime(1_001);
    expect(getLocalStorageItemWithExpiry("draft", { defaultValue: "" })).toBe("");
  });

  it("reads an unexpired value that fails validate as missing, and leaves it stored", () => {
    setLocalStorageItemWithExpiry("draft", 42, { expiryMillis: 60_000 });
    expect(
      getLocalStorageItemWithExpiry("draft", { validate: isString }),
    ).toBeUndefined();
    expect(
      getLocalStorageItemWithExpiry("draft", { validate: isString, defaultValue: "" }),
    ).toBe("");
    expect(localStorage.getItem("draft")).not.toBeNull();
    expect(getLocalStorageItemWithExpiry("draft", null)).toBe(42);
  });

  it('reads a null key as missing instead of the key "null"', () => {
    localStorage.setItem(
      "null",
      JSON.stringify({ value: "x", expiry: Date.now() + 60_000 }),
    );
    expect(getLocalStorageItemWithExpiry(null)).toBeUndefined();
    expect(getLocalStorageItemWithExpiry(undefined, { defaultValue: "fallback" })).toBe(
      "fallback",
    );
    expect(localStorage.getItem("null")).not.toBeNull();
  });

  it("is typed T with a default and T | undefined without", () => {
    expectTypeOf(
      getLocalStorageItemWithExpiry("draft", { defaultValue: "" }),
    ).toEqualTypeOf<string>();
    expectTypeOf(
      getLocalStorageItemWithExpiry<number>("count", { defaultValue: 0 }),
    ).toEqualTypeOf<number>();
    expectTypeOf(
      getLocalStorageItemWithExpiry("draft", { validate: isString }),
    ).toEqualTypeOf<string | undefined>();
  });
});
