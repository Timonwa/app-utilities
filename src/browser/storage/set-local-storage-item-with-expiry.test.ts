import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  makeStorageFull,
} from "./_test-helpers.js";
import { getLocalStorageItemWithExpiry, setLocalStorageItemWithExpiry } from "./index.js";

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

describe("setLocalStorageItemWithExpiry", () => {
  it("stores the value with an absolute expiry timestamp", () => {
    expect(
      setLocalStorageItemWithExpiry("dismissed-banner", true, {
        expiryMillis: 3_600_000,
      }),
    ).toBe(true);
    expect(JSON.parse(localStorage.getItem("dismissed-banner") ?? "null")).toEqual({
      value: true,
      expiry: Date.now() + 3_600_000,
    });
  });

  it("round-trips while unexpired", () => {
    setLocalStorageItemWithExpiry("dismissed-banner", true, { expiryMillis: 3_600_000 });
    vi.advanceTimersByTime(3_599_999);
    expect(getLocalStorageItemWithExpiry<boolean>("dismissed-banner")).toBe(true);
  });

  it("a zero lifetime expires immediately on the next tick", () => {
    expect(
      setLocalStorageItemWithExpiry("dismissed-banner", true, { expiryMillis: 0 }),
    ).toBe(true);
    vi.advanceTimersByTime(1);
    expect(getLocalStorageItemWithExpiry<boolean>("dismissed-banner")).toBeUndefined();
  });

  it.each([Number.POSITIVE_INFINITY, Number.NaN, -1])(
    "refuses an expiry of %s and leaves any existing entry alone",
    (expiryMillis) => {
      setLocalStorageItemWithExpiry("dismissed-banner", "old", { expiryMillis: 60_000 });
      const before = localStorage.getItem("dismissed-banner");
      expect(
        setLocalStorageItemWithExpiry("dismissed-banner", "new", {
          expiryMillis: expiryMillis,
        }),
      ).toBe(false);
      expect(localStorage.getItem("dismissed-banner")).toBe(before);
      expect(getLocalStorageItemWithExpiry("dismissed-banner")).toBe("old");
    },
  );

  it("removes the key for undefined", () => {
    setLocalStorageItemWithExpiry("dismissed-banner", true, { expiryMillis: 60_000 });
    expect(
      setLocalStorageItemWithExpiry("dismissed-banner", undefined, {
        expiryMillis: 60_000,
      }),
    ).toBe(true);
    expect(localStorage.getItem("dismissed-banner")).toBeNull();
  });

  it("returns false, silently, when storage is full", () => {
    localStorage.setItem("existing", "1");
    makeStorageFull(localStorage);
    const consoleError = vi.spyOn(console, "error");
    expect(
      setLocalStorageItemWithExpiry("dismissed-banner", true, { expiryMillis: 60_000 }),
    ).toBe(false);
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("writes nothing to a server's process-wide localStorage when there is no window", () => {
    const { local } = installServerStorage();
    expect(
      setLocalStorageItemWithExpiry("dismissed-banner", true, {
        expiryMillis: 3_600_000,
      }),
    ).toBe(false);
    expect(local.length).toBe(0);
  });
});

describe("setLocalStorageItemWithExpiry with missing input", () => {
  it("writes nothing for a null key", () => {
    expect(setLocalStorageItemWithExpiry(null, true, { expiryMillis: 60_000 })).toBe(
      false,
    );
    expect(localStorage.length).toBe(0);
  });

  it("writes nothing when the options or their expiry are missing", () => {
    expect(setLocalStorageItemWithExpiry("draft", true, null as never)).toBe(false);
    expect(setLocalStorageItemWithExpiry("draft", true, {} as never)).toBe(false);
    expect(localStorage.length).toBe(0);
  });
});
