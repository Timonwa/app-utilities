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

/**
 * Not a sanitizer — never use the output as safe HTML; it removes anything that looks like a tag, for a plain-text excerpt.
 *
 * `<script>` and `<style>` elements are dropped with their contents. It is a pattern
 * match, not a parser: sanitize markup you will render with a real parser (DOMPurify)
 * next to the code that owns your allowed-tag policy.
 *
 * @example stripHtmlTagsFromString("<p>Hello</p>") // "Hello"
 */
export function stripHtmlTagsFromString(value: string | null | undefined): string {
  if (!value) return "";
  // `[^<>]`, not `[^>]`, so a run of unclosed `<` can't make each match rescan the rest.
  return dropScriptAndStyleElements(String(value))
    .replace(/<[^<>]*>/g, "")
    .trim();
}
