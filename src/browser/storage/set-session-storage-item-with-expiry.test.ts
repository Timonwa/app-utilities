import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { installServerStorage, installStorageMocks } from "./_test-helpers.js";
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
});

describe("setSessionStorageItemWithExpiry", () => {
  it("stores the value with an absolute expiry timestamp in sessionStorage", () => {
    setSessionStorageItemWithExpiry("draft", { body: "hi" }, 60_000);
    expect(JSON.parse(sessionStorage.getItem("draft") ?? "null")).toEqual({
      value: { body: "hi" },
      expiry: Date.now() + 60_000,
    });
  });

  it("round-trips while unexpired", () => {
    setSessionStorageItemWithExpiry("draft", "text", 60_000);
    expect(getSessionStorageItemWithExpiry<string>("draft")).toBe("text");
  });

  it("writes nothing to a server's process-wide sessionStorage when there is no window", () => {
    const { session } = installServerStorage();
    setSessionStorageItemWithExpiry("draft-title", "Weekly update", 1_800_000);
    expect(session.length).toBe(0);
  });
});
