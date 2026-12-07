interface SocialHostRule {
  handlePrefixes?: readonly string[];
  isPrefixRequired?: boolean;
  reservedSegments?: readonly string[];
  profileIdSegment?: string;
  acceptsDid?: boolean;
}

const X_RULE: SocialHostRule = {
  reservedSegments: [
    "i",
    "home",
    "intent",
    "search",
    "hashtag",
    "explore",
    "settings",
    "share",
  ],
};
const FACEBOOK_RULE: SocialHostRule = {
  reservedSegments: [
    "groups",
    "pages",
    "people",
    "events",
    "watch",
    "share",
    "sharer.php",
  ],
  profileIdSegment: "profile.php",
};
const THREADS_RULE: SocialHostRule = { reservedSegments: ["search", "t"] };

const SOCIAL_HOST_RULES: Readonly<Record<string, SocialHostRule>> = {
  "instagram.com": {
    reservedSegments: [
      "p",
      "reel",
      "reels",
      "stories",
      "explore",
      "accounts",
      "direct",
      "tv",
    ],
  },
  "x.com": X_RULE,
  "twitter.com": X_RULE,
  "facebook.com": FACEBOOK_RULE,
  "fb.com": FACEBOOK_RULE,
  "tiktok.com": { reservedSegments: ["tag", "discover", "music", "explore", "video"] },
  "linkedin.com": {
    handlePrefixes: ["in", "company", "school", "showcase"],
    isPrefixRequired: true,
  },
  "threads.net": THREADS_RULE,
  "threads.com": THREADS_RULE,
  "bsky.app": { handlePrefixes: ["profile"], isPrefixRequired: true, acceptsDid: true },
  "github.com": {
    handlePrefixes: ["orgs", "sponsors"],
    reservedSegments: [
      "settings",
      "features",
      "topics",
      "marketplace",
      "explore",
      "search",
    ],
  },
  "youtube.com": {
    handlePrefixes: ["c", "user"],
    reservedSegments: [
      "channel",
      "watch",
      "playlist",
      "results",
      "shorts",
      "feed",
      "embed",
    ],
  },
};

const HAS_SCHEME = /^[a-z][a-z0-9+.-]*:\/\//i;
// Letters in any script, digits, "." (Bluesky domains), "_", "-" and YouTube's "·"; 253 fits a Bluesky domain handle.
const HANDLE = /^[\p{L}\p{M}\p{N}._\u00B7-]{1,253}$/u;
// Bluesky profile URLs can name the account by its DID instead of its handle.
const BLUESKY_DID = /^did:(?:plc|web):[a-z0-9._-]{1,253}$/i;
// The subdomains a platform serves the same profiles from: www., m., mobile. and countries (uk.linkedin.com).
const ALIAS_SUBDOMAIN = /^(?:www|m|mobile|[a-z]{2})\.(.+)$/;

function findSocialHostRule(hostname: string): SocialHostRule | undefined {
  if (Object.hasOwn(SOCIAL_HOST_RULES, hostname)) return SOCIAL_HOST_RULES[hostname];
  const parentHost = ALIAS_SUBDOMAIN.exec(hostname)?.[1];
  if (parentHost && Object.hasOwn(SOCIAL_HOST_RULES, parentHost)) {
    return SOCIAL_HOST_RULES[parentHost];
  }
  return undefined;
}

function decodePathSegment(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function stripLeadingAt(handle: string): string {
  return handle.startsWith("@") ? handle.slice(1) : handle;
}

function readHandleFromUrl(text: string): string {
  let url: URL;
  try {
    url = new URL(HAS_SCHEME.test(text) ? text : `https://${text.replace(/^\/\//, "")}`);
  } catch {
    return "";
  }
  const rule = findSocialHostRule(url.hostname);
  if (!rule) return "";
  const handle = readHandleFromPath(url, rule);
  return HANDLE.test(handle) || (rule.acceptsDid && BLUESKY_DID.test(handle))
    ? handle
    : "";
}

function readHandleFromPath(url: URL, rule: SocialHostRule): string {
  const [firstSegment = "", secondSegment = ""] = url.pathname
    .split("/")
    .filter(Boolean)
    .map(decodePathSegment);
  const firstSegmentKey = firstSegment.toLowerCase();
  if (rule.profileIdSegment && firstSegmentKey === rule.profileIdSegment) {
    return url.searchParams.get("id") ?? "";
  }
  if (rule.handlePrefixes?.includes(firstSegmentKey)) {
    return stripLeadingAt(secondSegment);
  }
  if (rule.isPrefixRequired || rule.reservedSegments?.includes(firstSegmentKey)) {
    return "";
  }
  return stripLeadingAt(firstSegment);
}

/**
 * Pulls a handle out of whatever a user pasted into a "social link" field — a profile URL, a bare `@handle`, or the handle alone.
 *
 * Reads Instagram, X/Twitter, Facebook, TikTok, LinkedIn, Threads, Bluesky, GitHub and YouTube
 * URLs, with or without the scheme or a `www.`, `m.`, `mobile.` or country subdomain. Returns
 * `undefined` for another site, a URL naming no profile (an Instagram post, a YouTube `/channel/`),
 * or anything but 1–253 letters, digits, `.`, `_`, `-` or `·` ("jane doe", "mailto:a@b.com").
 *
 * @example extractSocialUsername("https://instagram.com/timonwa/") // "timonwa"
 * @example extractSocialUsername("@timonwa") // "timonwa"
 */
export function extractSocialUsername(
  value: string | null | undefined,
): string | undefined {
  const text = String(value ?? "").trim();
  if (HAS_SCHEME.test(text) || text.includes("/")) {
    return readHandleFromUrl(text) || undefined;
  }
  const queryStartIndex = text.search(/[?#]/);
  const handle = stripLeadingAt(
    queryStartIndex === -1 ? text : text.slice(0, queryStartIndex),
  );
  // A bare host such as "instagram.com" is a link with no handle, not a handle.
  if (findSocialHostRule(handle.toLowerCase())) return undefined;
  return HANDLE.test(handle) ? handle : undefined;
}
