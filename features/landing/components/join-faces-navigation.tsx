import { ArrowDown } from "lucide-react";
import type { LandingContent } from "../landing-content";
import styles from "../styles/join-section.module.css";

type JoinFacesNavigationProps = { content: LandingContent; onSeek: (progress: number) => void };

export function JoinFacesNavigation({ content, onSeek }: JoinFacesNavigationProps) {
  return (
    <>
      <span className={styles.cue} data-face-cue>{content.faces.cue}<ArrowDown size={22} aria-hidden="true" /></span>
      <button type="button" className={styles.skipLink} onClick={() => onSeek(1)}>{content.faces.skip}</button>
    </>
  );
}
