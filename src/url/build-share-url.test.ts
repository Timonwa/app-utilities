import { describe, expect, it } from "vitest";
import { buildShareUrl } from "./index.js";

const pageUrl = "https://example.com/post?a=1&b=2";

describe("buildShareUrl", () => {
  it("uses each platform's share endpoint", () => {
    expect(buildShareUrl({ platform: "x", url: pageUrl, text: "Read this" })).toBe(
      "https://x.com/intent/tweet?text=Read%20this&url=https%3A%2F%2Fexample.com%2Fpost%3Fa%3D1%26b%3D2",
    );
    expect(buildShareUrl({ platform: "facebook", url: pageUrl })).toMatch(
      /^https:\/\/www\.facebook\.com\/sharer\/sharer\.php\?u=https%3A/,
    );
    expect(buildShareUrl({ platform: "linkedin", url: pageUrl, text: "ignored" })).toBe(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`,
    );
    expect(buildShareUrl({ platform: "telegram", url: pageUrl, text: "Hi" })).toBe(
      `https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=Hi`,
    );
    expect(buildShareUrl({ platform: "reddit", url: pageUrl, text: "Hi" })).toBe(
      `https://www.reddit.com/submit?url=${encodeURIComponent(pageUrl)}&title=Hi`,
    );
  });

  it("joins text and URL where the platform has one field", () => {
    expect(buildShareUrl({ platform: "whatsapp", url: pageUrl, text: "Read this" })).toBe(
      `https://wa.me/?text=${encodeURIComponent(`Read this ${pageUrl}`)}`,
    );
  });

  it("encodes spaces as %20 for mailto", () => {
    expect(buildShareUrl({ platform: "email", url: pageUrl, text: "A & B" })).toBe(
      `mailto:?subject=A%20%26%20B&body=${encodeURIComponent(pageUrl)}`,
    );
  });

  it("omits blank text and returns empty for an unknown platform", () => {
    expect(buildShareUrl({ platform: "x", url: pageUrl, text: "  " })).toBe(
      `https://x.com/intent/tweet?url=${encodeURIComponent(pageUrl)}`,
    );
    expect(buildShareUrl({ platform: "myspace" as never, url: pageUrl })).toBe("");
  });
});

describe("buildShareUrl with null options", () => {
  it("returns an empty string for null or undefined options", () => {
    expect(buildShareUrl(null)).toBe("");
    expect(buildShareUrl(undefined)).toBe("");
  });
});
