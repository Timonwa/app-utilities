import { requireValidCsvDelimiter } from "./_shared.js";

export interface ParseCsvToRowsOptions {
  /** One character, not a quote or line break, else a TypeError. Defaults to ",". */
  delimiter?: string;
}

/**
 * Rows of string cells from CSV text, per RFC 4180: quoted fields may hold delimiters,
 * line breaks and doubled quotes; any line ending works; a byte-order mark is dropped.
 * Malformed input (an unclosed quote, a stray quote, text after a closing quote) returns
 * `null` rather than a guess. One linear pass, so large files are safe. Throws a TypeError
 * for an unsafe delimiter.
 *
 * @example parseCsvToRows('name,note\r\nAda,"said ""hi"", left"') // [["name", "note"], ["Ada", 'said "hi", left']]
 */
export function parseCsvToRows(
  text: string | null | undefined,
  options: ParseCsvToRowsOptions = {},
): string[][] | null {
  const delimiter = options?.delimiter ?? ",";
  requireValidCsvDelimiter(delimiter, "parseCsvToRows");

  const input = String(text ?? "").replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let isInQuotes = false;
  let isAfterClosingQuote = false;
  let isAtFieldStart = true;

  const endField = () => {
    row.push(field);
    field = "";
    isAfterClosingQuote = false;
    isAtFieldStart = true;
  };

  for (let index = 0; index < input.length; index += 1) {
    const character = input[index];

    if (isInQuotes) {
      if (character !== '"') {
        field += character;
      } else if (input[index + 1] === '"') {
        field += '"';
        index += 1;
      } else {
        isInQuotes = false;
        isAfterClosingQuote = true;
      }
      continue;
    }

    if (character === delimiter) {
      endField();
    } else if (character === "\n" || character === "\r") {
      endField();
      rows.push(row);
      row = [];
      if (character === "\r" && input[index + 1] === "\n") index += 1;
    } else if (isAfterClosingQuote) {
      return null;
    } else if (character === '"') {
      if (!isAtFieldStart) return null;
      isInQuotes = true;
      isAtFieldStart = false;
    } else {
      field += character;
      isAtFieldStart = false;
    }
  }

  if (isInQuotes) return null;
  if (row.length > 0 || field !== "" || isAfterClosingQuote) {
    endField();
    rows.push(row);
  }
  return rows;
}
