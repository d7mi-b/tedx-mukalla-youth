import Image from "next/image";
import type { LandingContent } from "../landing-content";
import { TedxLandingLogo } from "./tedx-landing-logo";
import { LandingNavigationLinks } from "./landing-navigation-links";
import { LandingMobileNavigation } from "./landing-mobile-navigation";
import layout from "../styles/landing-layout.module.css";
import styles from "../styles/landing-header.module.css";

export function LandingHeader({ content }: { content: LandingContent }) {
  return (
    <header data-journey-enter-part="header" className={`${layout.container} ${styles.header}`} dir="ltr">
      <a href="#journey" className={styles.brand} aria-label={content.home}><TedxLandingLogo /></a>
      <nav aria-label={content.explore} dir="rtl" className={styles.desktopNavigation}>
        <LandingNavigationLinks content={content} />
      </nav>
      <LandingMobileNavigation content={content} />
      <a href="#journey" className={styles.brandMark} aria-label={content.story}>
        <Image src="/assets/landing/3f14cc2f3dfd22f0.svg" width={59} height={32} alt="" priority />
      </a>
    </header>
  );
}
