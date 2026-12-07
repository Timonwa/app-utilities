/**
 * Strips leading zeros from a string of digits, keeping one zero for an all-zero string.
 * Anything that isn't only digits comes back unchanged; `null` and `undefined` read as
 * empty.
 *
 * @example stripNumberLeadingZeros("0045") // "45"
 */
export function stripNumberLeadingZeros(value: string | null | undefined): string {
  // String(), so a number from an untyped caller reads as its digits instead of throwing.
  const text = String(value ?? "");
  if (!/^\d+$/.test(text)) return text;
  let start = 0;
  while (start < text.length - 1 && text[start] === "0") start += 1;
  return text.slice(start);
}
