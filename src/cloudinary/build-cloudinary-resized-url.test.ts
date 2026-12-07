import { describe, expect, it } from "vitest";
import { HOST, SAMPLE_UPLOAD_URL } from "./_test-helpers.js";
import { buildCloudinaryResizedUrl } from "./index.js";

describe("buildCloudinaryResizedUrl", () => {
  // Was `w_480,c_limit,q_auto,f_auto,dpr_auto` merged into one component.
  it("inserts c_limit,w_N/f_auto/q_auto as separate components ahead of the version", () => {
    expect(buildCloudinaryResizedUrl(SAMPLE_UPLOAD_URL, 480)).toBe(
      `${HOST}/d/image/upload/c_limit,w_480/f_auto/q_auto/v1/a.jpg`,
    );
    expect(buildCloudinaryResizedUrl(`${HOST}/d/image/upload/a.jpg`, 768)).toBe(
      `${HOST}/d/image/upload/c_limit,w_768/f_auto/q_auto/a.jpg`,
    );
  });

  // dpr_auto multiplied the width on Chromium only; a srcset's w descriptors handle density.
  it("asks for no dpr_auto", () => {
    expect(buildCloudinaryResizedUrl(SAMPLE_UPLOAD_URL, 768)).not.toContain("dpr_");
  });

  it("does not swallow a folder in the asset path", () => {
    expect(
      buildCloudinaryResizedUrl(`${HOST}/d/image/upload/events/e1/p2.jpg`, 768),
    ).toBe(`${HOST}/d/image/upload/c_limit,w_768/f_auto/q_auto/events/e1/p2.jpg`);
  });

  it("does not merge into an underscored folder", () => {
    expect(
      buildCloudinaryResizedUrl(`${HOST}/d/image/upload/user_uploads/a.jpg`, 768),
    ).toBe(`${HOST}/d/image/upload/c_limit,w_768/f_auto/q_auto/user_uploads/a.jpg`);
  });

  it("chains the resize after an existing crop instead of merging crops", () => {
    expect(
      buildCloudinaryResizedUrl(
        `${HOST}/d/image/upload/c_fill,w_300,h_200/v1/a.jpg`,
        768,
      ),
    ).toBe(
      `${HOST}/d/image/upload/c_fill,w_300,h_200/c_limit,w_768/f_auto/q_auto/v1/a.jpg`,
    );
  });

  it("moves an existing f_auto/q_auto after the resize instead of repeating them", () => {
    expect(
      buildCloudinaryResizedUrl(
        `${HOST}/d/image/upload/c_fill,g_auto,w_300/q_auto:best/f_auto/v1/a.jpg`,
        768,
      ),
    ).toBe(
      `${HOST}/d/image/upload/c_fill,g_auto,w_300/c_limit,w_768/f_auto/q_auto/v1/a.jpg`,
    );
  });

  it("resizes a fetch URL before its remote URL", () => {
    expect(
      buildCloudinaryResizedUrl(`${HOST}/d/image/fetch/https://example.com/a.jpg`, 768),
    ).toBe(`${HOST}/d/image/fetch/c_limit,w_768/f_auto/q_auto/https://example.com/a.jpg`);
  });

  it("returns the URL unchanged for a width that isn't a positive whole number", () => {
    for (const width of [0, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(buildCloudinaryResizedUrl(SAMPLE_UPLOAD_URL, width)).toBe(SAMPLE_UPLOAD_URL);
    }
  });

  it("leaves non-Cloudinary and signed URLs alone, and reads null as empty", () => {
    const signed = `${HOST}/d/image/upload/s--AbCd1234--/v1/a.jpg`;
    expect(buildCloudinaryResizedUrl("https://example.com/a.jpg", 768)).toBe(
      "https://example.com/a.jpg",
    );
    expect(buildCloudinaryResizedUrl(signed, 768)).toBe(signed);
    expect(buildCloudinaryResizedUrl(undefined, 768)).toBe("");
  });
});

describe("buildCloudinaryResizedUrl on combined and folder URLs", () => {
  // `f_auto,q_auto` in one component used to stay, with f_auto/q_auto repeated after the resize.
  it("replaces a combined f_auto,q_auto component instead of repeating it", () => {
    expect(
      buildCloudinaryResizedUrl(`${HOST}/demo/image/upload/f_auto,q_auto/v1/a.jpg`, 768),
    ).toBe(`${HOST}/demo/image/upload/c_limit,w_768/f_auto/q_auto/v1/a.jpg`);
    expect(
      buildCloudinaryResizedUrl(
        `${HOST}/d/image/upload/q_auto:best,f_auto/v1/a.jpg`,
        768,
      ),
    ).toBe(`${HOST}/d/image/upload/c_limit,w_768/f_auto/q_auto/v1/a.jpg`);
  });

  it("resizes ahead of the v1 that buildCloudinaryUrl puts before a folder id", () => {
    expect(
      buildCloudinaryResizedUrl(`${HOST}/demo/image/upload/v1/e_commerce/shoe`, 300),
    ).toBe(`${HOST}/demo/image/upload/c_limit,w_300/f_auto/q_auto/v1/e_commerce/shoe`);
  });

  it("handles 100 000 combined components in linear time", () => {
    const chain = "f_auto,q_auto/".repeat(100_000);
    expect(buildCloudinaryResizedUrl(`${HOST}/d/image/upload/${chain}a.jpg`, 300)).toBe(
      `${HOST}/d/image/upload/c_limit,w_300/f_auto/q_auto/a.jpg`,
    );
  });
});
