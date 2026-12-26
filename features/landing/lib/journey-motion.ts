export const STAGE_COUNT = 6;
export const LAST_STAGE = STAGE_COUNT - 1;
export const ARTBOARD = { width: 1440, height: 1024 } as const;
const FERRY_OFFSETS = [0, 120, 140, 200, 60, 360] as const;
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
export function journeyMotion(progress: number, width: number, height: number) {
  const position = clamp(progress) * LAST_STAGE;
  const fromStage = Math.min(LAST_STAGE - 1, Math.floor(position));
  const stageProgress = position - fromStage;
  const widthScale = width / ARTBOARD.width;
  const heightScale = height / ARTBOARD.height;
  const isPortrait = width < height;
  const scale = Math.max(
    0.01,
    isPortrait ? Math.min(heightScale, Math.max(widthScale, 0.52)) : Math.min(widthScale, heightScale),
  );
  const visibleWidth = width / scale;
  const edgeOffset = (visibleWidth - ARTBOARD.width) / 2;
  const crop = Math.max(0, -edgeOffset);
  const horizontalScale = visibleWidth / ARTBOARD.width;
  return {
    position,
    stage: Math.min(LAST_STAGE, Math.round(position)),
    scale,
    visibleWidth,
    edgeOffset,
    sceneHeight: height,
    sceneWidth: width,
    skyOffset: -Math.max(0, height / scale - ARTBOARD.height),
    islandOffset: clamp(position / 1.25) * (720 + crop) + edgeOffset,
    cityOffset: -(1 - clamp((position - 3.65) / 1.35)) * (1000 + crop) - edgeOffset,
    ferryOffset: interpolate(FERRY_OFFSETS[fromStage], FERRY_OFFSETS[fromStage + 1], stageProgress) * horizontalScale,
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
