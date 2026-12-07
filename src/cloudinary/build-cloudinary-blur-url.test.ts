import { describe, expect, it } from "vitest";
import { HOST, SAMPLE_UPLOAD_URL } from "./_test-helpers.js";
import { buildCloudinaryBlurUrl } from "./index.js";

const BLUR = "c_limit,w_40/e_blur:1000/f_auto/q_auto:low";

describe("buildCloudinaryBlurUrl", () => {
  // Was one merged component, `w_40,e_blur:1000,q_auto:low,f_auto`; f_auto belongs in its own.
  it("inserts the placeholder chain as separate components ahead of the version", () => {
    expect(buildCloudinaryBlurUrl(SAMPLE_UPLOAD_URL)).toBe(
      `${HOST}/d/image/upload/${BLUR}/v1/a.jpg`,
    );
    expect(buildCloudinaryBlurUrl(`${HOST}/d/image/upload/events/e1/p2.jpg`)).toBe(
      `${HOST}/d/image/upload/${BLUR}/events/e1/p2.jpg`,
    );
  });

  it("chains after a transform the URL already carries", () => {
    expect(buildCloudinaryBlurUrl(`${HOST}/d/image/upload/c_fill,h_200/a.jpg`)).toBe(
      `${HOST}/d/image/upload/c_fill,h_200/${BLUR}/a.jpg`,
    );
  });

  it("replaces an f_auto/q_auto the URL already ends with", () => {
    expect(
      buildCloudinaryBlurUrl(
        `${HOST}/d/image/upload/c_fill,h_200/f_auto/q_auto/v1/a.jpg`,
      ),
    ).toBe(`${HOST}/d/image/upload/c_fill,h_200/${BLUR}/v1/a.jpg`);
  });

  it("does not merge into an underscored folder", () => {
    expect(buildCloudinaryBlurUrl(`${HOST}/d/image/upload/user_uploads/a.jpg`)).toBe(
      `${HOST}/d/image/upload/${BLUR}/user_uploads/a.jpg`,
    );
  });

  it("blurs a fetch URL before its remote URL", () => {
    expect(
      buildCloudinaryBlurUrl(`${HOST}/d/image/fetch/https://example.com/a.jpg`),
    ).toBe(`${HOST}/d/image/fetch/${BLUR}/https://example.com/a.jpg`);
  });

  it("leaves non-Cloudinary and signed URLs alone, and reads null as empty", () => {
    const signed = `${HOST}/d/image/upload/s--AbCd1234--/v1/a.jpg`;
    expect(buildCloudinaryBlurUrl("https://example.com/a.jpg")).toBe(
      "https://example.com/a.jpg",
    );
    expect(buildCloudinaryBlurUrl(signed)).toBe(signed);
    expect(buildCloudinaryBlurUrl(null)).toBe("");
  });
});

describe("buildCloudinaryBlurUrl on combined and folder URLs", () => {
  it("replaces a combined f_auto,q_auto component", () => {
    expect(
      buildCloudinaryBlurUrl(`${HOST}/demo/image/upload/f_auto,q_auto/v1/a.jpg`),
    ).toBe(`${HOST}/demo/image/upload/${BLUR}/v1/a.jpg`);
  });

  it("blurs ahead of the v1 that buildCloudinaryUrl puts before a folder id", () => {
    expect(buildCloudinaryBlurUrl(`${HOST}/demo/image/upload/v1/u_123/a`)).toBe(
      `${HOST}/demo/image/upload/${BLUR}/v1/u_123/a`,
    );
  });
});
