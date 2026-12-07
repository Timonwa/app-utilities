export type SharePlatform =
  | "x"
  | "facebook"
  | "linkedin"
  | "whatsapp"
  | "telegram"
  | "reddit"
  | "email";

export interface BuildShareUrlOptions {
  /** An unknown platform gives "". */
  platform: SharePlatform;
  /** Facebook and LinkedIn read the title and image from its Open Graph tags. */
  url: string;
  /** Trimmed. The subject for email, the title for Reddit, before the URL on WhatsApp;
   *  Facebook and LinkedIn ignore it. */
  text?: string;
}

function buildShareQuery(params: Record<string, string | undefined>): string {
  return Object.entries(params)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}=${encodeURIComponent(value ?? "")}`)
    .join("&");
}

/**
 * The link that opens a platform's share screen for a URL, every value
 * `encodeURIComponent`-encoded. WhatsApp gets the text and URL in one field; email puts
 * the text in the subject. Facebook and LinkedIn ignore `text` and read the page's Open
 * Graph tags. `""` for an unknown platform or `null` options.
 *
 * @example buildShareUrl({ platform: "x", url: "https://example.com/post", text: "Read this" }) // "https://x.com/intent/tweet?text=Read%20this&url=https%3A%2F%2Fexample.com%2Fpost"
 */
export function buildShareUrl(options: BuildShareUrlOptions | null | undefined): string {
  const { platform, url, text }: Partial<BuildShareUrlOptions> = options ?? {};
  const pageUrl = String(url ?? "");
  const shareText = String(text ?? "").trim() || undefined;
  switch (platform) {
    case "x":
      return `https://x.com/intent/tweet?${buildShareQuery({ text: shareText, url: pageUrl })}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?${buildShareQuery({ u: pageUrl })}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?${buildShareQuery({ url: pageUrl })}`;
    case "whatsapp":
      return `https://wa.me/?${buildShareQuery({ text: [shareText, pageUrl].filter(Boolean).join(" ") })}`;
    case "telegram":
      return `https://t.me/share/url?${buildShareQuery({ url: pageUrl, text: shareText })}`;
    case "reddit":
      return `https://www.reddit.com/submit?${buildShareQuery({ url: pageUrl, title: shareText })}`;
    case "email":
      return `mailto:?${buildShareQuery({ subject: shareText, body: pageUrl })}`;
    default:
      return "";
  }
}
