import test from "node:test";
import assert from "node:assert/strict";
import { facesMotion, facesPin } from "./faces-motion.ts";

test("four portraits enter smoothly, the fourth ends top-left, and all recede for upload", () => {
  for (const [width, height] of [[320,568],[390,844],[768,1024],[1440,1104],[1920,1080]]) {
    const start = facesMotion(0, width, height);
    const final = facesMotion(1, width, height);
    assert.equal(start.faces.length, 4);
    assert.ok(start.faces.every((face) => face.opacity === 0));
    assert.ok(final.faces.every((face) => face.opacity > 0.07 && face.opacity < 0.08));
    const centers = final.faces.map(f => [f.x + f.diameter / 2, f.y + f.diameter / 2]);
    assert.ok(centers[3][0] < width * 0.25 && centers[3][1] < height * 0.3);
    assert.equal(final.invitationOpacity, 1);
    assert.equal(final.invitationReady, true);
    assert.equal(start.invitationReady, false);
    const frames = Array.from({ length: 201 }, (_, index) => facesMotion(index / 200, width, height));
    for (let i = 1; i < frames.length; i++) for (let j = 0; j < 4; j++) {
      const from = frames[i - 1].faces[j], to = frames[i].faces[j];
      assert.ok(Object.values(to).every(Number.isFinite));
      assert.ok(Math.abs(to.opacity - from.opacity) < 0.1);
      assert.equal(to.diameter, from.diameter);
    }
  }
});

test("section pin releases at the boundaries", () => {
  assert.equal(facesPin(-1, 1000), "before");
  assert.equal(facesPin(0, 1000), "active");
  assert.equal(facesPin(999, 1000), "active");
  assert.equal(facesPin(1000, 1000), "after");
});

test("all four faces hold together through a substantial scroll interval", () => {
  for (const [width,height] of [[320,568],[390,844],[768,1024],[1440,1104],[1920,1080]]) {
    const settled = facesMotion(0.56,width,height).faces;
    for (const p of [0.56,0.6,0.65,0.7,0.75,0.8,0.82]) {
      const { faces, invitationOpacity } = facesMotion(p,width,height);
      assert.ok(faces.every(face => face.opacity === 1));
      assert.equal(invitationOpacity, 0);
      assert.deepEqual(faces, settled);
      const primary = faces[0], owner = faces[3];
      const cx = (face) => face.x+face.diameter/2;
      const cy = (face) => face.y+face.diameter/2;
      assert.ok(cx(owner)<cx(primary) && cy(owner)<cy(primary));
      const distance=Math.hypot(cx(owner)-cx(primary),cy(owner)-cy(primary));
      assert.ok(distance < (primary.diameter+owner.diameter)*0.65);
    }
  }
});