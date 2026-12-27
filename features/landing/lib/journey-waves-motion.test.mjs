import test from "node:test";
import assert from "node:assert/strict";
import { WAVE_LAYERS, waveOffset } from "./journey-waves-motion.ts";

test("all wave layers follow scroll, reverse and remain within one repeat tile", () => {
  for (const [index, layer] of WAVE_LAYERS.entries()) {
    const offsets = Array.from({ length: 101 }, (_, i) => waveOffset(i / 100, layer, index));
    assert.ok(offsets.every((offset) => offset >= -layer.width && offset <= 0));
    assert.notEqual(offsets[10], offsets[20]);
    assert.deepEqual(Array.from({ length: 101 }, (_, i) => waveOffset((100 - i) / 100, layer, index)), [...offsets].reverse());
    assert.equal(waveOffset(-1, layer, index), waveOffset(0, layer, index));
    assert.equal(waveOffset(2, layer, index), waveOffset(1, layer, index));
  }
});
