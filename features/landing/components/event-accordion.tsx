import Image from "next/image";
import type { LandingContent } from "../landing-content";
import layout from "../styles/landing-layout.module.css";

export function EventAccordion({ content }: { content: LandingContent }) {
  return (
    <details open className="group w-full border-t border-[#faf6ec]/75 pt-3 text-[#faf6ec]">
      <summary className={`${layout.faqHeading} ${layout.heading} flex cursor-pointer list-none items-center justify-between gap-3 px-2 [&::-webkit-details-marker]:hidden`}>
        <span>{content.faqTitle}</span><Image alt="" src="/assets/landing/d33d59ebf253af3d.svg" width={16} height={16} className="rotate-180 group-open:rotate-0" />
      </summary>
      <p className={`${layout.sectionBody} ${layout.bodyMedium} mt-4`}>{content.faqDescription}</p>
    </details>
  );
}
