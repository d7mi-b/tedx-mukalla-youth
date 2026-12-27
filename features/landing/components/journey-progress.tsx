import type { LandingContent } from "../landing-content";
import { clamp } from "../lib/journey-motion";
import styles from "../styles/journey-controls.module.css";

export function JourneyProgress({ progress, content }: { progress: number; content: LandingContent }) {
  const travelled = clamp((progress - 0.15) / 0.81);
  return (
    <div data-journey-layer="progress" className={styles.controls} dir="ltr">
      <div className={styles.route}>
        <span>{content.city}</span>
        <div className={styles.rail} role="progressbar" aria-label={content.story} aria-valuenow={Math.round(travelled * 100)} aria-valuemin={0} aria-valuemax={100}>
          <div className={styles.fill} style={{ width: `var(--journey-progress-width, ${travelled * 100}%)` }} />
          <span className={styles.boat} aria-hidden="true" style={{ left: `var(--journey-progress-left, ${(1 - travelled) * 100}%)` }} />
        </div>
        <span>{content.island}</span>
      </div>
      <a href="#about" className={styles.skip}><span aria-hidden="true">&#8592;</span><span dir="auto">{content.skip}</span></a>
    </div>
  );
}