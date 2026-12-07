const HTML_ESCAPES: Readonly<Record<string, string>> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/**
 * Escapes `& < > " '` so text can sit inside HTML element content or a quoted attribute
 * value without changing the markup. It does not make a value safe as a URL
 * (`javascript:` survives escaping), inside `<script>` or `<style>`, or in an unquoted
 * attribute — check those separately.
 *
 * @example escapeHtml("<b>Tom & Jerry's</b>") // "&lt;b&gt;Tom &amp; Jerry&#39;s&lt;/b&gt;"
 */
export function escapeHtml(text: string | null | undefined): string {
  return String(text ?? "").replace(
    /[&<>"']/g,
    (character) => HTML_ESCAPES[character] ?? character,
  );
}
