const clamp = (value: number) => Math.max(0, Math.min(1, value));
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

const ENTRANCES = [0.17, 0.27, 0.37, 0.44] as const;
const ARRIVALS = [0.29, 0.39, 0.5, 0.56] as const;
const WIDE_POSES = [[50, 41.6, 0.26], [25.8, 62, 0.218], [74.1, 58, 0.218], [34, 28, 0.24]] as const;
const NARROW_POSES = [[50, 37, 0.59], [26, 62, 0.48], [74, 60, 0.48], [30, 22, 0.43]] as const;
const CORNERS = [[89, 17], [14, 80], [86, 82], [13, 16]] as const;
const ENTRY_X = [0, -1, 1, -0.45] as const;
const ENTRY_Y = [-0.54, 0.2, 0.19, -0.2] as const;
const ARC_X = [0.14, 0.05, -0.04, 0.05] as const;
const ARC_Y = [0, -0.17, -0.15, 0.12] as const;
const DRIFT_X = [0.055, -0.045, 0.048, 0] as const;
const DRIFT_Y = [-0.033, 0.07, -0.06, 0] as const;
const ROTATIONS = [-20, -30, 30, -18] as const;

export function band(value: number, start: number, end: number) {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

export function facesPin(scrollOffset: number, distance: number) {
  return scrollOffset < 0 ? "before" : scrollOffset < distance ? "active" : "after";
}

export function facesMotion(progress: number, width: number, height: number, quiet = false) {
  const t = clamp(progress);
  const narrow = width / Math.max(1, height) < 0.86;
  const unit = Math.min(width, height * (narrow ? 0.62 : 1.58), 1640);
  const poses = narrow ? NARROW_POSES : WIDE_POSES;
  const apart = band(t, 0.82, 0.97);
  const dim = (1 - 0.81 * band(t, 0.18, 0.26)) * (1 - band(t, 0.69, 0.84));
  const wordOpacities = [
    dim * (1 - 0.8 * band(t, 0.04, 0.115) * (1 - band(t, 0.18, 0.26))),
    dim * (0.16 + 0.84 * band(t, 0.008, 0.08)),
    dim * (0.16 + 0.84 * band(t, 0.08, 0.16))
  ];
  const faces = poses.map(([cx, cy, d], index) => {
    const entrance = band(t, ENTRANCES[index], ARRIVALS[index]);
    const [ex, ey] = CORNERS[index];
    const u = quiet ? 0 : 1 - entrance;
    const diameter = d * unit;
    const size = lerp(d, narrow ? 0.28 : 0.2, apart) * unit;
    const arc = quiet ? 0 : Math.sin(entrance * Math.PI);
    const drift = quiet ? 0 : Math.sin((t - 0.6) * 6) * entrance * (1 - band(t, 0.5, 0.56));
    const x = width * (arc * ARC_X[index] + drift * DRIFT_X[index]) + lerp(cx, ex, apart) * width / 100 + ENTRY_X[index] * u * width * 0.43;
    const y = height * (arc * ARC_Y[index] + drift * DRIFT_Y[index]) + lerp(cy, narrow ? (ey < 50 ? 18 : 86) : (ey < 50 ? 25 : ey), apart) * height / 100 + ENTRY_Y[index] * height * u;
    return {
      diameter,
      x: x - diameter / 2,
      y: y - diameter / 2,
      scale: (size / Math.max(1, diameter)) * (1 - 0.58 * u + 0.13 * Math.sin(Math.PI * u)),
      rotation: ROTATIONS[index] * u,
      opacity: entrance * (1 - 0.925 * band(t, 0.84, 0.98))
    };
  });
  const invitationOpacity = band(t, 0.84, 0.97);
  return {
    wordOpacities,
    faces,
    invitationOpacity,
    invitationReady: invitationOpacity >= 0.75,
    invitationOffset: quiet ? 0 : 4 * (1 - invitationOpacity),
    cueOpacity: 1 - band(t, 0.045, 0.15)
  };
}
