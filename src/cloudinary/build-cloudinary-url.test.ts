import { describe, expect, it } from "vitest";
import { HOST } from "./_test-helpers.js";
import { buildCloudinaryUrl } from "./index.js";

describe("buildCloudinaryUrl", () => {
  it("builds with and without a transform", () => {
    expect(
      buildCloudinaryUrl({ cloudName: "demo", publicId: "a/b", transform: "w_300" }),
    ).toBe(`${HOST}/demo/image/upload/w_300/a/b`);
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "a/b" })).toBe(
      `${HOST}/demo/image/upload/a/b`,
    );
  });

  it("treats a blank transform as none", () => {
    expect(
      buildCloudinaryUrl({ cloudName: "demo", publicId: "a", transform: "  " }),
    ).toBe(`${HOST}/demo/image/upload/a`);
  });

  it("honours the asset type", () => {
    expect(
      buildCloudinaryUrl({ cloudName: "demo", publicId: "a", assetType: "video" }),
    ).toBe(`${HOST}/demo/video/upload/a`);
  });
});

describe("buildCloudinaryUrl version", () => {
  it("puts a numeric or digit-string version before the public id", () => {
    expect(
      buildCloudinaryUrl({
        cloudName: "demo",
        publicId: "a/b",
        transform: "w_300",
        version: 1712345,
      }),
    ).toBe(`${HOST}/demo/image/upload/w_300/v1712345/a/b`);
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "a", version: "42" })).toBe(
      `${HOST}/demo/image/upload/v42/a`,
    );
  });

  it("treats a missing or empty version as no version", () => {
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "a", version: "" })).toBe(
      `${HOST}/demo/image/upload/a`,
    );
    expect(
      buildCloudinaryUrl({ cloudName: "demo", publicId: "a", version: undefined }),
    ).toBe(`${HOST}/demo/image/upload/a`);
  });

  it("returns an empty string for a version that isn't digits", () => {
    for (const version of ["v12", "1.5", "-1", "12a", 1.5, -1, Number.NaN, Infinity]) {
      expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "a", version })).toBe("");
    }
  });
});

describe("buildCloudinaryUrl public id encoding", () => {
  // Byte-for-byte what earlier releases produced: a changed URL is a new billed derivative.
  it("leaves an id of letters, digits, _, -, . and / untouched", () => {
    const publicId = "Blog-Covers/post_42/v2.final/a-b_c.D9";
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId })).toBe(
      `${HOST}/demo/image/upload/${publicId}`,
    );
  });

  it("encodes control characters and DEL", () => {
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "a\nb\u007fc" })).toBe(
      `${HOST}/demo/image/upload/a%0Ab%7Fc`,
    );
  });

  it("encodes the characters that break a URL or a srcset", () => {
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "my folder/a b" })).toBe(
      `${HOST}/demo/image/upload/my%20folder/a%20b`,
    );
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "a?b#c\\d\te" })).toBe(
      `${HOST}/demo/image/upload/a%3Fb%23c%5Cd%09e`,
    );
  });

  it("keeps escapes, unicode and other characters Cloudinary accepts as they were", () => {
    expect(
      buildCloudinaryUrl({ cloudName: "demo", publicId: "café/a%26b/x,y:z@w" }),
    ).toBe(`${HOST}/demo/image/upload/café/a%26b/x,y:z@w`);
  });
});

describe("buildCloudinaryUrl empty parts", () => {
  it("returns an empty string for an empty cloud name or public id", () => {
    expect(buildCloudinaryUrl({ cloudName: "", publicId: "a" })).toBe("");
    expect(buildCloudinaryUrl({ cloudName: "  ", publicId: "a" })).toBe("");
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "" })).toBe("");
    expect(
      buildCloudinaryUrl({ cloudName: "demo", publicId: "", transform: "w_1" }),
    ).toBe("");
  });
});
