import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from "vitest";
import {
  installServerStorage,
  installStorageMocks,
  installThrowingStorageMocks,
} from "./_test-helpers.js";
import {
  getLocalStorageItem,
  hasLocalStorageItem,
  setLocalStorageItem,
} from "./index.js";

beforeEach(installStorageMocks);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("typed round trips", () => {
  it("serializes and parses JSON", () => {
    setLocalStorageItem("user", { id: 1 });
    expect(getLocalStorageItem<{ id: number }>("user")).toEqual({ id: 1 });
    expect(hasLocalStorageItem("user")).toBe(true);
    expect(getLocalStorageItem("missing", { defaultValue: "fallback" })).toBe("fallback");
  });

  it("round-trips primitives, not just objects", () => {
    setLocalStorageItem("count", 42);
    setLocalStorageItem("enabled", false);
    expect(getLocalStorageItem<number>("count")).toBe(42);
    expect(getLocalStorageItem<boolean>("enabled")).toBe(false);
  });

  it("returns a stored null as null, not the default", () => {
    setLocalStorageItem("cleared", null);
    expect(getLocalStorageItem("cleared", { defaultValue: "fallback" })).toBeNull();
  });

  it("gives a Date back as its ISO string, since only JSON survives storage", () => {
    setLocalStorageItem("seen-at", new Date(Date.UTC(2024, 0, 15)));
    expect(getLocalStorageItem("seen-at")).toBe("2024-01-15T00:00:00.000Z");
  });

  it("returns the default for corrupted JSON without logging the stored value", () => {
    const consoleError = vi.spyOn(console, "error");
    localStorage.setItem("broken", "{secret-token");
    expect(getLocalStorageItem("broken", { defaultValue: "fallback" })).toBe("fallback");
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("returns undefined for a missing key with no default", () => {
    expect(getLocalStorageItem("missing")).toBeUndefined();
    expect(hasLocalStorageItem("missing")).toBe(false);
  });

  it("is typed T with a default and T | undefined without", () => {
    expectTypeOf(
      getLocalStorageItem<string>("theme", { defaultValue: "light" }),
    ).toEqualTypeOf<string>();
    expectTypeOf(getLocalStorageItem<string>("theme")).toEqualTypeOf<
      string | undefined
    >();
  });

  it("returns the default, silently, when storage is blocked", () => {
    installThrowingStorageMocks();
    const consoleError = vi.spyOn(console, "error");
    expect(getLocalStorageItem("theme", { defaultValue: "light" })).toBe("light");
    expect(consoleError).not.toHaveBeenCalled();
  });

  it("ignores a server's process-wide localStorage when there is no window", () => {
    const { local } = installServerStorage();
    local.setItem("theme", '"dark"');
    expect(getLocalStorageItem("theme")).toBeUndefined();
    expect(getLocalStorageItem("theme", { defaultValue: "light" })).toBe("light");
  });
});

describe("getLocalStorageItem options", () => {
  type Theme = "light" | "dark";
  const isTheme = (value: unknown): value is Theme =>
    value === "light" || value === "dark";

  it("returns a stored value that passes validate", () => {
    setLocalStorageItem("theme", "dark");
    expect(getLocalStorageItem("theme", { validate: isTheme })).toBe("dark");
  });

  it("reads a value that fails validate as missing, and leaves it stored", () => {
    setLocalStorageItem("theme", "purple");
    expect(getLocalStorageItem("theme", { validate: isTheme })).toBeUndefined();
    expect(
      getLocalStorageItem("theme", { validate: isTheme, defaultValue: "light" }),
    ).toBe("light");
    expect(localStorage.getItem("theme")).toBe('"purple"');
  });

  it("reads a stored null as missing when validate rejects it", () => {
    setLocalStorageItem("theme", null);
    expect(
      getLocalStorageItem("theme", { validate: isTheme, defaultValue: "light" }),
    ).toBe("light");
  });

  it("reads null options as none", () => {
    setLocalStorageItem("theme", "dark");
    expect(getLocalStorageItem("theme", null)).toBe("dark");
    expect(getLocalStorageItem("missing", null)).toBeUndefined();
  });

  it('reads a null or undefined key as missing instead of the key "null"', () => {
    localStorage.setItem("null", '"stored under the text null"');
    localStorage.setItem("undefined", '"stored under the text undefined"');
    expect(getLocalStorageItem(null)).toBeUndefined();
    expect(getLocalStorageItem(undefined, { defaultValue: "light" })).toBe("light");
  });

  it("is typed from the default, the guard or an explicit type", () => {
    expectTypeOf(
      getLocalStorageItem("theme", { defaultValue: "light" }),
    ).toEqualTypeOf<string>();
    expectTypeOf(getLocalStorageItem("theme", { validate: isTheme })).toEqualTypeOf<
      Theme | undefined
    >();
    expectTypeOf(
      getLocalStorageItem<Theme>("theme", { validate: isTheme, defaultValue: "light" }),
    ).toEqualTypeOf<Theme>();
    expectTypeOf(getLocalStorageItem("theme")).toEqualTypeOf<unknown>();
    // @ts-expect-error a default outside the explicit type is refused
    getLocalStorageItem<Theme>("theme", { defaultValue: "purple" });
  });
});
