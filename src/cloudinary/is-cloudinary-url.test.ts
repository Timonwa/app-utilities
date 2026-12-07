import { describe, expect, it } from "vitest";
import { HOST } from "./_test-helpers.js";
import { isCloudinaryUrl } from "./index.js";

describe("isCloudinaryUrl", () => {
  it("recognises the delivery host only", () => {
    expect(isCloudinaryUrl(`${HOST}/demo/image/upload/a.jpg`)).toBe(true);
    expect(isCloudinaryUrl("https://example.com/a.jpg")).toBe(false);
    expect(isCloudinaryUrl(undefined)).toBe(false);
    expect(isCloudinaryUrl(null)).toBe(false);
  });

  // The old substring check passed any URL that merely contained the host name.
  it("rejects look-alike hosts and URLs that only mention the host", () => {
    expect(isCloudinaryUrl("https://res.cloudinary.com.evil.example/d/a.jpg")).toBe(
      false,
    );
    expect(isCloudinaryUrl("https://evil.example/?next=res.cloudinary.com")).toBe(false);
    expect(isCloudinaryUrl("https://evilres.cloudinary.com/d/a.jpg")).toBe(false);
    expect(isCloudinaryUrl("https://res.cloudinary.com@evil.example/d/a.jpg")).toBe(
      false,
    );
  });

  it("accepts http and protocol-relative URLs, as it always has", () => {
    expect(isCloudinaryUrl("http://res.cloudinary.com/d/a.jpg")).toBe(true);
    expect(isCloudinaryUrl("//res.cloudinary.com/d/a.jpg")).toBe(true);
  });

  it("still rejects look-alike hosts behind http and protocol-relative prefixes", () => {
    expect(isCloudinaryUrl("http://res.cloudinary.com.evil.example/d/a.jpg")).toBe(false);
    expect(isCloudinaryUrl("//res.cloudinary.com.evil.example/d/a.jpg")).toBe(false);
    expect(isCloudinaryUrl("//evil.example/?next=res.cloudinary.com")).toBe(false);
    expect(isCloudinaryUrl("//res.cloudinary.com@evil.example/d/a.jpg")).toBe(false);
  });

  it("rejects other relative, non-web and empty URLs", () => {
    expect(isCloudinaryUrl("res.cloudinary.com/d/a.jpg")).toBe(false);
    expect(isCloudinaryUrl("/res.cloudinary.com/d/a.jpg")).toBe(false);
    expect(isCloudinaryUrl("ftp://res.cloudinary.com/d/a.jpg")).toBe(false);
    expect(isCloudinaryUrl("")).toBe(false);
  });

  it("matches the host case-insensitively, as URLs do", () => {
    expect(isCloudinaryUrl("https://RES.Cloudinary.com/d/a.jpg")).toBe(true);
  });
});
