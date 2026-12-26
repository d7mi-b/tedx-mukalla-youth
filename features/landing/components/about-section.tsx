import layout from "../styles/landing-layout.module.css";
import type { LandingContent } from "../landing-content";
import { TedxBadge } from "./tedx-badge";
import { AboutGallery } from "./about-gallery";
import { AboutPattern } from "./about-pattern";
import { EventAccordion } from "./event-accordion";
import styles from "../styles/about-section.module.css";

export function AboutSection({ content }: { content: LandingContent }) {
  return (
    <section id="about" className={`${styles.section} relative flex items-center bg-no-repeat text-white`} style={{ backgroundImage: 'url("/assets/landing/a34d726346b680de.svg"), linear-gradient(#194979, #faf6ec)', backgroundSize: "100% 100%, 100% 100%" }}>
      <div className={`${layout.container} flex flex-col gap-12 lg:gap-[5.555556vw]`}>
        <div className={`${layout.columns} grid items-center gap-y-10 md:grid-cols-2`} dir="ltr">
          <AboutGallery content={content} />
          <div dir="auto" className="flex flex-col items-start gap-6 text-start">
            <TedxBadge>{content.memory}</TedxBadge>
            <h2 className={`${layout.sectionHeading} ${layout.heading}`}>{content.aboutTitle}</h2>
            <p className={`${layout.sectionBody} ${layout.bodyMedium} text-[#faf6ec]`}>{content.aboutDescription}</p>
            <div className="h-2" />
            <EventAccordion content={content} />
          </div>
        </div>
        <AboutPattern />
      </div>
    </section>
  );
}
