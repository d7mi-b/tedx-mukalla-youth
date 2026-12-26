import layout from "../styles/landing-layout.module.css";
import Image from "next/image";
import type { LandingContent } from "../landing-content";
import { TedxLandingLogo } from "./tedx-landing-logo";

export function LandingHeader({ content }: { content: LandingContent }) {
  return (
    <header className={`${layout.container} relative z-10 grid grid-cols-[1fr_auto] items-center gap-2 py-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-6 sm:px-[clamp(16px,1.666667vw,32px)] sm:py-6`} dir="ltr">
      <a href="#journey" className="justify-self-start" aria-label={content.home}><TedxLandingLogo /></a>
      <nav aria-label={content.explore} className="order-3 col-span-2 flex items-center justify-center gap-4 text-[14px] font-medium text-[#17215b] sm:order-none sm:col-span-1 sm:gap-10 sm:text-[18px]">
        <a href="#join">{content.join}</a>
        <a href="#about">{content.about}</a>
        <a href="#journey">{content.story}</a>
      </nav>
      <a href="#journey" className="justify-self-end" aria-label={content.story}><Image src="/assets/landing/3f14cc2f3dfd22f0.svg" width={59} height={32} alt="" priority /></a>
    </header>
  );
}
