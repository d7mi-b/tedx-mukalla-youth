import layout from "../styles/landing-layout.module.css";
import Image from "next/image";
import type { LandingContent } from "../landing-content";

export function JourneyProgress({ progress, content }: { progress: number; content: LandingContent }) {
  return (
    <div data-journey-layer="progress" className={`${layout.container} absolute inset-x-0 bottom-7 z-10 flex flex-wrap items-center justify-between gap-2 text-white [text-shadow:0_1px_4px_#16192bb3] sm:bottom-10 sm:flex-nowrap`} dir="ltr">
      <a href="#about" className="flex items-center gap-2 text-sm font-medium sm:text-[18px]">
        <Image src="/assets/landing/facab10b779d25b6.svg" alt="" width={24} height={24} /><span dir="auto">{content.skip}</span>
      </a>
      <div className="order-last flex w-full items-center justify-center gap-2 sm:order-none sm:w-auto sm:gap-3">
        <span>{content.city}</span>
        <div className="relative h-1.5 w-[min(45vw,300px)] rounded-full sm:w-[20.833333vw] bg-white/50" role="progressbar" aria-label={content.story} aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
          <div className="absolute inset-y-0 right-0 rounded-full bg-white" style={{ width: "100%", transform: `scaleX(var(--journey-progress, ${progress}))`, transformOrigin: "right", willChange: "transform" }} />
          <Image src="/assets/landing/4234bf82d653fd74.svg" alt="" width={24} height={24} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `var(--journey-progress-left, ${(1 - progress) * 100}%)` }} />
        </div>
        <span>{content.island}</span>
      </div>
      <div className="flex items-center gap-2 text-sm sm:text-[18px]">
        <span dir="auto">{content.location}</span><Image src="/assets/landing/2f04e1d4af72d4a8.svg" alt="" width={24} height={24}/>
      </div>
    </div>
  );
}
