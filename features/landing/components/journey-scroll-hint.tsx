import type { LandingContent } from "../landing-content";

export function JourneyScrollHint({ content, onDiscover }: { content: LandingContent; onDiscover: () => void }) {
  return (
    <button type="button" data-journey-enter-part="hint" onClick={onDiscover} className="absolute bottom-[1.5%] left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap text-sm font-medium text-white [text-shadow:0_1px_4px_#16192bb3] sm:text-[18px]">
      {content.scrollHint}
      <span aria-hidden="true" className="flex h-[33px] w-[21px] shrink-0 justify-center rounded-[20px] border border-white pt-[4px] shadow-sm"><span className="h-2 w-[3px] rounded-full bg-white" /></span>
    </button>
  );
}
