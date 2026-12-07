import { describe, expect, it } from "vitest";
import { parseCsvToRows } from "./index.js";

describe("parseCsvToRows", () => {
  it("reads quoted fields with delimiters, quotes and line breaks", () => {
    expect(
      parseCsvToRows('name,note\r\nAda,"said ""hi"", left"\r\nBo,"two\nlines"'),
    ).toEqual([
      ["name", "note"],
      ["Ada", 'said "hi", left'],
      ["Bo", "two\nlines"],
    ]);
  });

  it("accepts CRLF, LF and CR line endings and drops a byte-order mark", () => {
    expect(parseCsvToRows("\uFEFFa,b\nc,d\re,f\r\n")).toEqual([
      ["a", "b"],
      ["c", "d"],
      ["e", "f"],
    ]);
  });

  it("keeps empty fields and empty lines, without a phantom last row", () => {
    expect(parseCsvToRows("a,,c\n,\n\nx")).toEqual([
      ["a", "", "c"],
      ["", ""],
      [""],
      ["x"],
    ]);
    expect(parseCsvToRows('a,""')).toEqual([["a", ""]]);
    expect(parseCsvToRows("")).toEqual([]);
    expect(parseCsvToRows(null as unknown as string)).toEqual([]);
  });

  it("returns null for malformed input instead of guessing", () => {
    expect(parseCsvToRows('a,"unclosed')).toBeNull();
    expect(parseCsvToRows('a,b"c')).toBeNull();
    expect(parseCsvToRows('a,"b"c')).toBeNull();
  });

  it("supports another delimiter", () => {
    expect(parseCsvToRows('a;"b;c"\n1;2', { delimiter: ";" })).toEqual([
      ["a", "b;c"],
      ["1", "2"],
    ]);
    expect(() => parseCsvToRows("a", { delimiter: '"' })).toThrow(TypeError);
  });

  it("parses a large input in one pass", () => {
    const rows = parseCsvToRows(`${'"x",'.repeat(200_000)}y\n`.repeat(2));
    expect(rows?.[0]).toHaveLength(200_001);
  });
});
