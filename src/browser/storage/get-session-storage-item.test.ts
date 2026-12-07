import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import { getSessionStorageItem, setSessionStorageItem } from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("getSessionStorageItem", () => {
  it("parses stored JSON back into its value", () => {
    setSessionStorageItem("tempData", { step: 1 });
    expect(getSessionStorageItem<{ step: number }>("tempData")).toEqual({ step: 1 });
  });

  it("returns the default for a missing key, undefined without one", () => {
    expect(getSessionStorageItem("missing", "fallback")).toBe("fallback");
    expect(getSessionStorageItem("missing")).toBeUndefined();
  });

  it("returns the default for corrupted JSON", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    sessionStorage.setItem("broken", "{not json");
    expect(getSessionStorageItem("broken", "fallback")).toBe("fallback");
  });

  it("round-trips primitives", () => {
    setSessionStorageItem("n", 7);
    expect(getSessionStorageItem<number>("n")).toBe(7);
  });

  it("returns the default, silently, when storage is blocked", () => {
    installThrowingStorageMocks();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(getSessionStorageItem("checkout-step", 1)).toBe(1);
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("ignores a server's process-wide sessionStorage when there is no window", () => {
    const { session } = installServerStorage();
    session.setItem("checkout-step", "3");
    expect(getSessionStorageItem("checkout-step")).toBeUndefined();
    expect(getSessionStorageItem("checkout-step", 1)).toBe(1);
  });
});
