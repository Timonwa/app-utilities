// A Map, not an object, so "&constructor;" cannot reach Object.prototype.
const NAMED_ENTITIES = new Map<string, string>([
  ["amp", "&"],
  ["AMP", "&"],
  ["lt", "<"],
  ["LT", "<"],
  ["gt", ">"],
  ["GT", ">"],
  ["quot", '"'],
  ["QUOT", '"'],
  ["apos", "'"],
  ["nbsp", "\u00a0"],
  ["shy", "\u00ad"],
  ["copy", "©"],
  ["reg", "®"],
  ["trade", "™"],
  ["hellip", "…"],
  ["mdash", "—"],
  ["ndash", "–"],
  ["lsquo", "‘"],
  ["rsquo", "’"],
  ["ldquo", "“"],
  ["rdquo", "”"],
  ["laquo", "«"],
  ["raquo", "»"],
  ["bull", "•"],
  ["middot", "·"],
  ["euro", "€"],
  ["pound", "£"],
  ["yen", "¥"],
  ["cent", "¢"],
  ["deg", "°"],
  ["times", "×"],
  ["divide", "÷"],
  ["plusmn", "±"],
  ["sect", "§"],
  ["para", "¶"],
  ["frac12", "½"],
  ["frac14", "¼"],
  ["frac34", "¾"],
]);

const ENTITY_PATTERN =
  /&(?:#[xX]([0-9a-fA-F]{1,6})|#(\d{1,7})|([A-Za-z][A-Za-z0-9]{1,31}));/g;
const REPLACEMENT_CHARACTER = "\ufffd";

function decodeCodePoint(codePoint: number): string {
  // What an HTML parser does with null, surrogates and values past Unicode's range.
  const isInvalid =
    codePoint === 0 ||
    codePoint > 0x10ffff ||
    (codePoint >= 0xd800 && codePoint <= 0xdfff);
  return isInvalid ? REPLACEMENT_CHARACTER : String.fromCodePoint(codePoint);
}

/**
 * Decodes HTML character references back to text: numeric ones (`&#39;`, `&#x2019;`)
 * and the common named ones (`&amp;`, `&nbsp;`, `&mdash;`…). One pass, so `&amp;lt;`
 * becomes the literal `&lt;`, never `<`. Unknown names are left as written.
 *
 * @example decodeHtmlEntities("Tom &amp; Jerry&#39;s &mdash; &#x1F600;") // "Tom & Jerry's — 😀"
 */
export function decodeHtmlEntities(text: string | null | undefined): string {
  return String(text ?? "").replace(
    ENTITY_PATTERN,
    (
      entity,
      hex: string | undefined,
      decimal: string | undefined,
      name: string | undefined,
    ) => {
      if (hex !== undefined) return decodeCodePoint(Number.parseInt(hex, 16));
      if (decimal !== undefined) return decodeCodePoint(Number.parseInt(decimal, 10));
      return NAMED_ENTITIES.get(name ?? "") ?? entity;
    },
  );
}
