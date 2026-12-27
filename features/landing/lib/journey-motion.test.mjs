import test from "node:test";
import assert from "node:assert/strict";
import { journeyHandoff, journeyMotion, journeyTravelDistance, storyMessagePosition, storyPresentation } from "./journey-motion.ts";

test("six scroll stages work in both directions and stay stable at rest", () => {
  for (const [width, height] of [[1440,1024],[1920,1000],[1366,688],[390,759]]) {
    const forward = Array.from({ length: 6 }, (_, index) => journeyMotion(index / 5, width, height).stage);
    const backward = Array.from({ length: 6 }, (_, index) => journeyMotion(1 - index / 5, width, height).stage);
    assert.deepEqual(forward, [0,1,2,3,4,5]);
    assert.deepEqual(backward, [5,4,3,2,1,0]);
    assert.deepEqual(journeyMotion(0.45,width,height), journeyMotion(0.45,width,height));
  }
});

test("story text holds full opacity for its reading span", () => {
  for (const offset of [-0.35,-0.18,0,0.18,0.35]) {
    assert.equal(storyPresentation(2 + offset, 2).opacity, 1);
  }
  assert.ok(storyPresentation(2.49, 2).opacity >= 0.55);
  assert.ok(storyPresentation(2.49, 2).opacity < 0.8);
});

test("island leaves and city arrives monotonically across viewport sizes", () => {
  for (const [width,height] of [[1440,1024],[1920,1000],[1366,688],[390,759]]) {
    const frames = Array.from({ length: 101 }, (_,index)=>journeyMotion(index/100,width,height));
    for (const frame of frames) for(const value of Object.values(frame)) assert.ok(Number.isFinite(value));
    for (let index=1; index<frames.length;index++) {
      assert.ok(frames[index].islandOffset>=frames[index-1].islandOffset);
      assert.ok(frames[index].cityOffset>=frames[index-1].cityOffset);
    }
    assert.equal(frames[0].islandOffset, 0);
  }
});

test("story message positions match Figma frame coordinates and scale horizontally", () => {
  assert.deepEqual(storyMessagePosition(1,1440,1024),{left:457.5,top:350});
  assert.deepEqual(storyMessagePosition(5,1440,1024),{left:720.5,top:380});
  assert.equal(storyMessagePosition(1,1920,1000).left,610);
  assert.equal(storyMessagePosition(1,390,759).left,195);
});

test("desktop arrives before release and eases naturally into the following section", () => {
  const distance = 8100;
  const viewport = 1080;
  const arrival = journeyTravelDistance(distance, viewport, true);
  assert.ok(arrival < distance);
  assert.deepEqual(journeyHandoff(arrival, distance, viewport, true), { pin: "active", progress: 1, landingY: 0 });
  const start = journeyHandoff(distance, distance, viewport, true);
  assert.equal(start.pin, "landing");
  assert.equal(Math.abs(start.landingY), 0);
  const mid = journeyHandoff(distance + viewport * 0.12, distance, viewport, true);
  assert.equal(mid.pin, "landing");
  assert.ok(mid.landingY < 0 && mid.landingY > -viewport * 0.12);
  assert.equal(journeyHandoff(distance + viewport * 0.25, distance, viewport, true).pin, "after");
  assert.equal(journeyHandoff(distance, distance, viewport, false).pin, "after");
  assert.equal(journeyTravelDistance(distance, viewport, false), distance);
});


test("sun follows scroll smoothly in both directions without changing the scene geometry", () => {
  for (const [width, height] of [[320,568],[390,759],[768,1024],[1440,1024],[1920,1000]]) {
    const start = journeyMotion(0, width, height);
    const middle = journeyMotion(0.5, width, height);
    const end = journeyMotion(1, width, height);
    assert.equal(Math.abs(start.sunOffsetX), 0);
    assert.equal(start.sunOffsetY, 0);
    assert.ok(Math.abs(end.sunOffsetX + width * 0.04) < 1e-6);
    assert.ok(Math.abs(end.sunOffsetY - height * 0.08) < 1e-6);
    assert.equal(middle.sunOffsetX, end.sunOffsetX / 2);
    assert.equal(middle.sunOffsetY, end.sunOffsetY / 2);
    assert.equal(start.scale, end.scale);
  }
});


test("reference ferry and sun remain within the viewport on compact screens", () => {
  for (const [width, height] of [[320,486],[390,760],[1440,1024]]) {
    for (let i=0;i<=100;i++) {
      const m=journeyMotion(i/100,width,height);
      assert.ok(m.ferryOffset > width*.2 && m.ferryOffset < width*.8);
      assert.ok(m.sunOffsetX >= -width*.04);
    }
  }
});
test("ferry visibly travels from the island toward the city on all screen sizes", () => {
  for (const [width,height] of [[1920,1080],[1440,1024],[768,1024],[390,844],[320,568]]) {
    const samples = Array.from({ length: 101 }, (_, i) => journeyMotion(i/100,width,height).ferryOffset);
    assert.ok(samples.every((position,index) => index===0 || position<=samples[index-1]+1e-6));
    assert.ok(samples[0]-samples.at(-1)>=width*(width<height?0.17:0.28));
  }
});
test("the ferry docks at the measured city shoreline on wide and short displays", () => {
  for (const [width, viewportHeight] of [[1366,768],[1440,900],[1920,1080],[1920,850],[2560,1080],[3440,1440],[3840,2160]]) {
    const height = viewportHeight - 80;
    const cityWidth = Math.min(width * 0.44, viewportHeight * 0.66);
    const ferryWidth = Math.min(width * 0.16, viewportHeight * 0.21);
    const shore = { cityWidth, ferryWidth };
    const frames = Array.from({ length: 101 }, (_, i) => journeyMotion(i / 100, width, height, shore));
    const end = frames.at(-1);
    assert.ok(end.ferryOffset <= cityWidth + ferryWidth * 0.08 + 0.001);
    assert.ok(end.ferryOffset - ferryWidth / 2 < cityWidth);
    assert.ok(frames.every((frame, i) => !i || frame.ferryOffset <= frames[i - 1].ferryOffset + 1e-6));
    assert.ok(Math.abs(frames[0].ferryOffset - width * 0.73) < 1e-6);
  }
  for (const [width, height] of [[320,568],[390,844],[768,1024]]) {
    assert.ok(Math.abs(journeyMotion(1, width, height).ferryOffset - width * 0.55) < 1e-6);
  }
});