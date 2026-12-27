export const STAGE_COUNT = 6;
export const LAST_STAGE = STAGE_COUNT - 1;
export const ARTBOARD = { width: 1440, height: 1024 } as const;

const FERRY_LIFTS = [0, 0, 0, 0, 10, 10] as const;
const STORY_FRAME_POSITIONS = [
  { x: 457.5, y: 350 },
  { x: 527.5, y: 350 },
  { x: 507, y: 350 },
  { x: 538.5, y: 350 },
  { x: 720.5, y: 380 },
] as const;
const STORY_READING_SPAN = 0.36;
const STORY_TRANSITION_SPAN = 0.14;

export function clamp(value: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}
export function interpolate(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
export type JourneyShore = { cityWidth: number; ferryWidth: number };

export function journeyMotion(progress: number, width: number, height: number, shore?: JourneyShore) {
  const fraction = clamp(progress);
  const position = fraction * LAST_STAGE;
  const voyage = clamp((fraction - 0.04) / 0.92);
  const sailed = voyage * voyage * (3 - 2 * voyage);
  const fromStage = Math.min(LAST_STAGE - 1, Math.floor(position));
  const stageProgress = position - fromStage;
  const widthScale = width / ARTBOARD.width;
  const heightScale = height / ARTBOARD.height;
  const isPortrait = width < height;
  const cityWidth = shore?.cityWidth ?? Math.min(width * 0.44, height * 0.66);
  const ferryWidth = shore?.ferryWidth ?? Math.min(width * 0.16, height * 0.21);
  const approach = clamp((fraction - 0.73) / 0.23);
  const docking = approach * approach * (3 - 2 * approach);
  const dockCorrection = isPortrait ? 0 : Math.max(0, width * 0.44 - (cityWidth + ferryWidth * 0.08));
  const scale = Math.max(
    0.01,
    isPortrait ? Math.min(heightScale, Math.max(widthScale, 0.52)) : Math.min(widthScale, heightScale),
  );
  const visibleWidth = width / scale;
  const edgeOffset = (visibleWidth - ARTBOARD.width) / 2;


  const skyOffset = -Math.max(0, height / scale - ARTBOARD.height);
  const compactSun = isPortrait && width < 600;
  const heroLogoWidth = Math.max(135, 285 * Math.min(1, Math.max(0.52, scale)));
  const heroLogoLeft = (width - heroLogoWidth) / 2;
  const compactSunWidth = Math.max(32, Math.min(width * 0.23, heroLogoLeft - 0.04 * width - 10));
  const sunArtScale = compactSun ? Math.min(1, compactSunWidth / (282 * scale)) : 1;
  const sunCenterX = (228.48 + 0.25 * edgeOffset) * scale;
  const sunCenterY = height - 779.73 * scale + skyOffset * scale;
  const compactSunCenterX = 4 + 0.04 * width + (282 * scale * sunArtScale) / 2;
  return {
    position,
    stage: Math.min(LAST_STAGE, Math.round(position)),
    scale,
    visibleWidth,
    edgeOffset,
    sceneHeight: height,
    sceneWidth: width,
    skyOffset,
    sunArtScale,
    sunInsetX: compactSun ? (compactSunCenterX - sunCenterX) / scale : Math.max(0, 4 / scale + 0.04 * visibleWidth - (87.48 + 0.25 * edgeOffset)),
    sunInsetY: compactSun ? (height * 0.1 - sunCenterY) / scale : 0,
    sunOffsetX: -0.04 * width * fraction,
    sunOffsetY: 0.08 * height * fraction,
    islandOffset: 115 * clamp((fraction - 0.10) / 0.30),
    cityOffset: -121 * (1 - clamp((fraction - 0.73) / 0.23)),
    ferryOffset: width * (0.73 - (isPortrait ? 0.18 : 0.29) * sailed) - dockCorrection * docking,
    ferryLift: interpolate(FERRY_LIFTS[fromStage], FERRY_LIFTS[fromStage + 1], stageProgress) - (height < 800 ? 16 : 0),
  };
}

export function storyMessagePosition(stage: number, width: number, height: number) {
  const layout = STORY_FRAME_POSITIONS[Math.max(0, Math.min(STORY_FRAME_POSITIONS.length - 1, stage - 1))];
  const portrait = width < height;
  return {
    left: portrait ? width / 2 : width * layout.x / ARTBOARD.width,
    top: portrait ? height * 0.31 : height * layout.y / ARTBOARD.height,
  };
}

export function storyPresentation(position: number, stage: number) {
  const offset = position - stage;
  const fade = clamp((Math.abs(offset) - STORY_READING_SPAN) / STORY_TRANSITION_SPAN);
  return {
    opacity: 1 - 0.45 * fade,
    translateX: Math.sign(offset) * 24 * fade,
  };
}

export type JourneyMotion = ReturnType<typeof journeyMotion>;

const DESKTOP_ARRIVAL_HOLD = 0.35;
const DESKTOP_RELEASE_SPAN = 0.24;

export function journeyTravelDistance(distance: number, viewportHeight: number, desktop: boolean) {
  return Math.max(1, distance - (desktop ? viewportHeight * DESKTOP_ARRIVAL_HOLD : 0));
}

export function journeyHandoff(scrollOffset: number, distance: number, viewportHeight: number, desktop: boolean) {
  const progress = clamp(scrollOffset / journeyTravelDistance(distance, viewportHeight, desktop));
  if (scrollOffset < 0) return { pin: "before", progress, landingY: 0 } as const;
  if (scrollOffset < distance) return { pin: "active", progress, landingY: 0 } as const;

  const offset = scrollOffset - distance;
  const releaseSpan = desktop ? viewportHeight * DESKTOP_RELEASE_SPAN : 0;
  if (releaseSpan > 0 && offset < releaseSpan) {
    const fraction = offset / releaseSpan;
    const landingY = -offset * (2 * fraction - fraction * fraction);
    return { pin: "landing", progress, landingY } as const;
  }
  return { pin: "after", progress, landingY: 0 } as const;
}
