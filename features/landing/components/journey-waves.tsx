import type { CSSProperties } from "react";
import styles from "../styles/journey-motion.module.css";
const waves = [
  { width: 54, top: 0, duration: 12 }, { width: 66, top: 8, duration: 9 },
  { width: 76, top: 19, duration: 7 }, { width: 89, top: 35, duration: 10 },
  { width: 104, top: 52, duration: 8 }, { width: 128, top: 74, duration: 11 }
] as const;
export function JourneyWaves() {
  return <>{waves.map(({width, top, duration}, index) => (
    <div key={index} className={styles.waveLayer} style={{ top: top + "%", zIndex: index * 2 }}>
      <div data-journey-wave className={styles.waveMover} style={{ "--wave-travel": -width + "px", width: `calc(100% + ${width}px)`, backgroundImage: `url("/assets/landing/reference/wave-${index}.svg")`, backgroundSize: `${width}px 600px`, animationDuration: duration + "s", animationDirection: index % 2 ? "reverse" : "normal" } as CSSProperties} />
    </div>
  ))}</>;
}
