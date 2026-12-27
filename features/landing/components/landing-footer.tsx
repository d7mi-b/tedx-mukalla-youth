import Image from "next/image";
import type { LandingContent } from "../landing-content";
import { LandingSocialLinks } from "./landing-social-links";
import layout from "../styles/landing-layout.module.css";
import styles from "../styles/landing-footer.module.css";

export function LandingFooter({ content, direction }: { content: LandingContent; direction: "ltr" | "rtl" }) {
  return (
    <footer className={`${styles.footer} text-[#faf6ec]`}>
      <div className={`${layout.container} ${styles.inner}`}>
        <div className={styles.grid} dir="ltr">
          <section dir={direction} className={`${styles.group} ${styles.brand} text-start`}>
            <Image alt={content.story} src="/assets/landing/fb456b762d732dea.svg" width={91} height={50} />
            <div className="flex flex-col gap-2">
              <h2 className={styles.title}>{content.footerTitle}</h2>
              <p className={styles.brandDescription}>{content.footerDescription}</p>
            </div>
          </section>
          <nav dir="auto" aria-label={content.explore} className={`${styles.group} ${styles.navigation} text-start`}>
            <h2 className={styles.title}>{content.explore}</h2>
            <div className={styles.links}>
              <a href="#journey">{content.home}</a>
              <a href="#journey">{content.story}</a>
              <a href="#about">{content.about}</a>
              <a href="#join">{content.join}</a>
            </div>
          </nav>
          <section dir={direction} className={`${styles.group} ${styles.social} text-start`}>
            <h2 className={styles.title}>{content.followTitle}</h2>
            <p className={styles.socialDescription}>{content.followDescription}</p>
            <LandingSocialLinks />
          </section>
        </div>
        <div className={styles.legal} dir="ltr">
          <p className="flex flex-wrap items-center gap-1.5">
            <span dir="auto">{content.footerCreditTeam}</span>
            <Image src="/assets/landing/78597237ede2cc32.svg" alt="" width={14} height={14} />
            <span dir="auto">{content.footerCreditPlace}</span>
          </p>
          <div dir={direction} className="flex max-w-[450px] flex-col gap-1 text-start">
            <p>{content.footerRights}</p>
            <p className={styles.license}>{content.footerLicense}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
