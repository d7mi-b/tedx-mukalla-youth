import test from "node:test";
import assert from "node:assert/strict";
import { isAppleMobile, saveFramedImage } from "./save-framed-image.ts";

test("recognizes iPhone and desktop-mode iPad, not desktop Safari", () => {
  assert.equal(isAppleMobile({ userAgent: "iPhone", platform: "iPhone", maxTouchPoints: 5 }), true);
  assert.equal(isAppleMobile({ userAgent: "Macintosh Safari", platform: "MacIntel", maxTouchPoints: 5 }), true);
  assert.equal(isAppleMobile({ userAgent: "Macintosh Safari", platform: "MacIntel", maxTouchPoints: 0 }), false);
});

test("native share gets the complete PNG on iOS; desktop downloads and unsupported share falls back", async () => {
  const descriptors = Object.fromEntries(["navigator", "document", "window"].map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  const events = [];
  const blob = new Blob([new Uint8Array([137, 80, 78, 71])], { type: "image/png" });
  const mock = (key, value) => Object.defineProperty(globalThis, key, { configurable: true, value });
  const link = { style: {}, click() { events.push(["click", this.download, this.href]); }, remove() { events.push(["remove"]); } };
  let revoke;
  try {
    mock("document", { createElement: () => link, body: { appendChild: () => events.push(["append"]) } });
    mock("window", { setTimeout: (callback, ms) => { assert.equal(ms, 60_000); revoke = callback; } });
    mock("navigator", { userAgent: "iPhone", platform: "iPhone", maxTouchPoints: 5, canShare: ({ files }) => files[0].type === "image/png",
      share: async ({ files }) => { events.push(["share", files[0].name, files[0].size]); } });
    await saveFramedImage(blob, "tedx.png");
    assert.deepEqual(events, [["share", "tedx.png", 4]]);
    mock("navigator", { userAgent: "Macintosh", platform: "MacIntel", maxTouchPoints: 0 });
    await saveFramedImage(blob, "tedx.png");
    assert.deepEqual(events.slice(1).map(event => event[0]), ["append", "click", "remove"]);
    assert.equal(events[2][1], "tedx.png");
    assert.match(events[2][2], /^blob:/);
    revoke();
    events.length = 0;
    mock("navigator", { userAgent: "iPhone", platform: "iPhone", maxTouchPoints: 5, canShare: () => false, share: async () => assert.fail("Unsupported file") });
    await saveFramedImage(blob, "tedx.png");
    assert.deepEqual(events.map(event => event[0]), ["append", "click", "remove"]);
    revoke();
    events.length = 0;
    mock("navigator", { userAgent: "iPhone", platform: "iPhone", maxTouchPoints: 5, canShare: () => true, share: async () => { throw new DOMException("Cancelled", "AbortError"); } });
    await saveFramedImage(blob, "tedx.png");
    assert.deepEqual(events, []);
  } finally {
    for (const [key, descriptor] of Object.entries(descriptors)) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  }
});
