import type { LandingContent } from "../landing-content";
import { TedxBadge } from "./tedx-badge";
import { AboutGallery } from "./about-gallery";
import { AboutPattern } from "./about-pattern";
import { EventAccordion } from "./event-accordion";
import styles from "../styles/about-section.module.css";

export function AboutSection({ content }: { content: LandingContent }) {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.spread} dir="rtl">
        <article className={styles.article}>
          <TedxBadge>{content.memory}</TedxBadge>
          <h2 id="about-title">{content.aboutTitle}</h2>
          <p>{content.aboutDescription}</p>
          <EventAccordion content={content} />
          <a href="#join" className={styles.joinLink}>{content.join} ↓</a>
        </article>
        <AboutGallery content={content} />
      </div>
      <div className={styles.pattern}><AboutPattern /></div>
    </section>
  );
}
