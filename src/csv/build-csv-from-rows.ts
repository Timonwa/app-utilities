import { requireValidCsvDelimiter } from "./_shared.js";

export type CsvCell = string | number | boolean | bigint | Date | null | undefined;

export interface BuildCsvFromRowsOptions {
  delimiter?: string;
  lineEnding?: "\r\n" | "\n";
  escapeFormulas?: boolean;
  byteOrderMark?: boolean;
}

// The characters OWASP lists as starting a spreadsheet formula.
const FORMULA_TRIGGER = /^[=+\-@\t\r]/;

function formatCellText(cell: CsvCell): string {
  if (cell === null || cell === undefined) return "";
  if (cell instanceof Date) return Number.isNaN(cell.getTime()) ? "" : cell.toISOString();
  return String(cell);
}

/**
 * A CSV document from rows of cells, quoted per RFC 4180, with CRLF line endings unless
 * `lineEnding` says otherwise. Empty for `null`/`undefined`, ISO strings for dates. Text
 * starting `= + - @` or a tab gets a leading `'` so a spreadsheet won't run it as a formula
 * (`escapeFormulas: false` skips this). Throws a TypeError for an unsafe delimiter.
 *
 * @example buildCsvFromRows([["name", "note"], ["Ada", 'said "hi", left']]) // 'name,note\r\nAda,"said ""hi"", left"'
 */
export function buildCsvFromRows(
  rows: ReadonlyArray<ReadonlyArray<CsvCell>>,
  options: BuildCsvFromRowsOptions = {},
): string {
  const {
    delimiter = ",",
    lineEnding = "\r\n",
    escapeFormulas = true,
    byteOrderMark = false,
  } = options;
  requireValidCsvDelimiter(delimiter, "buildCsvFromRows");

  const encodeCell = (cell: CsvCell): string => {
    let text = formatCellText(cell);
    const isFormula =
      escapeFormulas && typeof cell === "string" && FORMULA_TRIGGER.test(text);
    if (isFormula) text = `'${text}`;
    const shouldQuote =
      isFormula ||
      text.includes(delimiter) ||
      text.includes('"') ||
      text.includes("\n") ||
      text.includes("\r");
    return shouldQuote ? `"${text.replaceAll('"', '""')}"` : text;
  };

  const body = (rows ?? [])
    .map((row) => (row ?? []).map(encodeCell).join(delimiter))
    .join(lineEnding);
  return byteOrderMark ? `\uFEFF${body}` : body;
}
