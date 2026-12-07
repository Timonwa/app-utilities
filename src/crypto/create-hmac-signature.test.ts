import { describe, expect, it } from "vitest";
import { createHmacSignature } from "./index.js";

// RFC 4231 test case 2.
const rfcKey = "Jefe";
const rfcMessage = "what do ya want for nothing?";

describe("createHmacSignature", () => {
  it("matches the RFC 4231 vectors", async () => {
    expect(await createHmacSignature(rfcMessage, { secret: rfcKey })).toBe(
      "5bdcc146bf60754e6a042426089575c75a003f089d2739839dec58b964ec3843",
    );
    expect(
      await createHmacSignature(rfcMessage, { secret: rfcKey, algorithm: "SHA-512" }),
    ).toBe(
      "164b7a7bfcf819e2e395fbe73b56e0a387bd64222e831fd610270cd7ea2505549758bf75c05a994a6d034f65f8f0e6fdcaeab1a34d4a6b4b636e070a38bce737",
    );
  });

  it("encodes as base64 and base64url", async () => {
    expect(
      await createHmacSignature(rfcMessage, { secret: rfcKey, encoding: "base64" }),
    ).toBe("W9zBRr9gdU5qBCQmCJV1x1oAPwidJzmDnexYuWTsOEM=");
    expect(
      await createHmacSignature(rfcMessage, { secret: rfcKey, encoding: "base64url" }),
    ).toBe("W9zBRr9gdU5qBCQmCJV1x1oAPwidJzmDnexYuWTsOEM");
  });

  it("accepts the key and message as bytes", async () => {
    const bytes = await createHmacSignature(new TextEncoder().encode(rfcMessage), {
      secret: new TextEncoder().encode(rfcKey),
    });
    expect(bytes).toBe(await createHmacSignature(rfcMessage, { secret: rfcKey }));
  });

  it("signs an empty message but refuses an empty secret", async () => {
    expect(await createHmacSignature("", { secret: rfcKey })).toHaveLength(64);
    await expect(createHmacSignature(rfcMessage, { secret: "" })).rejects.toThrow(
      TypeError,
    );
    await expect(createHmacSignature(rfcMessage, undefined as never)).rejects.toThrow(
      TypeError,
    );
  });
});

describe("missing values", () => {
  it("throws a TypeError for a missing secret, which an unset env var gives", async () => {
    await expect(createHmacSignature("user-42", { secret: undefined })).rejects.toThrow(
      TypeError,
    );
    await expect(createHmacSignature("user-42", { secret: null })).rejects.toThrow(
      TypeError,
    );
  });

  it("signs a null message as the empty string", async () => {
    expect(await createHmacSignature(null, { secret: "s3cret" })).toBe(
      await createHmacSignature("", { secret: "s3cret" }),
    );
  });
});
