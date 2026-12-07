import { describe, expect, it } from "vitest";
import { extractSocialUsername } from "./index.js";

describe("extractSocialUsername", () => {
  it("accepts a URL, an @handle, or a bare handle", () => {
    expect(extractSocialUsername("https://instagram.com/timonwa/")).toBe("timonwa");
    expect(extractSocialUsername("www.x.com/timonwa?ref=x")).toBe("timonwa");
    expect(extractSocialUsername("@timonwa")).toBe("timonwa");
    expect(extractSocialUsername("timonwa")).toBe("timonwa");
    expect(extractSocialUsername("@timonwa.bsky.social")).toBe("timonwa.bsky.social");
  });

  it("cuts everything after the handle segment", () => {
    expect(extractSocialUsername("https://x.com/timonwa/status/123")).toBe("timonwa");
    expect(extractSocialUsername("https://instagram.com/timonwa#reels")).toBe("timonwa");
    expect(extractSocialUsername("timonwa?ref=bio")).toBe("timonwa");
  });

  it("handles platforms that put @ in the URL path", () => {
    expect(extractSocialUsername("https://tiktok.com/@timonwa")).toBe("timonwa");
    expect(extractSocialUsername("https://threads.net/@timonwa")).toBe("timonwa");
    expect(extractSocialUsername("https://www.threads.com/@timonwa/post/abc")).toBe(
      "timonwa",
    );
    expect(extractSocialUsername("https://youtube.com/@timonwa/videos")).toBe("timonwa");
  });

  it("trims surrounding whitespace first", () => {
    expect(extractSocialUsername("  @timonwa  ")).toBe("timonwa");
  });

  it("skips LinkedIn's /in/ and /company/ prefixes, on any country subdomain", () => {
    expect(extractSocialUsername("https://linkedin.com/in/timonwa")).toBe("timonwa");
    expect(extractSocialUsername("https://uk.linkedin.com/in/timonwa/")).toBe("timonwa");
    expect(extractSocialUsername("linkedin.com/company/acme")).toBe("acme");
    expect(extractSocialUsername("https://linkedin.com/feed/")).toBeUndefined();
  });

  // Every Bluesky profile used to come back as "profile".
  it("reads the handle after Bluesky's /profile/", () => {
    expect(extractSocialUsername("https://bsky.app/profile/timonwa.bsky.social")).toBe(
      "timonwa.bsky.social",
    );
    expect(extractSocialUsername("https://bsky.app/search?q=x")).toBeUndefined();
  });

  // m.facebook.com and an uppercase scheme used to return the domain.
  it("reads mobile subdomains and any letter case in the scheme and host", () => {
    expect(extractSocialUsername("https://m.facebook.com/timonwa")).toBe("timonwa");
    expect(extractSocialUsername("https://mobile.twitter.com/timonwa")).toBe("timonwa");
    expect(extractSocialUsername("HTTPS://WWW.INSTAGRAM.COM/timonwa")).toBe("timonwa");
    expect(extractSocialUsername("http://fb.com/timonwa")).toBe("timonwa");
  });

  it("reads a Facebook profile.php id", () => {
    expect(extractSocialUsername("https://facebook.com/profile.php?id=100012345")).toBe(
      "100012345",
    );
  });

  it("reads YouTube's legacy /c/ and /user/ names but not a /channel/ id", () => {
    expect(extractSocialUsername("https://youtube.com/c/timonwa")).toBe("timonwa");
    expect(extractSocialUsername("https://m.youtube.com/user/timonwa")).toBe("timonwa");
    expect(extractSocialUsername("https://youtube.com/channel/UCabc123")).toBeUndefined();
  });

  it("returns undefined for a page that names no profile", () => {
    expect(extractSocialUsername("https://instagram.com/p/Cx1y2z")).toBeUndefined();
    expect(extractSocialUsername("https://x.com/i/flow/login")).toBeUndefined();
    expect(extractSocialUsername("https://github.com/")).toBeUndefined();
    expect(extractSocialUsername("instagram.com")).toBeUndefined();
  });

  it("reads GitHub users and organizations", () => {
    expect(extractSocialUsername("github.com/timonwa/app-utilities")).toBe("timonwa");
    expect(extractSocialUsername("https://github.com/orgs/acme/people")).toBe("acme");
  });

  // An unknown host used to come back as its own domain.
  it("returns undefined for a site it does not know", () => {
    expect(extractSocialUsername("https://example.com/timonwa")).toBeUndefined();
    expect(extractSocialUsername("example.com/timonwa")).toBeUndefined();
    expect(
      extractSocialUsername("https://instagram.com.evil.example/timonwa"),
    ).toBeUndefined();
    expect(extractSocialUsername("https://exa mple.com/timonwa")).toBeUndefined();
  });

  it("reads null and undefined as empty instead of throwing", () => {
    expect(extractSocialUsername(null)).toBeUndefined();
    expect(extractSocialUsername(undefined)).toBeUndefined();
    expect(extractSocialUsername("")).toBeUndefined();
  });

  it("runs in linear time on long input", () => {
    expect(extractSocialUsername(`${"?".repeat(200_000)}\n`)).toBeUndefined();
    expect(extractSocialUsername(`x.com/${"a".repeat(200_000)}`)).toBeUndefined();
    expect(extractSocialUsername("a".repeat(200_000))).toBeUndefined();
    expect(extractSocialUsername(`${"a.".repeat(100_000)}!`)).toBeUndefined();
    expect(
      extractSocialUsername(`bsky.app/profile/did:plc:${"a".repeat(200_000)}`),
    ).toBeUndefined();
  });

  // Anything typed into the field came back as a "handle", ready to be rendered into a link.
  it("returns undefined for text that is not a handle", () => {
    expect(extractSocialUsername("javascript:alert(1)")).toBeUndefined();
    expect(extractSocialUsername("mailto:a@b.com")).toBeUndefined();
    expect(extractSocialUsername("<script>")).toBeUndefined();
    expect(extractSocialUsername("jane doe")).toBeUndefined();
    expect(extractSocialUsername("@jane@mastodon.social")).toBeUndefined();
    expect(extractSocialUsername("https://x.com/%3Cscript%3E")).toBeUndefined();
    expect(extractSocialUsername("https://instagram.com/jane%20doe")).toBeUndefined();
    expect(extractSocialUsername("jane\u200Bdoe")).toBeUndefined();
  });

  it("accepts handles up to 253 characters, the longest a Bluesky domain handle can be", () => {
    expect(extractSocialUsername("a".repeat(253))).toBe("a".repeat(253));
    expect(extractSocialUsername("a".repeat(254))).toBeUndefined();
  });

  it("accepts handles in any script, with dots, underscores, hyphens and middle dots", () => {
    expect(extractSocialUsername("@josé_núñez")).toBe("josé_núñez");
    expect(extractSocialUsername("https://youtube.com/@ana·lia")).toBe("ana·lia");
    expect(extractSocialUsername("https://youtube.com/@%E5%B1%B1%E7%94%B0")).toBe("山田");
    expect(extractSocialUsername("@محمد")).toBe("محمد");
    expect(extractSocialUsername("@नमस्ते")).toBe("नमस्ते");
    expect(extractSocialUsername("linkedin.com/in/jane-doe-1a2b3c")).toBe(
      "jane-doe-1a2b3c",
    );
  });

  it("reads a Bluesky profile named by its DID", () => {
    expect(
      extractSocialUsername("https://bsky.app/profile/did:plc:z72i7hdynmk6r22z27h6tvur"),
    ).toBe("did:plc:z72i7hdynmk6r22z27h6tvur");
    expect(extractSocialUsername("https://x.com/did:plc:abc")).toBeUndefined();
    expect(extractSocialUsername("did:plc:abc")).toBeUndefined();
  });

  // An `extract*` returns undefined for "not there"; it returned "".
  it("returns undefined, not an empty string, when there is no handle", () => {
    expect(extractSocialUsername("@")).toBeUndefined();
    expect(extractSocialUsername("   ")).toBeUndefined();
  });
});
