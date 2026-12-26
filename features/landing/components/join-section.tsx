import layout from "../styles/landing-layout.module.css";
import styles from "../styles/join-section.module.css";
import Image from "next/image";
import { ImageFramerDialog } from "./image-framer-dialog";
import type { LandingContent } from "../landing-content";
import { TedxBadge } from "./tedx-badge";
import { TedxLandingLogo } from "./tedx-landing-logo";

export function JoinSection({ content }: { content: LandingContent }) {
  return (
    <section id="join" className="bg-white py-20 text-[#17215b] lg:py-[10.416667vw]">
      <div className={`${layout.container} ${layout.columns} grid items-center gap-y-12 md:grid-cols-2`} dir="ltr">
        <div className="flex flex-col items-center gap-8 md:gap-[2.222222vw]">
          <div className={layout.joinLogo}><TedxLandingLogo wide /></div>
          <Image src="/assets/landing/f295932cab869da2.png" alt={content.downloadHint} width={355} height={355} loading="eager" sizes="(max-width: 767px) 80vw, 24.652778vw" className={layout.joinPortrait} />
        </div>
        <div dir="auto" className={`${styles.copy} flex flex-col items-start text-start`}>
          <TedxBadge className={styles.badge}>{content.join}</TedxBadge>
          <h2 className={`${layout.sectionHeading} ${layout.heading} w-full text-[#680a02]`}>{content.joinTitle}</h2>
          <p className={`${layout.sectionBody} ${layout.bodyRegular} w-full`}>{content.joinDescription}</p>
          <div aria-hidden="true" className={styles.spacer} />
          <ImageFramerDialog label={content.upload} className={styles.action} />
          <p className={`${styles.note} ${layout.bodyRegular} w-full text-[#6f6f6f]`}>{content.downloadHint}</p>
        </div>
      </div>
    </section>
  );
}
