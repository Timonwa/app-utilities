/**
 * The form to store and compare an email address in: trimmed, Unicode-normalized and
 * lowercased, so `Ada@Example.com` and `ada@example.com` are one account. The local part
 * is case-sensitive by RFC 5321, but mainstream providers ignore case. It does not
 * validate (use `validateEmail`) and does not strip Gmail dots or `+tags`, which are
 * separate mailboxes at other providers.
 *
 * @example normalizeEmailAddress("  Ada.Lovelace@Example.COM ") // "ada.lovelace@example.com"
 */
export function normalizeEmailAddress(email: string): string {
  return String(email ?? "")
    .trim()
    .normalize("NFC")
    .toLowerCase();
}
