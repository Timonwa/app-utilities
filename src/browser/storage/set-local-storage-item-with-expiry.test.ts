import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { installServerStorage, installStorageMocks } from "./_test-helpers.js";
import { getLocalStorageItemWithExpiry, setLocalStorageItemWithExpiry } from "./index.js";

beforeEach(() => {
  installStorageMocks();
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2024, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("setLocalStorageItemWithExpiry", () => {
  it("stores the value with an absolute expiry timestamp", () => {
    setLocalStorageItemWithExpiry("dismissed-banner", true, 3_600_000);
    expect(JSON.parse(localStorage.getItem("dismissed-banner") ?? "null")).toEqual({
      value: true,
      expiry: Date.now() + 3_600_000,
    });
  });

  it("round-trips while unexpired", () => {
    setLocalStorageItemWithExpiry("dismissed-banner", true, 3_600_000);
    vi.advanceTimersByTime(3_599_999);
    expect(getLocalStorageItemWithExpiry<boolean>("dismissed-banner")).toBe(true);
  });

  it("a zero lifetime expires immediately on the next tick", () => {
    setLocalStorageItemWithExpiry("dismissed-banner", true, 0);
    vi.advanceTimersByTime(1);
    expect(getLocalStorageItemWithExpiry<boolean>("dismissed-banner")).toBeUndefined();
  });

  it("writes nothing to a server's process-wide localStorage when there is no window", () => {
    const { local } = installServerStorage();
    setLocalStorageItemWithExpiry("dismissed-banner", true, 3_600_000);
    expect(local.length).toBe(0);
  });
});
