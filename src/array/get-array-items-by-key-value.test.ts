import { describe, expect, it } from "vitest";
import { getArrayItemsByKeyValue } from "./index.js";

describe("getArrayItemsByKeyValue", () => {
  it("returns every item whose key strictly equals the value", () => {
    const users = [
      { role: "admin", name: "Ada" },
      { role: "user", name: "Ben" },
      { role: "admin", name: "Chi" },
    ];
    expect(getArrayItemsByKeyValue(users, { key: "role", value: "admin" })).toEqual([
      { role: "admin", name: "Ada" },
      { role: "admin", name: "Chi" },
    ]);
  });

  it("returns an empty array when nothing matches", () => {
    expect(
      getArrayItemsByKeyValue([{ role: "user" }], { key: "role", value: "admin" }),
    ).toEqual([]);
  });

  it('uses strict equality, so 1 does not match "1"', () => {
    const rows = [{ id: 1 }, { id: "1" }];
    expect(getArrayItemsByKeyValue(rows, { key: "id", value: "1" })).toEqual([
      { id: "1" },
    ]);
    expect(getArrayItemsByKeyValue(rows, { key: "id", value: 1 })).toEqual([{ id: 1 }]);
  });

  it("returns an empty array for an empty or nullish source", () => {
    expect(
      getArrayItemsByKeyValue<{ role: string }, "role">([], { key: "role", value: "a" }),
    ).toEqual([]);
    expect(
      getArrayItemsByKeyValue<{ role: string }, "role">(null, {
        key: "role",
        value: "a",
      }),
    ).toEqual([]);
  });

  it("returns an empty array for a nullish key or options", () => {
    const rows = [{ role: "admin" }];
    // @ts-expect-error -- a JavaScript caller can pass null
    expect(getArrayItemsByKeyValue(rows, null)).toEqual([]);
    // @ts-expect-error -- a JavaScript caller can leave the key out
    expect(getArrayItemsByKeyValue(rows, { value: "admin" })).toEqual([]);
  });

  it("matches items where the key is absent when the value is undefined", () => {
    const mixed: Array<{ role?: string; name?: string }> = [
      { role: "admin" },
      { name: "no role" },
    ];
    expect(getArrayItemsByKeyValue(mixed, { key: "role", value: undefined })).toEqual([
      { name: "no role" },
    ]);
  });

  // `item[key]` read through the prototype, so "constructor" matched every plain object.
  it("reads only an item's own keys", () => {
    const rows: Array<Record<string, unknown>> = [{ role: "admin" }, { role: "user" }];
    expect(getArrayItemsByKeyValue(rows, { key: "constructor", value: Object })).toEqual(
      [],
    );
    expect(
      getArrayItemsByKeyValue(rows, {
        key: "toString",
        value: Object.prototype.toString,
      }),
    ).toEqual([]);
  });

  it("skips entries that are not objects", () => {
    const rows = [null, { role: "admin" }];
    // @ts-expect-error -- a JavaScript caller can pass a list with holes in it
    expect(getArrayItemsByKeyValue(rows, { key: "role", value: "admin" })).toEqual([
      { role: "admin" },
    ]);
  });
});
