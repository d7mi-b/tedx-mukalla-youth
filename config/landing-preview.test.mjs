import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { isPreviewTokenAllowed } from "./landing-preview.ts";

const token = "a".repeat(48);
const digest = createHash("sha256").update(token).digest("hex");
const expiration = Date.parse("2026-12-27T18:00:00+03:00");

test("only a valid opaque preview token works before launch", () => {
  assert.equal(isPreviewTokenAllowed(token, digest, expiration, expiration - 1), true);
  assert.equal(isPreviewTokenAllowed("b".repeat(48), digest, expiration, expiration - 1), false);
  assert.equal(isPreviewTokenAllowed("test-view", digest, expiration, expiration - 1), false);
});

test("preview expires at the official launch time", () => {
  assert.equal(isPreviewTokenAllowed(token, digest, expiration, expiration), false);
  assert.equal(isPreviewTokenAllowed(token, digest, expiration, expiration + 1), false);
});
