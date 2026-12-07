import { describe, expect, it } from "vitest";
import { extractUuidFromPath } from "./index.js";

describe("extractUuidFromPath", () => {
  it("finds a UUID wherever it sits in the path", () => {
    const uuid = "3f2504e0-4f89-11d3-9a0c-0305e82c3301";
    expect(extractUuidFromPath(`/f/${uuid}/raw/a.jpg`)).toBe(uuid);
    expect(extractUuidFromPath(`uploads/${uuid}.png`)).toBe(uuid);
  });

  it("returns undefined when there is none", () => {
    expect(extractUuidFromPath("/f/not-a-uuid/raw/")).toBeUndefined();
    expect(extractUuidFromPath(null)).toBeUndefined();
  });

  it("matches uppercase UUIDs without rewriting their case", () => {
    expect(extractUuidFromPath("/f/3F2504E0-4F89-11D3-9A0C-0305E82C3301/raw/")).toBe(
      "3F2504E0-4F89-11D3-9A0C-0305E82C3301",
    );
  });

  it("returns the first UUID when the path has several", () => {
    const first = "3f2504e0-4f89-11d3-9a0c-0305e82c3301";
    const second = "aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee";
    expect(extractUuidFromPath(`/${first}/${second}`)).toBe(first);
  });

  // A UUID-shaped run inside a longer hex string (a hash, another id) was returned as a UUID.
  it("skips a UUID-shaped run inside a longer hex string", () => {
    const uuid = "3f2504e0-4f89-11d3-9a0c-0305e82c3301";
    expect(extractUuidFromPath(`/f/ab${uuid}/`)).toBeUndefined();
    expect(extractUuidFromPath(`/f/${uuid}ff/`)).toBeUndefined();
    expect(extractUuidFromPath(`/f/ab${uuid}/${uuid}.png`)).toBe(uuid);
    expect(extractUuidFromPath(`/f/x-${uuid}-1`)).toBe(uuid);
  });

  it("runs in linear time on a long hex run", () => {
    expect(extractUuidFromPath("a".repeat(200_000))).toBeUndefined();
    expect(
      extractUuidFromPath("aaaaaaaa-aaaa-aaaa-aaaa-".repeat(10_000)),
    ).toBeUndefined();
  });
});
