import { memo } from "react";
import { ARTBOARD, type JourneyMotion } from "../lib/journey-motion";
import { JourneyCity } from "./journey-city";
import { JourneyFerry } from "./journey-ferry";
import { JourneyIsland } from "./journey-island";
import { JourneySky } from "./journey-sky";
import { JourneyWaves } from "./journey-waves";

export const JourneyBackdrop = memo(function JourneyBackdrop({ motion }: { motion: JourneyMotion }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-b from-[#faf6ec] to-white">
      <div className="absolute bottom-0 left-1/2 origin-bottom" style={{ width: ARTBOARD.width, height: ARTBOARD.height, marginLeft: -ARTBOARD.width / 2, transform: `scale(${motion.scale})` }}>
        <JourneySky edgeOffset={motion.edgeOffset} skyOffset={motion.skyOffset} />
        <JourneyWaves layer="back" viewportWidth={motion.visibleWidth} />
        <JourneyIsland offset={motion.islandOffset} />
        <JourneyCity offset={motion.cityOffset} />
        <JourneyFerry offset={motion.ferryOffset} lift={motion.ferryLift} />
        <JourneyWaves layer="front" viewportWidth={motion.visibleWidth} />
      </div>
    </div>
  );
}, (previous, next) =>
  previous.motion.sceneWidth === next.motion.sceneWidth &&
  previous.motion.sceneHeight === next.motion.sceneHeight,
);
