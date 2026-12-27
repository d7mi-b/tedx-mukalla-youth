import { WAVE_LAYERS } from "../lib/journey-waves-motion";
import styles from "../styles/journey-motion.module.css";

export function JourneyWaves() {
  return <>{WAVE_LAYERS.map(({width, top}, index) => (
    <div key={index} className={styles.waveLayer} style={{ top: top + "%", zIndex: index * 2 }}>
      <div data-journey-wave className={styles.waveMover} style={{ width: `calc(100% + ${width}px)`, backgroundImage: `url("/assets/landing/reference/wave-${index}.svg")`, backgroundSize: `${width}px 600px` }} />
    </div>
  ))}</>;
}
