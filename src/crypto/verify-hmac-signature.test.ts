import { describe, expect, it } from "vitest";
import { createHmacSignature, verifyHmacSignature } from "./index.js";

const secret = "whsec_test";
const body = '{"event":"charge.success","amount":1000}';

describe("verifyHmacSignature", () => {
  it("accepts the right signature, hex in either case", async () => {
    const signature = await createHmacSignature(body, { secret, algorithm: "SHA-512" });
    expect(
      await verifyHmacSignature(body, { signature, secret, algorithm: "SHA-512" }),
    ).toBe(true);
    expect(
      await verifyHmacSignature(body, {
        signature: signature.toUpperCase(),
        secret,
        algorithm: "SHA-512",
      }),
    ).toBe(true);
  });

  it("rejects a tampered body, a wrong secret and a wrong algorithm", async () => {
    const signature = await createHmacSignature(body, { secret });
    expect(await verifyHmacSignature(`${body} `, { signature, secret })).toBe(false);
    expect(await verifyHmacSignature(body, { signature, secret: "other" })).toBe(false);
    expect(
      await verifyHmacSignature(body, { signature, secret, algorithm: "SHA-512" }),
    ).toBe(false);
  });

  it("checks base64 signatures exactly", async () => {
    const signature = await createHmacSignature(body, { secret, encoding: "base64" });
    expect(
      await verifyHmacSignature(body, { signature, secret, encoding: "base64" }),
    ).toBe(true);
    expect(
      await verifyHmacSignature(body, {
        signature: signature.toLowerCase(),
        secret,
        encoding: "base64",
      }),
    ).toBe(false);
  });

  it("fails closed on an empty secret or signature, never throwing", async () => {
    const signature = await createHmacSignature(body, { secret });
    expect(await verifyHmacSignature(body, { signature, secret: "" })).toBe(false);
    expect(await verifyHmacSignature(body, { signature: "", secret })).toBe(false);
    expect(await verifyHmacSignature(body, undefined as never)).toBe(false);
    expect(
      await verifyHmacSignature(body, { signature, secret, algorithm: "MD5" as never }),
    ).toBe(false);
  });
});

describe("missing values", () => {
  it("is false for a null signature or secret, as headers.get and env vars give", async () => {
    expect(
      await verifyHmacSignature("user-42", { signature: null, secret: "s3cret" }),
    ).toBe(false);
    expect(
      await verifyHmacSignature("user-42", {
        signature: "1136c48073bd2ba64f2a18895ff27ecfa11e24ccd2d86972ace148983668a992",
        secret: undefined,
      }),
    ).toBe(false);
  });

  it("verifies the documented example", async () => {
    expect(
      await verifyHmacSignature("user-42", {
        signature: "1136c48073bd2ba64f2a18895ff27ecfa11e24ccd2d86972ace148983668a992",
        secret: "s3cret",
      }),
    ).toBe(true);
  });
});
