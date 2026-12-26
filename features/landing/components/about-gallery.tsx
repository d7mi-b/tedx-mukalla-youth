/* eslint-disable @next/next/no-img-element -- Layered original Figma photo and mask. */
import Image from "next/image";
import type { LandingContent } from "../landing-content";
import layout from "../styles/landing-layout.module.css";

export function AboutGallery({ content }: { content: LandingContent }) {
  return (
    <figure className={`${layout.gallery} flex flex-col gap-7 md:gap-[2.222222vw]`}>
      <div className="relative aspect-[584/568] w-full overflow-hidden">
        <img src="/assets/landing/c151724aa532aefd.svg" alt="" className="absolute left-[3.86%] top-0 h-full w-[92.27%]" />
        <div className="absolute left-[3.48%] top-[11.22%] h-[73.49%] w-[85.47%] overflow-hidden" style={{ maskImage: 'url("/assets/landing/d90b53b64852f7d7.svg")', maskPosition: "76% 0.4%", maskSize: "83% 104.57%", maskRepeat: "no-repeat" }}>
          <img src="/assets/landing/14419dd55fcffda0.png" alt={content.galleryCaption} className="absolute left-[-20.54%] top-0 h-full w-[141.09%] max-w-none object-cover" />
        </div>
        <img src="/assets/landing/7aac161fa3e1c3bb.png" alt="" className="absolute right-[5.41%] top-[69.14%] h-[30.86%] w-[75.21%] -rotate-[1.64deg] object-contain" />
      </div>
      <figcaption className="flex items-center justify-center gap-5 text-[clamp(18px,1.65vw,24px)] text-[#faf6ec]" dir="ltr">
        <button type="button" disabled aria-label={content.galleryCaption} className="grid size-[42px] place-items-center rounded-full border border-[#faf6ec] opacity-70"><Image src="/assets/landing/fc4f2df683a95974.svg" width={16} height={16} alt="" className="-rotate-90 -scale-x-100" /></button>
        <span dir="auto">{content.galleryCaption}</span>
        <button type="button" disabled aria-label={content.galleryCaption} className="grid size-[42px] place-items-center rounded-full border border-[#faf6ec] opacity-70"><Image src="/assets/landing/1ed74593ab3bee07.svg" width={16} height={16} alt="" className="-rotate-90 -scale-x-100" /></button>
      </figcaption>
    </figure>
  );
}
