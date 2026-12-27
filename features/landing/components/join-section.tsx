"use client";

import type { LandingContent } from "../landing-content";
import { useJoinFacesScroll } from "../hooks/use-join-faces-scroll";
import { JoinFacesIntro } from "./join-faces-intro";
import { JoinFacePortraits } from "./join-face-portraits";
import { JoinFacesInvitation } from "./join-faces-invitation";
import { JoinFacesNavigation } from "./join-faces-navigation";
import styles from "../styles/join-section.module.css";

export function JoinSection({ content }: { content: LandingContent }) {
  const { sectionRef, stageRef, seek } = useJoinFacesScroll();

  return (
    <section id="join" ref={sectionRef} aria-labelledby="join-faces-title" className={styles.section}>
      <div ref={stageRef} className={styles.stage} data-faces-stage>
        <JoinFacesIntro content={content} />
        <JoinFacePortraits />
        <JoinFacesInvitation content={content} />
        <JoinFacesNavigation content={content} onSeek={seek} />
      </div>
    </section>
  );
}
