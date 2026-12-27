export const WAVE_LAYERS = [
  { width: 54, top: 0, cycles: 2.3 },
  { width: 66, top: 8, cycles: 2.8 },
  { width: 76, top: 19, cycles: 3.2 },
  { width: 89, top: 35, cycles: 3.6 },
  { width: 104, top: 52, cycles: 4.1 },
  { width: 128, top: 74, cycles: 4.5 },
] as const;

export function waveOffset(progress: number, layer: (typeof WAVE_LAYERS)[number], index: number) {
  const travel = Math.max(0, Math.min(1, progress)) * layer.cycles;
  const phase = travel % 1;
  // Each repeated SVG tile is identical, so the wrap is visually seamless.
  return -layer.width * (index % 2 ? 1 - phase : phase);
}
