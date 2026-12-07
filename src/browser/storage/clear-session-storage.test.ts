import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import {
  clearSessionStorage,
  getSessionStorageKeys,
  setLocalStorageItem,
  setSessionStorageItem,
} from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("clearSessionStorage", () => {
  it("removes every sessionStorage key and leaves localStorage alone", () => {
    setSessionStorageItem("a", 1);
    setSessionStorageItem("b", 2);
    setLocalStorageItem("keep", 3);
    clearSessionStorage();
    expect(getSessionStorageKeys()).toEqual([]);
    expect(localStorage.getItem("keep")).toBe("3");
  });

  it("does nothing, silently, when storage is blocked", () => {
    installThrowingStorageMocks();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => clearSessionStorage()).not.toThrow();
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("leaves a server's process-wide sessionStorage alone when there is no window", () => {
    const { session } = installServerStorage();
    session.setItem("other-request", "1");
    clearSessionStorage();
    expect(session.getItem("other-request")).toBe("1");
  });

  it("logs nothing when the browser refuses the clear", () => {
    vi.spyOn(sessionStorage, "clear").mockImplementation(() => {
      throw new DOMException("The operation is insecure.", "SecurityError");
    });
    const consoleError = vi.spyOn(console, "error");
    expect(() => clearSessionStorage()).not.toThrow();
    expect(consoleError).not.toHaveBeenCalled();
  });
});
