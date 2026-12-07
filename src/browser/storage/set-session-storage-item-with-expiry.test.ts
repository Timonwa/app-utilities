import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  makeStorageFull,
} from "./_test-helpers.js";
import {
  getSessionStorageItemWithExpiry,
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

describe("setSessionStorageItemWithExpiry", () => {
  it("stores the value with an absolute expiry timestamp in sessionStorage", () => {
    expect(
      setSessionStorageItemWithExpiry("draft", { body: "hi" }, { expiryMillis: 60_000 }),
    ).toBe(true);
    expect(JSON.parse(sessionStorage.getItem("draft") ?? "null")).toEqual({
      value: { body: "hi" },
      expiry: Date.now() + 60_000,
    });
  });

  it("round-trips while unexpired", () => {
    setSessionStorageItemWithExpiry("draft", "text", { expiryMillis: 60_000 });
    expect(getSessionStorageItemWithExpiry<string>("draft")).toBe("text");
  });

  it.each([Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY, Number.NaN, -60_000])(
    "refuses an expiry of %s and writes nothing",
    (expiryMillis) => {
      expect(
        setSessionStorageItemWithExpiry("draft", "text", { expiryMillis: expiryMillis }),
      ).toBe(false);
      expect(sessionStorage.length).toBe(0);
    },
  );

  it("removes the key for undefined", () => {
    setSessionStorageItemWithExpiry("draft", "text", { expiryMillis: 60_000 });
    expect(
      setSessionStorageItemWithExpiry("draft", undefined, { expiryMillis: 60_000 }),
    ).toBe(true);
    expect(sessionStorage.getItem("draft")).toBeNull();
  });

  it("returns false, silently, when storage is full", () => {
    sessionStorage.setItem("existing", "1");
    makeStorageFull(sessionStorage);
    const consoleError = vi.spyOn(console, "error");
    expect(
      setSessionStorageItemWithExpiry("draft", "text", { expiryMillis: 60_000 }),
    ).toBe(false);
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("writes nothing to a server's process-wide sessionStorage when there is no window", () => {
    const { session } = installServerStorage();
    expect(
      setSessionStorageItemWithExpiry("draft-title", "Weekly update", {
        expiryMillis: 1_800_000,
      }),
    ).toBe(false);
    expect(session.length).toBe(0);
  });
});

describe("setSessionStorageItemWithExpiry with missing input", () => {
  it("writes nothing for a null key", () => {
    expect(setSessionStorageItemWithExpiry(null, true, { expiryMillis: 60_000 })).toBe(
      false,
    );
    expect(sessionStorage.length).toBe(0);
  });

  it("writes nothing when the options or their expiry are missing", () => {
    expect(setSessionStorageItemWithExpiry("draft", true, null as never)).toBe(false);
    expect(setSessionStorageItemWithExpiry("draft", true, {} as never)).toBe(false);
    expect(sessionStorage.length).toBe(0);
  });
});
