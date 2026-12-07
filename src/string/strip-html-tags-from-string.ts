function dropScriptAndStyleElements(html: string): string {
  const openingTag = /<(script|style)\b[^<>]*>/gi;
  let result = "";
  let position = 0;
  for (let opening = openingTag.exec(html); opening; opening = openingTag.exec(html)) {
    result += html.slice(position, opening.index);
    const closingTag =
      opening[1]?.toLowerCase() === "style" ? /<\/style\s*>/gi : /<\/script\s*>/gi;
    closingTag.lastIndex = openingTag.lastIndex;
    // An unclosed element runs to the end of the document, as it does in a browser.
    if (!closingTag.exec(html)) return result;
    position = closingTag.lastIndex;
    openingTag.lastIndex = position;
  }
  return result + html.slice(position);
}

// Tags that start a new line or cell when rendered, so the words either side stay apart.
const BLOCK_TAG_NAME =
  /^(?:article|blockquote|br|div|footer|h[1-6]|header|hr|li|ol|p|pre|section|table|td|th|tr|ul)$/;
const TAG_NAME = /^\/?\s*([a-z][a-z0-9]*)/i;
// `[^<>]`, not `[^>]`, so a run of unclosed `<` can't make each match rescan the rest.
const TAG = /<([^<>]*)>/g;

function isBlockTag(tagContent: string): boolean {
  const name = TAG_NAME.exec(tagContent)?.[1];
  return name !== undefined && BLOCK_TAG_NAME.test(name.toLowerCase());
}

function removeTags(html: string): string {
  const pieces: string[] = [];
  let position = 0;
  let isSpaceOwed = false;
  const appendText = (text: string): void => {
    if (!isSpaceOwed) {
      if (text) pieces.push(text);
      return;
    }
    const trimmedText = text.trimStart();
    // Whitespace between two block tags joins the one space they already owe.
    if (!trimmedText) return;
    // Each piece is trimmed or dropped at most once, which keeps the whole pass linear.
    let last = pieces.pop()?.trimEnd();
    while (last === "") last = pieces.pop()?.trimEnd();
    if (last !== undefined) pieces.push(last, " ");
    pieces.push(trimmedText);
    isSpaceOwed = false;
  };
  for (const match of html.matchAll(TAG)) {
    appendText(html.slice(position, match.index));
    position = match.index + match[0].length;
    if (isBlockTag(match[1] ?? "")) isSpaceOwed = true;
  }
  appendText(html.slice(position));
  return pieces.join("");
}

/**
 * Not a sanitizer — never use the output as safe HTML; it removes anything that looks like a tag, for a plain-text excerpt.
 *
 * `<script>` and `<style>` elements are dropped with their contents. Block tags (`p`, `div`,
 * `br`, `li`, headings, table cells…) become one space so words don't run together; inline
 * tags vanish. A pattern match, not a parser: sanitize markup you render with DOMPurify.
 *
 * @example stripHtmlTagsFromString("<p>Hello</p>") // "Hello"
 */
export function stripHtmlTagsFromString(value: string | null | undefined): string {
  if (!value) return "";
  return removeTags(dropScriptAndStyleElements(String(value))).trim();
}
