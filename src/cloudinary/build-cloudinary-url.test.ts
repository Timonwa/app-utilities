import { describe, expect, it } from "vitest";
import { HOST } from "./_test-helpers.js";
import { buildCloudinaryUrl } from "./index.js";

describe("buildCloudinaryUrl", () => {
  it("builds with and without a transform", () => {
    expect(
      buildCloudinaryUrl({ cloudName: "demo", publicId: "a/b", transform: "w_300" }),
    ).toBe(`${HOST}/demo/image/upload/w_300/v1/a/b`);
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "a/b" })).toBe(
      `${HOST}/demo/image/upload/v1/a/b`,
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
  // The id is byte-for-byte what earlier releases produced; only the `v1/` ahead of a folder is new.
  it("leaves an id of letters, digits, _, -, . and / untouched", () => {
    const publicId = "Blog-Covers/post_42/v2.final/a-b_c.D9";
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId })).toBe(
      `${HOST}/demo/image/upload/v1/${publicId}`,
    );
  });

  it("encodes control characters and DEL", () => {
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "a\nb\u007fc" })).toBe(
      `${HOST}/demo/image/upload/a%0Ab%7Fc`,
    );
  });

  it("encodes the characters that break a URL or a srcset", () => {
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "my folder/a b" })).toBe(
      `${HOST}/demo/image/upload/v1/my%20folder/a%20b`,
    );
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "a?b#c\\d\te" })).toBe(
      `${HOST}/demo/image/upload/a%3Fb%23c%5Cd%09e`,
    );
  });

  it("keeps escapes, unicode and other characters Cloudinary accepts as they were", () => {
    expect(
      buildCloudinaryUrl({ cloudName: "demo", publicId: "café/a%26b/x,y:z@w" }),
    ).toBe(`${HOST}/demo/image/upload/v1/café/a%26b/x,y:z@w`);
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

describe("buildCloudinaryUrl folder ids", () => {
  // Cloudinary's SDKs add v1 too: without it, a first folder like e_commerce reads as an effect.
  it("adds v1 ahead of an id with a folder and no version", () => {
    for (const publicId of ["e_commerce/shoe", "u_123/a", "t_shirts/a", "v2/a"]) {
      expect(buildCloudinaryUrl({ cloudName: "demo", publicId })).toBe(
        `${HOST}/demo/image/upload/v1/${publicId}`,
      );
    }
  });

  it("uses the given version instead of v1, and adds none to an id without a folder", () => {
    expect(
      buildCloudinaryUrl({ cloudName: "demo", publicId: "e_commerce/shoe", version: 7 }),
    ).toBe(`${HOST}/demo/image/upload/v7/e_commerce/shoe`);
    expect(buildCloudinaryUrl({ cloudName: "demo", publicId: "e_commerce" })).toBe(
      `${HOST}/demo/image/upload/e_commerce`,
    );
  });
});

describe("buildCloudinaryUrl invalid options", () => {
  it("returns an empty string for null or undefined options", () => {
    expect(buildCloudinaryUrl(null)).toBe("");
    expect(buildCloudinaryUrl(undefined)).toBe("");
  });

  it("returns an empty string for a cloud name that isn't letters, digits, - and _", () => {
    for (const cloudName of ["a/b", "a b", " demo", "demo?x", "a.b", "x".repeat(129)]) {
      expect(buildCloudinaryUrl({ cloudName, publicId: "x" }), cloudName).toBe("");
    }
    expect(buildCloudinaryUrl({ cloudName: "my-cloud_2", publicId: "x" })).toBe(
      `${HOST}/my-cloud_2/image/upload/x`,
    );
  });
});
