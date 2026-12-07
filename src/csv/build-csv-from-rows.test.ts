import { describe, expect, it } from "vitest";
import { buildCsvFromRows, parseCsvToRows } from "./index.js";

describe("buildCsvFromRows", () => {
  it("quotes only the cells that need it, with CRLF rows", () => {
    expect(
      buildCsvFromRows([
        ["name", "note"],
        ["Ada", 'said "hi", left'],
        ["Bo", "two\nlines"],
      ]),
    ).toBe('name,note\r\nAda,"said ""hi"", left"\r\nBo,"two\nlines"');
  });

  it("writes empty, boolean, number, bigint and date cells", () => {
    expect(
      buildCsvFromRows([
        [
          null,
          undefined,
          true,
          0,
          -5,
          10n,
          new Date("2026-01-15T00:00:00Z"),
          new Date(""),
        ],
      ]),
    ).toBe(",,true,0,-5,10,2026-01-15T00:00:00.000Z,");
  });

  it("neutralizes formula text but leaves numbers alone", () => {
    expect(buildCsvFromRows([["=SUM(A1)", "+1", "-x", "@cmd", "\tx", -1]])).toBe(
      `"'=SUM(A1)","'+1","'-x","'@cmd","'\tx",-1`,
    );
    expect(buildCsvFromRows([["=1+1"]], { escapeFormulas: false })).toBe("=1+1");
  });

  it("supports another delimiter, LF endings and a byte-order mark", () => {
    expect(
      buildCsvFromRows(
        [
          ["a;b", "c"],
          ["d", "e"],
        ],
        { delimiter: ";", lineEnding: "\n" },
      ),
    ).toBe('"a;b";c\nd;e');
    expect(buildCsvFromRows([["é"]], { byteOrderMark: true })).toBe("\uFEFFé");
  });

  it("rejects a delimiter that would corrupt the file", () => {
    for (const delimiter of ['"', "\n", "", ",,"]) {
      expect(() => buildCsvFromRows([["a"]], { delimiter })).toThrow(TypeError);
    }
  });

  it("round-trips through parseCsvToRows and tolerates empty input", () => {
    const rows = [
      ["a", 'b "q"', "c,d"],
      ["", "line\r\nbreak", "ü"],
    ];
    expect(parseCsvToRows(buildCsvFromRows(rows, { escapeFormulas: false }))).toEqual(
      rows,
    );
    expect(buildCsvFromRows([])).toBe("");
    expect(buildCsvFromRows(null as never)).toBe("");
  });
});

describe("semicolons and tabs", () => {
  // Excel in semicolon locales split `a;b` into two columns when it guessed the delimiter.
  it("quotes a cell containing a semicolon or a tab", () => {
    expect(buildCsvFromRows([["a;b", "c\td", "plain"]], { escapeFormulas: false })).toBe(
      '"a;b","c\td",plain',
    );
  });

  it("matches the documented example", () => {
    expect(
      buildCsvFromRows([
        ["name", "note"],
        ["Ada", 'said "hi"; left'],
      ]),
    ).toBe('name,note\r\nAda,"said ""hi""; left"');
  });

  it("reads null rows and options as empty", () => {
    expect(buildCsvFromRows(null)).toBe("");
    expect(buildCsvFromRows([null, ["a"]], null as never)).toBe("\r\na");
  });
});
