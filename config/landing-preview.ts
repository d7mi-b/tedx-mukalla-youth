import { createHash, timingSafeEqual } from "node:crypto";

export const LANDING_PREVIEW_DIGEST = "713d3e7495835bdb8684dbff3530ecbf9fd7e16dcbb7445390124b75d2290d51";

export function isPreviewTokenAllowed(token: string, expectedDigest: string, expiresAt: number, now = Date.now()) {
  if (now >= expiresAt || !/^[a-f0-9]{48}$/.test(token) || !/^[a-f0-9]{64}$/.test(expectedDigest)) return false;
  const actualDigest = createHash("sha256").update(token).digest();
  return timingSafeEqual(actualDigest, Buffer.from(expectedDigest, "hex"));
}
