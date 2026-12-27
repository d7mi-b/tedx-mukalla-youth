import { memo } from "react";
import type { JourneyMotion } from "../lib/journey-motion";
import { JourneyCity } from "./journey-city";
import { JourneyFerry } from "./journey-ferry";
import { JourneyIsland } from "./journey-island";
import { JourneySky } from "./journey-sky";
import { JourneyWaves } from "./journey-waves";
import styles from "../styles/journey-motion.module.css";

export const JourneyBackdrop = memo(function JourneyBackdrop({ motion }: { motion: JourneyMotion }) {
  return (
    <div aria-hidden="true" className={styles.backdrop}>
      <JourneySky offsetX={motion.sunOffsetX} offsetY={motion.sunOffsetY} />
      <div className={styles.world} data-journey-enter-part="waves">
        <JourneyWaves />
        <JourneyIsland offset={motion.islandOffset} />
        <JourneyCity offset={motion.cityOffset} />
        <JourneyFerry offset={motion.ferryOffset} />
      </div>
    </div>
  );
}, (a, b) => a.motion.sceneWidth === b.motion.sceneWidth && a.motion.sceneHeight === b.motion.sceneHeight);
