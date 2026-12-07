import { requireValidCsvDelimiter } from "./_shared.js";

export type CsvCell = string | number | boolean | bigint | Date | null | undefined;

export interface BuildCsvFromRowsOptions {
  /** One character, not a quote or line break, else a TypeError. Defaults to ",". */
  delimiter?: string;
  /** Between rows; none follows the last. Defaults to "\r\n", as RFC 4180 specifies. */
  lineEnding?: "\r\n" | "\n";
  /** Prefixes ' to string cells starting = + - @, tab or CR. Defaults to true. */
  escapeFormulas?: boolean;
  /** Starts the file with U+FEFF so Excel reads it as UTF-8. Defaults to false. */
  byteOrderMark?: boolean;
}

// The characters OWASP lists as starting a spreadsheet formula.
const FORMULA_TRIGGER = /^[=+\-@\t\r]/;
// Besides the delimiter itself: line breaks and quotes per RFC 4180, and the `;` and tab that
// spreadsheets in many locales split on when they guess the delimiter.
const NEEDS_QUOTES = /["\r\n;\t]/;

function formatCellText(cell: CsvCell): string {
  if (cell === null || cell === undefined) return "";
  if (cell instanceof Date) return Number.isNaN(cell.getTime()) ? "" : cell.toISOString();
  return String(cell);
}

/**
 * A CSV document from rows of cells, quoted per RFC 4180, with CRLF line endings unless
 * `lineEnding` says otherwise. Empty for `null`/`undefined`, ISO strings for dates. A
 * cell with a `;` or tab is quoted too, so a spreadsheet set to split on those keeps it
 * whole, and text starting `= + - @`, a tab or a carriage return gets a leading `'` so it
 * won't run as a formula (`escapeFormulas: false` skips this). Throws a TypeError for an
 * unsafe delimiter.
 *
 * @example buildCsvFromRows([["name", "note"], ["Ada", "said \"hi\"; left"]]) // 'name,note\r\nAda,"said ""hi""; left"'
 */
export function buildCsvFromRows(
  rows: ReadonlyArray<ReadonlyArray<CsvCell> | null | undefined> | null | undefined,
  options: BuildCsvFromRowsOptions = {},
): string {
  const {
    delimiter = ",",
    lineEnding = "\r\n",
    escapeFormulas = true,
    byteOrderMark = false,
  } = options ?? {};
  requireValidCsvDelimiter(delimiter, "buildCsvFromRows");

  const encodeCell = (cell: CsvCell): string => {
    let text = formatCellText(cell);
    const isFormula =
      escapeFormulas && typeof cell === "string" && FORMULA_TRIGGER.test(text);
    if (isFormula) text = `'${text}`;
    const shouldQuote = isFormula || text.includes(delimiter) || NEEDS_QUOTES.test(text);
    return shouldQuote ? `"${text.replaceAll('"', '""')}"` : text;
  };

  const body = (rows ?? [])
    .map((row) => (row ?? []).map(encodeCell).join(delimiter))
    .join(lineEnding);
  return byteOrderMark ? `\uFEFF${body}` : body;
}
