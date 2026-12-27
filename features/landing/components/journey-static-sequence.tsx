import type { LandingContent } from "../landing-content";
import { JourneyStageMessage } from "./journey-stage-message";
import styles from "../styles/journey-section.module.css";

export function JourneyStaticSequence({ content }: { content: LandingContent }) {
  return (
    <div id="journey-static" className={`${styles.staticSequence} bg-[#faf6ec]`}>
      {content.stages.map((message, index) => (
        <section key={message.first} className="flex min-h-[45svh] items-center justify-center px-4 py-10">
          <JourneyStageMessage message={message} content={content} final={index === content.stages.length - 1} scale={0.8} />
        </section>
      ))}
    </div>
  );
}
