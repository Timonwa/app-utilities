import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import { getLocalStorageItem, setLocalStorageItem } from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("setLocalStorageItem", () => {
  it("JSON-serializes objects, primitives, and arrays", () => {
    setLocalStorageItem("user", { id: 1, name: "John" });
    expect(localStorage.getItem("user")).toBe('{"id":1,"name":"John"}');
    setLocalStorageItem("count", 42);
    expect(localStorage.getItem("count")).toBe("42");
    setLocalStorageItem("list", [1, 2]);
    expect(getLocalStorageItem<number[]>("list")).toEqual([1, 2]);
  });

  it("overwrites an existing key", () => {
    setLocalStorageItem("k", "a");
    setLocalStorageItem("k", "b");
    expect(getLocalStorageItem<string>("k")).toBe("b");
  });

  it("does nothing, silently, when storage is blocked", () => {
    installThrowingStorageMocks();
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => setLocalStorageItem("k", "v")).not.toThrow();
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("writes nothing to a server's process-wide localStorage when there is no window", () => {
    const { local } = installServerStorage();
    setLocalStorageItem("theme", "dark");
    expect(local.length).toBe(0);
  });
});
