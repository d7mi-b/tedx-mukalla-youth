import Image from "next/image";
import type { LandingContent } from "../landing-content";
import styles from "../styles/join-section.module.css";

export function JoinFacesIntro({ content }: { content: LandingContent }) {
  return (
    <div className={styles.words}>
      <div data-face-word className={styles.wordLogo}>
        <Image src="/assets/landing/reference/faces-logo.webp" alt="TEDx Mukalla Youth" width={700} height={150} unoptimized className={styles.wordLogoImage} />
      </div>
      <h2 id="join-faces-title" data-face-word className={styles.headline}>{content.faces.headline}</h2>
      <p data-face-word className={styles.subline}>{content.faces.subline}</p>
    </div>
  );
}
