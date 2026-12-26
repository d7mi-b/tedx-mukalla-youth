import type { LandingContent } from "../landing-content";
import { LAST_STAGE } from "../lib/journey-motion";
import { JourneyHeroContent } from "./journey-hero-content";
import { JourneyStageMessage } from "./journey-stage-message";
import styles from "../styles/journey-section.module.css";

type JourneyNarrativeProps = {
  content: LandingContent;
  stage: number;
  scale: number;
  messagePosition: { left: number; top: number };
  onDiscover: () => void;
};

export function JourneyNarrative({ content, stage, scale, messagePosition, onDiscover }: JourneyNarrativeProps) {
  return (
    <div data-journey-layer="narrative" className={styles.narrative}>
      {stage === 0 ? (
        <div className={styles.heroNarrative}>
          <JourneyHeroContent content={content} onDiscover={onDiscover} scale={scale} />
        </div>
      ) : (
        <div className={styles.storyNarrative} style={messagePosition}>
          <JourneyStageMessage
            message={content.stages[stage - 1]}
            content={content}
            final={stage === LAST_STAGE}
            scale={scale}
          />
        </div>
      )}
    </div>
  );
}
