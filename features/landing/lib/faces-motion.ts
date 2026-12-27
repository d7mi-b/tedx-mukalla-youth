const clamp = (value: number) => Math.max(0, Math.min(1, value));
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

const ENTRANCES = [0.17, 0.27, 0.37, 0.44] as const;
const ARRIVALS = [0.29, 0.39, 0.5, 0.56] as const;
const WIDE_POSES = [[0.1, -0.13, 0.26], [-0.15, 0.14, 0.218], [0.15, 0.14, 0.218], [-0.18, -0.15, 0.24]] as const;
const COMPACT_POSES = [[0.235, -0.24, 0.48], [-0.235, 0.26, 0.42], [0.235, 0.26, 0.42], [-0.235, -0.26, 0.4]] as const;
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

const GROUP_TIMELINE_PROGRESS = 0.56;
const GROUP_SCROLL_PROGRESS = 0.74;

export function facesTimelineProgress(scrollProgress: number) {
  const progress = clamp(scrollProgress);
  if (progress <= GROUP_SCROLL_PROGRESS) {
    return progress / GROUP_SCROLL_PROGRESS * GROUP_TIMELINE_PROGRESS;
  }
  return lerp(GROUP_TIMELINE_PROGRESS, 1, (progress - GROUP_SCROLL_PROGRESS) / (1 - GROUP_SCROLL_PROGRESS));
}

export function facesMotion(progress: number, width: number, height: number, quiet = false) {
  const t = clamp(progress);
  const narrow = width / Math.max(1, height) < 0.86;
  const compact = width <= 1024 || narrow;
  const originalUnit = Math.min(width, height * (narrow ? 0.62 : 1.58), 1640);
  const unit = compact ? Math.min(width, height * 0.62, 1640) : originalUnit;
  const poses = compact ? COMPACT_POSES : WIDE_POSES;
  const apart = band(t, 0.82, 0.97);
  const backgroundBlend = band(t, 0.12, 0.27);
  const exitFade = band(t, 0.84, 0.98);
  const wordOpacities = [
    lerp(1 - 0.8 * band(t, 0.04, 0.115) * (1 - band(t, 0.18, 0.26)), 0.12, backgroundBlend) * (1 - exitFade),
    lerp(0.16 + 0.84 * band(t, 0.008, 0.08), 0.20, backgroundBlend) * (1 - exitFade),
    lerp(0.16 + 0.84 * band(t, 0.08, 0.16), 0.20, backgroundBlend) * (1 - exitFade)
  ];
  const faces = poses.map(([cx, cy, d], index) => {
    const entrance = band(t, ENTRANCES[index], ARRIVALS[index]);
    const [ex, ey] = CORNERS[index];
    const u = quiet ? 0 : 1 - entrance;
    const diameter = d * unit;
    const size = lerp(diameter, (narrow ? 0.28 : 0.2) * originalUnit, apart);
    const arc = quiet ? 0 : Math.sin(entrance * Math.PI);
    const drift = quiet ? 0 : Math.sin((t - 0.6) * 6) * entrance * (1 - band(t, 0.5, 0.56));
    const baseX = width / 2 + cx * unit;
    const baseY = height / 2 + cy * unit;
    const x = width * (arc * ARC_X[index] + drift * DRIFT_X[index]) + lerp(baseX, ex * width / 100, apart) + ENTRY_X[index] * u * width * 0.43;
    const cornerY = (narrow ? (ey < 50 ? 18 : 86) : (ey < 50 ? 25 : ey)) * height / 100;
    const y = height * (arc * ARC_Y[index] + drift * DRIFT_Y[index]) + lerp(baseY, cornerY, apart) + ENTRY_Y[index] * height * u;
    return {
      diameter,
      x: x - diameter / 2,
      y: y - diameter / 2,
      scale: (size / Math.max(1, diameter)) * (1 - 0.58 * u + 0.13 * Math.sin(Math.PI * u)),
      rotation: ROTATIONS[index] * u,
      opacity: entrance * (1 - 0.925 * exitFade)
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
