import { describe, expect, it } from "vitest";
import { HOST } from "./_test-helpers.js";
import { buildCloudinaryUrlVariants } from "./index.js";

describe("buildCloudinaryUrlVariants", () => {
  it("returns one URL per named variant, keyed by the map passed in", () => {
    const urls = buildCloudinaryUrlVariants({
      cloudName: "demo",
      publicId: "events/e1/p2",
      variants: {
        thumbnail: "c_limit,w_300/f_auto/q_auto",
        preview: "t_watermark_v1/f_auto/q_auto",
      },
    });

    expect(urls.thumbnail).toBe(
      `${HOST}/demo/image/upload/c_limit,w_300/f_auto/q_auto/v1/events/e1/p2`,
    );
    expect(urls.preview).toBe(
      `${HOST}/demo/image/upload/t_watermark_v1/f_auto/q_auto/v1/events/e1/p2`,
    );
    expect(Object.keys(urls)).toEqual(["thumbnail", "preview"]);
  });

  it("puts the version in every variant and honours the asset type", () => {
    expect(
      buildCloudinaryUrlVariants({
        cloudName: "demo",
        publicId: "clips/intro",
        version: 1712345678,
        assetType: "video",
        variants: { small: "c_limit,w_480", original: "" },
      }),
    ).toEqual({
      small: `${HOST}/demo/video/upload/c_limit,w_480/v1712345678/clips/intro`,
      original: `${HOST}/demo/video/upload/v1712345678/clips/intro`,
    });
  });

  it("keeps a variant named __proto__ as an ordinary key", () => {
    const urls = buildCloudinaryUrlVariants({
      cloudName: "demo",
      publicId: "a",
      variants: JSON.parse('{"__proto__": "w_1"}'),
    });
    expect(Object.hasOwn(urls, "__proto__")).toBe(true);
    expect(Object.getPrototypeOf(urls)).toBe(Object.prototype);
  });
});

describe("buildCloudinaryUrlVariants empty parts", () => {
  it("returns an empty URL per variant for an empty cloud name or a bad version", () => {
    expect(
      buildCloudinaryUrlVariants({
        cloudName: "",
        publicId: "a",
        variants: { thumb: "w_1" },
      }),
    ).toEqual({ thumb: "" });
    expect(
      buildCloudinaryUrlVariants({
        cloudName: "demo",
        publicId: "a",
        version: "v1",
        variants: { thumb: "w_1" },
      }),
    ).toEqual({ thumb: "" });
  });

  it("reads null variants as none", () => {
    expect(
      buildCloudinaryUrlVariants({ cloudName: "demo", publicId: "a", variants: null }),
    ).toEqual({});
  });

  it("returns an empty object for null or undefined options", () => {
    expect(buildCloudinaryUrlVariants(null)).toEqual({});
    expect(buildCloudinaryUrlVariants(undefined)).toEqual({});
  });
});
