import type { CSSProperties } from "react";
import { WAVE_LAYERS } from "../lib/journey-waves-motion";
import styles from "../styles/journey-motion.module.css";

export function JourneyWaves() {
  return WAVE_LAYERS.map(({ width, top }, index) => (
    <div key={index} className={styles.waveLayer} style={{ top: top + "%", zIndex: index * 2 }}>
      <div
        data-journey-wave
        className={styles.waveMover}
        style={{
          "--journey-wave-tile": width + "px",
          width: `calc(100% + ${width * 2}px)`,
          backgroundImage: `url("/assets/landing/reference/wave-${index}.svg")`,
          backgroundSize: `${width}px 600px`,
          animationDuration: `${9 + index * 1.1}s`,
          animationDirection: index % 2 ? "reverse" : "normal",
        } as CSSProperties}
      />
    </div>
  ));
}
