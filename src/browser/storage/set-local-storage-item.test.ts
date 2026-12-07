import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
  makeStorageFull,
} from "./_test-helpers.js";
import { getLocalStorageItem, setLocalStorageItem } from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("setLocalStorageItem", () => {
  it("JSON-serializes objects, primitives, and arrays", () => {
    expect(setLocalStorageItem("user", { id: 1, name: "John" })).toBe(true);
    expect(localStorage.getItem("user")).toBe('{"id":1,"name":"John"}');
    expect(setLocalStorageItem("count", 42)).toBe(true);
    expect(localStorage.getItem("count")).toBe("42");
    setLocalStorageItem("list", [1, 2]);
    expect(getLocalStorageItem<number[]>("list")).toEqual([1, 2]);
  });

  it("overwrites an existing key", () => {
    setLocalStorageItem("k", "a");
    setLocalStorageItem("k", "b");
    expect(getLocalStorageItem<string>("k")).toBe("b");
  });

  it("returns false, silently, when storage is full", () => {
    localStorage.setItem("existing", "1");
    makeStorageFull(localStorage);
    const consoleError = vi.spyOn(console, "error");
    expect(setLocalStorageItem("theme", "dark")).toBe(false);
    expect(consoleError).not.toHaveBeenCalled();
    expect(localStorage.getItem("theme")).toBeNull();
  });

  it("removes the key for undefined instead of storing the text undefined", () => {
    setLocalStorageItem("theme", "dark");
    expect(setLocalStorageItem("theme", undefined)).toBe(true);
    expect(localStorage.getItem("theme")).toBeNull();
    expect(getLocalStorageItem("theme", { defaultValue: "light" })).toBe("light");
  });

  it("returns false and writes nothing for a value JSON can't serialize", () => {
    expect(setLocalStorageItem("handler", () => 1)).toBe(false);
    expect(setLocalStorageItem("big", 1n)).toBe(false);
    expect(localStorage.length).toBe(0);
  });

  it("returns false, silently, when storage is blocked", () => {
    installThrowingStorageMocks();
    const consoleError = vi.spyOn(console, "error");
    expect(setLocalStorageItem("k", "v")).toBe(false);
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("writes nothing to a server's process-wide localStorage when there is no window", () => {
    const { local } = installServerStorage();
    expect(setLocalStorageItem("theme", "dark")).toBe(false);
    expect(local.length).toBe(0);
  });
});

describe("setLocalStorageItem with a missing key", () => {
  it('writes nothing for a null or undefined key instead of storing under "null"', () => {
    expect(setLocalStorageItem(null, "dark")).toBe(false);
    expect(setLocalStorageItem(undefined, "dark")).toBe(false);
    expect(localStorage.length).toBe(0);
  });
});
