import { describe, expect, it } from "vitest";
import { HOST } from "./_test-helpers.js";
import { buildCloudinaryUrl, extractPublicIdFromCloudinaryUrl } from "./index.js";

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
