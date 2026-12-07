import { describe, expect, it } from "vitest";
import { HOST } from "./_test-helpers.js";
import {
  buildCloudinaryBlurUrl,
  buildCloudinaryPublicId,
  buildCloudinaryResizedUrl,
  buildCloudinarySrcset,
  buildCloudinaryUrl,
  extractPublicIdFromCloudinaryUrl,
} from "./index.js";

describe("extractPublicIdFromCloudinaryUrl", () => {
  it("inverts buildCloudinaryUrl through transforms, versions, and extensions", () => {
    expect(
      extractPublicIdFromCloudinaryUrl(
        `${HOST}/demo/image/upload/w_300,q_auto/v1712345/events/e1/p2.jpg`,
      ),
    ).toBe("events/e1/p2");
    const built = buildCloudinaryUrl({ cloudName: "demo", publicId: "a/b" });
    expect(extractPublicIdFromCloudinaryUrl(built)).toBe("a/b");
  });

  it("does not eat a folder that merely looks odd", () => {
    expect(extractPublicIdFromCloudinaryUrl(`${HOST}/d/image/upload/folder/a.png`)).toBe(
      "folder/a",
    );
    expect(extractPublicIdFromCloudinaryUrl("https://example.com/a.jpg")).toBeUndefined();
  });

  // Any `word_word` folder used to be skipped as a transform: a wrong id passed to destroy.
  it("keeps an underscored folder as part of the id", () => {
    expect(
      extractPublicIdFromCloudinaryUrl(`${HOST}/d/image/upload/user_uploads/a.jpg`),
    ).toBe("user_uploads/a");
  });

  it("round-trips buildCloudinaryUrl for ids with underscores and folders", () => {
    const publicIds = ["user_uploads/my_photo", "events/ev_1/ph_2", "my_photo", "a/b/c"];
    const transforms = [undefined, "w_300", "c_fill,w_300,h_200/f_auto/q_auto"];
    for (const publicId of publicIds) {
      for (const transform of transforms) {
        const url = buildCloudinaryUrl({ cloudName: "demo", publicId, transform });
        expect(extractPublicIdFromCloudinaryUrl(url)).toBe(publicId);
      }
    }
  });

  it("skips every component of a chained transformation", () => {
    expect(
      extractPublicIdFromCloudinaryUrl(
        `${HOST}/d/image/upload/c_fill,w_300/e_blur:1000/w_0.5/t_card_v1/f_auto/q_auto/folder/a.jpg`,
      ),
    ).toBe("folder/a");
  });

  it("takes everything after the version, whatever precedes it", () => {
    expect(
      extractPublicIdFromCloudinaryUrl(
        `${HOST}/d/image/upload/fn_custom/v12/user_uploads/a.jpg`,
      ),
    ).toBe("user_uploads/a");
  });

  it("skips a signature segment", () => {
    expect(
      extractPublicIdFromCloudinaryUrl(
        `${HOST}/d/image/upload/s--AbCd1234--/w_300/folder/a.jpg`,
      ),
    ).toBe("folder/a");
    expect(
      extractPublicIdFromCloudinaryUrl(
        `${HOST}/d/image/upload/s--AbCd1234--/v1/folder/a.jpg`,
      ),
    ).toBe("folder/a");
  });

  it("keeps the extension of a raw asset, which is part of its id", () => {
    expect(
      extractPublicIdFromCloudinaryUrl(`${HOST}/d/raw/upload/v1/docs/report.pdf`),
    ).toBe("docs/report.pdf");
    expect(extractPublicIdFromCloudinaryUrl(`${HOST}/d/raw/upload/report.pdf`)).toBe(
      "report.pdf",
    );
    expect(extractPublicIdFromCloudinaryUrl(`${HOST}/d/video/upload/v1/clip.mp4`)).toBe(
      "clip",
    );
  });

  it("is undefined for a look-alike host", () => {
    expect(
      extractPublicIdFromCloudinaryUrl(
        "https://res.cloudinary.com.evil.example/d/image/upload/v1/a.jpg",
      ),
    ).toBeUndefined();
  });
});

describe("extractPublicIdFromCloudinaryUrl delivery types", () => {
  it("reads authenticated and private URLs like upload ones", () => {
    expect(
      extractPublicIdFromCloudinaryUrl(
        `${HOST}/d/image/authenticated/s--AbCd1234--/v1/docs/a.jpg`,
      ),
    ).toBe("docs/a");
    expect(
      extractPublicIdFromCloudinaryUrl(
        `${HOST}/d/image/private/s--AbCd1234--/w_300/a.jpg`,
      ),
    ).toBe("a");
    expect(
      extractPublicIdFromCloudinaryUrl(`${HOST}/d/raw/authenticated/v1/docs/report.pdf`),
    ).toBe("docs/report.pdf");
  });

  // A fetch URL has no public id; the remote URL's /upload/ used to yield a wrong one.
  it("is undefined for a fetch URL", () => {
    expect(
      extractPublicIdFromCloudinaryUrl(
        `${HOST}/d/image/fetch/https://example.com/upload/a.jpg`,
      ),
    ).toBeUndefined();
    expect(
      extractPublicIdFromCloudinaryUrl(
        `${HOST}/d/image/fetch/w_300/https://example.com/a.jpg`,
      ),
    ).toBeUndefined();
  });

  it("is undefined for other delivery types and a folder named upload inside them", () => {
    expect(
      extractPublicIdFromCloudinaryUrl(`${HOST}/d/image/list/upload/a.jpg`),
    ).toBeUndefined();
  });

  it("reads the delivery type by position, not by the first /upload/", () => {
    expect(extractPublicIdFromCloudinaryUrl(`${HOST}/upload/image/upload/a.jpg`)).toBe(
      "a",
    );
    expect(
      extractPublicIdFromCloudinaryUrl(`${HOST}/d/image/upload/v1/upload/a.jpg`),
    ).toBe("upload/a");
  });

  it("is undefined for a URL with nothing after the delivery type", () => {
    expect(extractPublicIdFromCloudinaryUrl(`${HOST}/d/image/upload/`)).toBeUndefined();
    expect(extractPublicIdFromCloudinaryUrl(`${HOST}/d/image/upload`)).toBeUndefined();
    expect(extractPublicIdFromCloudinaryUrl("")).toBeUndefined();
  });

  it("round-trips a versioned buildCloudinaryUrl", () => {
    const url = buildCloudinaryUrl({ cloudName: "d", publicId: "a/b", version: 12 });
    expect(extractPublicIdFromCloudinaryUrl(url)).toBe("a/b");
  });
});

describe("extractPublicIdFromCloudinaryUrl decoding", () => {
  it("round-trips every character buildCloudinaryUrl encodes", () => {
    for (const publicId of [
      "my folder/a b",
      "a?b#c\\d",
      "tab\there",
      "line\nbreak",
      "del\u007fx",
    ]) {
      const url = buildCloudinaryUrl({ cloudName: "demo", publicId, version: 1 });
      expect(extractPublicIdFromCloudinaryUrl(url)).toBe(publicId);
    }
  });

  // `%26` is an escape Cloudinary allows in a stored id; decoding it would change the id.
  it("keeps escapes buildCloudinaryUrl doesn't write, and unicode, as they are", () => {
    for (const publicId of ["a%26b/c", "café/x,y:z@w", "100%25"]) {
      const url = buildCloudinaryUrl({ cloudName: "demo", publicId });
      expect(extractPublicIdFromCloudinaryUrl(url)).toBe(publicId);
    }
  });

  it("decodes lowercase escapes of the same characters", () => {
    expect(
      extractPublicIdFromCloudinaryUrl(`${HOST}/d/image/upload/v1/my%20folder/a%3fb.jpg`),
    ).toBe("my folder/a?b");
  });

  it("is undefined for null", () => {
    expect(extractPublicIdFromCloudinaryUrl(null)).toBeUndefined();
    expect(extractPublicIdFromCloudinaryUrl(undefined)).toBeUndefined();
  });
});

describe("extractPublicIdFromCloudinaryUrl on long input", () => {
  // A quadratic pattern would never finish on this; the test timeout catches a regression.
  it("decodes and splits a 200 000-character path in linear time", () => {
    const folder = "%2".repeat(200_000);
    expect(
      extractPublicIdFromCloudinaryUrl(`${HOST}/d/image/upload/v1/${folder}/a.jpg`),
    ).toBe(`${folder}/a`);
  });
});

describe("extractPublicIdFromCloudinaryUrl on folders that read as transforms", () => {
  // Built without a version, these lost their first folder: "e_commerce/shoe" came back "shoe".
  it("round-trips transform- and version-shaped folders through every URL helper", () => {
    const publicIds = [
      "e_commerce/shoe",
      "u_123/a",
      "t_shirts/a",
      buildCloudinaryPublicId(["v2", "a"]),
      buildCloudinaryPublicId(["e_commerce", "shoe"]),
    ];
    for (const publicId of publicIds) {
      const url = buildCloudinaryUrl({ cloudName: "demo", publicId });
      const srcsetUrls = buildCloudinarySrcset(url, [480, 960])
        .split(", ")
        .map((candidate) => candidate.split(" ")[0]);
      for (const derived of [
        url,
        buildCloudinaryResizedUrl(url, 300),
        buildCloudinaryBlurUrl(url),
        ...srcsetUrls,
      ]) {
        expect(extractPublicIdFromCloudinaryUrl(derived), derived).toBe(publicId);
      }
    }
  });
});
