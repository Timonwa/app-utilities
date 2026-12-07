/** Throws unless the delimiter is one character that cannot also mean a quote or a line break. */
export function requireValidCsvDelimiter(delimiter: string, functionName: string): void {
  if (
    delimiter.length !== 1 ||
    delimiter === '"' ||
    delimiter === "\r" ||
    delimiter === "\n"
  ) {
    throw new TypeError(
      `${functionName}: delimiter must be one character other than a quote or line break`,
    );
  }
}
