import Image from "next/image";
import { JourneyEntranceLogo } from "./journey-entrance-logo";
import { TedxButton } from "@/components/tedx-button";
import layout from "../styles/landing-layout.module.css";
import type { LandingContent } from "../landing-content";

export function JourneyHeroContent({ content, onDiscover, scale }: { content: LandingContent; onDiscover: () => void; scale: number }) {
  const fit = Math.min(1, Math.max(0.52, scale));
  return (
    <div className="mx-auto flex max-w-[850px] flex-col items-center px-5 text-center" style={{ gap: 32 * fit }}>
      <JourneyEntranceLogo label={content.story} width={Math.max(135, 285 * fit)} />
      <div data-journey-enter-part="copy" className="flex w-full flex-col items-center gap-2">
        <h1 className={`${layout.heading} pt-1 text-[#680a02]`} style={{ fontSize: Math.max(30, 64 * fit) }}>{content.heroTitle}</h1>
        <p className={`${layout.heroBody} text-[#17215b]`} style={{ fontSize: Math.max(16, 24 * fit), maxWidth: Math.max(280, 450 * fit) }}>{content.heroDescription}</p>
      </div>
      <div data-journey-enter-part="actions" className="flex w-full flex-nowrap items-center justify-center gap-2 sm:gap-3" style={{ paddingTop: 14.4 * fit }} dir="ltr">
        <button type="button" onClick={onDiscover} className="inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-full px-2 text-center font-medium text-[#17215b] sm:gap-3 sm:px-8" style={{ fontSize: Math.max(14, 20 * fit) }}>
          <Image src="/assets/landing/b5ab8a8db2633f3c.svg" alt="" width={24} height={24} className="shrink-0" />
          <span dir="auto" className="min-w-0">{content.discoverStory}</span>
        </button>
        <TedxButton size={fit < 0.8 ? "sm" : "default"} render={<a href="#join" />} nativeButton={false}><span dir="auto">{content.join}</span></TedxButton>
      </div>
    </div>
  );
}
