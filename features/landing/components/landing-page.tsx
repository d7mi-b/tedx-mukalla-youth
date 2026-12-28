import type { Locale } from "@/i18n/routing";
import { getLandingContent } from "../lib/get-landing-content";
import { JourneySection } from "./journey-section";
import { AboutSection } from "./about-section";
import { JoinSection } from "./join-section";
import { LandingFooter } from "./landing-footer";
import { LandingAudio } from "./landing-audio";
import layout from "../styles/landing-layout.module.css";

export async function LandingPage({ locale }: { locale: Locale }) {
  const content = await getLandingContent();
  return (
    <main className={layout.landingRoot}>
      <LandingAudio content={content} />
      <JourneySection content={content} />
      <AboutSection content={content} />
      <JoinSection content={content} />
      <LandingFooter content={content} direction={locale === "ar" ? "rtl" : "ltr"} />
    </main>
  );
}
