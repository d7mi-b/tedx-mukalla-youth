import { ARTBOARD, clamp, LAST_STAGE, storyPresentation, journeyTravelDistance, type JourneyMotion, type JourneyShore } from "./journey-motion";
import { WAVE_LAYERS, waveOffset } from "./journey-waves-motion";

export type JourneyViewport = { width: number; height: number; shore?: JourneyShore };
export type JourneyGeometry = JourneyViewport & { top: number; distance: number; viewportHeight: number; desktop: boolean };
export const DEFAULT_JOURNEY_VIEWPORT: JourneyViewport = {
  width: ARTBOARD.width,
  height: ARTBOARD.height,
};

export function measureJourney(track: HTMLElement, stage: HTMLElement, scene: HTMLElement): JourneyGeometry {
  const bounds = track.getBoundingClientRect();
  const cityWidth = findLayer(scene, 'city')?.offsetWidth ?? 0;
  const ferryWidth = findLayer(scene, 'ferry')?.offsetWidth ?? 0;
  return {
    top: bounds.top + window.scrollY,
    distance: Math.max(1, bounds.height - stage.clientHeight),
    width: scene.clientWidth,
    height: Math.max(1, scene.clientHeight),
    viewportHeight: stage.clientHeight,
    shore: cityWidth > 0 && ferryWidth > 0 ? { cityWidth, ferryWidth } : undefined,
    desktop: window.matchMedia("(min-width: 1200px)").matches,
  };
}

type JourneyLayers = {
  scene: HTMLElement;
  waves: HTMLElement[];
  island: HTMLElement | null;
  city: HTMLElement | null;
  sun: HTMLElement | null;
  ferry: HTMLElement | null;
  narrative: HTMLElement | null;
  progress: HTMLElement | null;
};

function findLayer(scene: HTMLElement, layer: keyof Omit<JourneyLayers, "scene" | "waves">) {
  return scene.querySelector<HTMLElement>(`[data-journey-layer="${layer}"]`);
}

export function collectJourneyLayers(scene: HTMLElement): JourneyLayers {
  return {
    scene,
    waves: Array.from(scene.querySelectorAll<HTMLElement>("[data-journey-wave]")),
    island: findLayer(scene, "island"),
    city: findLayer(scene, "city"),
    sun: findLayer(scene, "sun"),
    ferry: findLayer(scene, "ferry"),
    narrative: findLayer(scene, "narrative"),
    progress: findLayer(scene, "progress"),
  };
}

function setMotionProperty(element: HTMLElement | null, name: string, value: string) {
  if (element && element.style.getPropertyValue(name) !== value) {
    element.style.setProperty(name, value);
  }
}

export function applyJourneyMotion(layers: JourneyLayers, motion: JourneyMotion, progress: number) {
  const story = storyPresentation(motion.position, motion.stage);
  layers.waves.forEach((wave, index) => {
    const layer = WAVE_LAYERS[index];
    if (layer) setMotionProperty(wave, "--journey-wave-x", waveOffset(progress, layer, index) + "px");
  });
  setMotionProperty(layers.island, "--journey-island-x", motion.islandOffset + "%");
  setMotionProperty(layers.city, "--journey-city-x", motion.cityOffset + "%");
  setMotionProperty(layers.sun, "--journey-sun-x", motion.sunOffsetX + "px");
  setMotionProperty(layers.sun, "--journey-sun-y", motion.sunOffsetY + "px");
  setMotionProperty(layers.ferry, "--journey-ferry-x", motion.ferryOffset + "px");
  setMotionProperty(layers.ferry, "--journey-ferry-y", motion.ferryLift + "px");
  setMotionProperty(layers.narrative, "--journey-story-opacity", String(story.opacity));
  setMotionProperty(layers.narrative, "--journey-story-x", story.translateX + "px");

  if (!layers.progress?.isConnected && motion.stage > 0) {
    layers.progress = findLayer(layers.scene, "progress");
  }
  const travelled = clamp((progress - 0.15) / 0.81);
  setMotionProperty(layers.progress, "--journey-progress-width", travelled * 100 + "%");
  setMotionProperty(layers.progress, "--journey-progress-left", (1 - travelled) * 100 + "%");
}

export function journeyStageScrollTarget(geometry: JourneyGeometry, index: number) {
  return geometry.top + clamp(index / LAST_STAGE) * journeyTravelDistance(geometry.distance, geometry.viewportHeight, geometry.desktop);
}
