import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import {
  hasSessionStorageItem,
  removeSessionStorageItem,
  setSessionStorageItem,
} from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("removeSessionStorageItem", () => {
  it("removes a stored key", () => {
    setSessionStorageItem("temp", 1);
    removeSessionStorageItem("temp");
    expect(hasSessionStorageItem("temp")).toBe(false);
  });

  it("does nothing, silently, when storage is blocked", () => {
    installThrowingStorageMocks();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => removeSessionStorageItem("k")).not.toThrow();
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("leaves a server's process-wide sessionStorage alone when there is no window", () => {
    const { session } = installServerStorage();
    session.setItem("checkout-step", "2");
    removeSessionStorageItem("checkout-step");
    expect(session.getItem("checkout-step")).toBe("2");
  });

  it("logs nothing when the browser refuses the removal", () => {
    vi.spyOn(sessionStorage, "removeItem").mockImplementation(() => {
      throw new DOMException("The operation is insecure.", "SecurityError");
    });
    const consoleError = vi.spyOn(console, "error");
    expect(() => removeSessionStorageItem("k")).not.toThrow();
    expect(consoleError).not.toHaveBeenCalled();
  });
});

describe("removeSessionStorageItem with a missing key", () => {
  it('leaves the key named "null" alone', () => {
    sessionStorage.setItem("null", "1");
    removeSessionStorageItem(null);
    removeSessionStorageItem(undefined);
    expect(sessionStorage.getItem("null")).toBe("1");
  });
});
