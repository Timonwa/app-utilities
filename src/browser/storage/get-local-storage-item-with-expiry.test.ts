import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { installServerStorage, installStorageMocks } from "./_test-helpers.js";
import {
  getLocalStorageItemWithExpiry,
  getSessionStorageItemWithExpiry,
  hasLocalStorageItem,
  setLocalStorageItemWithExpiry,
  setSessionStorageItemWithExpiry,
} from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("expiry", () => {
  it("returns the value before expiry and evicts after, in both storages", () => {
    setLocalStorageItemWithExpiry("dismissed-banner", true, 60_000);
    expect(getLocalStorageItemWithExpiry<boolean>("dismissed-banner")).toBe(true);
    setLocalStorageItemWithExpiry("stale", "x", -1);
    expect(getLocalStorageItemWithExpiry("stale")).toBeUndefined();
    expect(hasLocalStorageItem("stale")).toBe(false); // evicted on access

    setSessionStorageItemWithExpiry("draft", { step: 2 }, 60_000);
    expect(getSessionStorageItemWithExpiry<{ step: number }>("draft")).toEqual({
      step: 2,
    });
  });

  it("honours the expiry boundary exactly", () => {
    vi.useFakeTimers();
    setLocalStorageItemWithExpiry("boundary", "v", 60_000);
    vi.advanceTimersByTime(60_000);
    // Eviction is strictly-after: at the exact expiry instant the value survives.
    expect(getLocalStorageItemWithExpiry("boundary")).toBe("v");
    vi.advanceTimersByTime(1);
    expect(getLocalStorageItemWithExpiry("boundary")).toBeUndefined();
  });

  it("treats a payload without the expiry envelope as missing", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    localStorage.setItem("legacy", "not json");
    expect(getLocalStorageItemWithExpiry("legacy")).toBeUndefined();
  });

  it("ignores a server's process-wide localStorage when there is no window", () => {
    const { local } = installServerStorage();
    local.setItem(
      "draft",
      JSON.stringify({ value: "another user's", expiry: Date.now() + 60_000 }),
    );
    expect(getLocalStorageItemWithExpiry("draft")).toBeUndefined();
  });
});
