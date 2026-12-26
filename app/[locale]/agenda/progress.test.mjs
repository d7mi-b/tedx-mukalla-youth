import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

const { outputText } = ts.transpileModule(
  readFileSync(new URL("./progress.ts", import.meta.url), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.ESNext } },
);
const { getTimelineProgress } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);

test("the first connector can be partially filled before any item is current", () => {
  assert.deepEqual(getTimelineProgress(600, [{ top: 560, height: 80 }], [656], false), {
    current: -1, progress: [0.5],
  });
});

test("the next item activates exactly at the 60% viewport line", () => {
  assert.equal(getTimelineProgress(600, [], [420, 600, 780], false).current, 1);
  assert.equal(getTimelineProgress(600, [], [420, 600.1, 780], false).current, 0);
});

test("scrolling upward reverses connector fill and current item", () => {
  const down = getTimelineProgress(600, [{ top: 100, height: 80 }, { top: 500, height: 80 }], [196, 596], false);
  const up = getTimelineProgress(600, [{ top: 180, height: 80 }, { top: 580, height: 80 }], [276, 676], false);
  assert.deepEqual(down, { current: 1, progress: [1, 1] });
  assert.deepEqual(up, { current: 0, progress: [1, 0.25] });
});

test("page end activates the final item even if it cannot reach the activation line", () => {
  assert.deepEqual(getTimelineProgress(480, [{ top: 500, height: 140 }], [668], true), {
    current: 0, progress: [1],
  });
});

test("fill is clamped for connectors completely above and below the viewport", () => {
  assert.deepEqual(getTimelineProgress(600, [{ top: -500, height: 140 }, { top: 900, height: 140 }], [0, 1068], false), {
    current: 0, progress: [1, 0],
  });
});
