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

  it("returns an empty string for a page that names no profile", () => {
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
  it("returns an empty string for a site it does not know", () => {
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
    expect(extractSocialUsername(`x.com/${"a".repeat(200_000)}`)).toHaveLength(200_000);
  });

  // An `extract*` returns undefined for "not there"; it returned "".
  it("returns undefined, not an empty string, when there is no handle", () => {
    expect(extractSocialUsername("@")).toBeUndefined();
    expect(extractSocialUsername("   ")).toBeUndefined();
  });
});
