import test from "node:test";
import assert from "node:assert/strict";
import { facesMotion, facesPin, facesTimelineProgress } from "./faces-motion.ts";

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
      const { faces, invitationOpacity, wordOpacities } = facesMotion(p,width,height);
      assert.ok(wordOpacities.every(opacity => opacity >= 0.11 && opacity <= 0.21));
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
test("portrait entrances retain their scroll distance and the interval after grouping is shorter", () => {
  const oldDistance = 4.1;
  const newDistance = 3.1;
  const groupProgress = 0.74;
  assert.ok(Math.abs(oldDistance * 0.56 - newDistance * groupProgress) < 0.01);
  assert.ok(newDistance * (1 - groupProgress) < oldDistance * 0.44 * 0.5);
  assert.equal(facesTimelineProgress(0), 0);
  assert.equal(facesTimelineProgress(groupProgress), 0.56);
  assert.equal(facesTimelineProgress(1), 1);
  assert.ok(facesMotion(facesTimelineProgress(groupProgress), 390, 844).faces.every(face => face.opacity === 1));
  assert.ok(facesMotion(facesTimelineProgress(0.98), 390, 844).invitationReady);
});
test("portrait positions maintain separation across phones, tablets, desktops, and wide screens", () => {
  for (const [width, height] of [[320,568],[390,844],[666,845],[768,1024],[820,1180],[1024,768],[1280,720],[1440,1024],[1920,1080],[2560,1080],[3840,2160]]) {
    const { faces } = facesMotion(0.7, width, height);
    const center = face => [face.x + face.diameter / 2, face.y + face.diameter / 2];
    const [primary, left, right, owner] = faces.map(center);
    const diameter = faces[1].diameter;
    assert.ok(right[0] - left[0] >= diameter * 1.08);
    assert.ok(Math.abs(left[1] - right[1]) < 1);
    assert.ok(owner[0] < primary[0] && owner[1] < primary[1] && primary[1] < left[1]);
    for (const face of faces) {
      assert.ok(face.x >= 0 && face.y >= 0);
      assert.ok(face.x + face.diameter <= width && face.y + face.diameter <= height);
    }
    for (let i = 0; i < faces.length; i++) for (let j = i + 1; j < faces.length; j++) {
      const a = center(faces[i]), b = center(faces[j]);
      const requiredGap = Math.min(faces[i].diameter, faces[j].diameter) * 0.055;
      const horizontalGap = Math.abs(a[0] - b[0]) - (faces[i].diameter + faces[j].diameter) / 2;
      const verticalGap = Math.abs(a[1] - b[1]) - (faces[i].diameter + faces[j].diameter) / 2;
      assert.ok(Math.max(horizontalGap, verticalGap) >= requiredGap);
    }
  }
});
test("the background words remain faint behind the portraits and disappear for upload", () => {
  for (const [width,height] of [[390,844],[768,1024],[1440,1024],[1920,1080]]) {
    for (const progress of [0.3, 0.56, 0.7, 0.82]) {
      const motion = facesMotion(progress, width, height);
      assert.ok(motion.wordOpacities.every(opacity => opacity >= 0.11 && opacity <= 0.21));
      assert.equal(motion.invitationOpacity, 0);
    }
    const during = facesMotion(0.91, width, height);
    const before = facesMotion(0.82, width, height);
    assert.ok(during.invitationOpacity > 0);
    assert.ok(during.wordOpacities.every((opacity, i) => opacity > 0 && opacity < before.wordOpacities[i]));
    assert.ok(during.faces.every((face, i) => face.opacity < before.faces[i].opacity));
    assert.ok(facesMotion(1, width, height).wordOpacities.every(opacity => opacity === 0));
  }
});