import { describe, expect, it } from "vitest";
import { parseSizeToBytes } from "./index.js";

describe("parseSizeToBytes", () => {
  it("parses a written size, case- and space-insensitively", () => {
    expect(parseSizeToBytes("1.5 MB")).toBe(1_572_864);
    expect(parseSizeToBytes("500kb")).toBe(512_000);
    expect(parseSizeToBytes("  2 GB ")).toBe(2_147_483_648);
  });

  // null rather than 0, so "empty file" and "not a size" stay distinguishable.
  it("returns null for anything that is not a size", () => {
    expect(parseSizeToBytes("about 2 gigs")).toBeNull();
    expect(parseSizeToBytes("")).toBeNull();
    expect(parseSizeToBytes("MB")).toBeNull();
  });

  it("reads the two-decimal shape formatBytes writes", () => {
    expect(parseSizeToBytes("1.50 MB")).toBe(1_572_864);
  });
});

describe("parseSizeToBytes grammar", () => {
  // `[\d.]+` let parseFloat read "1.2.3" as 1.2.
  it("returns null for a number with more than one decimal point", () => {
    expect(parseSizeToBytes("1.2.3 MB")).toBeNull();
    expect(parseSizeToBytes("1..5 MB")).toBeNull();
    expect(parseSizeToBytes(". MB")).toBeNull();
  });

  it("reads the IEC units as the same binary values", () => {
    expect(parseSizeToBytes("1 KiB")).toBe(1024);
    expect(parseSizeToBytes("1.5 MiB")).toBe(1_572_864);
    expect(parseSizeToBytes("2 GiB")).toBe(2_147_483_648);
    expect(parseSizeToBytes("1 TiB")).toBe(1024 ** 4);
    expect(parseSizeToBytes("1 PiB")).toBe(1024 ** 5);
    expect(parseSizeToBytes("1kib")).toBe(1024);
  });

  it("keeps the existing units case-insensitive", () => {
    expect(parseSizeToBytes("1 kB")).toBe(1024);
    expect(parseSizeToBytes("1 Kb")).toBe(1024);
    expect(parseSizeToBytes("10 b")).toBe(10);
  });

  it("accepts a leading or trailing decimal point", () => {
    expect(parseSizeToBytes(".5 KB")).toBe(512);
    expect(parseSizeToBytes("1. KB")).toBe(1024);
    expect(parseSizeToBytes("0 B")).toBe(0);
  });

  it("returns null for signs, unknown units and missing values", () => {
    expect(parseSizeToBytes("-1 MB")).toBeNull();
    expect(parseSizeToBytes("1 iB")).toBeNull();
    expect(parseSizeToBytes("1 EB")).toBeNull();
    expect(parseSizeToBytes("1 MBB")).toBeNull();
    expect(parseSizeToBytes(null)).toBeNull();
    expect(parseSizeToBytes(undefined)).toBeNull();
  });

  it("returns null above Number.MAX_SAFE_INTEGER bytes", () => {
    expect(parseSizeToBytes("7 PB")).toBe(7 * 1024 ** 5);
    expect(parseSizeToBytes("8 PB")).toBeNull();
    expect(parseSizeToBytes("9007199254740992 B")).toBeNull();
    expect(parseSizeToBytes(`1${"0".repeat(400)} B`)).toBeNull();
  });

  it("stays linear on a 200 000-character input", () => {
    expect(parseSizeToBytes(`${"1".repeat(200_000)}x`)).toBeNull();
    expect(parseSizeToBytes(`1${" ".repeat(200_000)}x`)).toBeNull();
  });
});
