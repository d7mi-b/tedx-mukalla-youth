"use client";
import { useJourneyScroll } from "../hooks/use-journey-scroll";
import { useJourneyEntrance } from "../hooks/use-journey-entrance";
import entranceStyles from "../styles/journey-entrance.module.css";
import { JourneyStaticSequence } from "./journey-static-sequence";
import styles from "../styles/journey-section.module.css";
import type { LandingContent } from "../landing-content";
import { LandingHeader } from "./landing-header";
import { JourneyBackdrop } from "./journey-backdrop";
import { JourneyNarrative } from "./journey-narrative";
import { JourneyProgress } from "./journey-progress";
import { JourneyMotionControl } from "./journey-motion-control";
import { JourneyScrollHint } from "./journey-scroll-hint";

export function JourneySection({ content }: { content: LandingContent }) {
  const { trackRef, stageRef, sceneRef, progress, motion, messagePosition, goToStage } = useJourneyScroll();
  useJourneyEntrance(trackRef, stageRef, sceneRef);
  const stage = motion.stage;
  return (
    <section id="journey" ref={trackRef} data-journey-intro="pending" className={`${styles.track} ${entranceStyles.introTrack} relative bg-[#faf6ec] text-[#17215b]`}>
      <div ref={stageRef} className={`${styles.stage} sticky top-0 flex h-svh min-h-[420px] w-full flex-col overflow-hidden`}>
        <LandingHeader content={content} />
        <div ref={sceneRef} className={`${styles.scene} relative min-h-0 flex-1 overflow-hidden`}>
          <JourneyBackdrop motion={motion} />
          <JourneyMotionControl />
          <JourneyNarrative
            content={content}
            stage={stage}
            scale={motion.scale}
            messagePosition={messagePosition}
            onDiscover={() => goToStage(1)}
          />
          {stage === 0 ? <JourneyScrollHint content={content} onDiscover={() => goToStage(1)} /> : <JourneyProgress progress={progress} content={content} />}
        </div>
      </div>
      <JourneyStaticSequence content={content} />
    </section>
  );
}
