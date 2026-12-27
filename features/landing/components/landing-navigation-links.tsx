import type { LandingContent } from "../landing-content";

type LandingNavigationLinksProps = { content: LandingContent; onNavigate?: () => void };

export function LandingNavigationLinks({ content, onNavigate }: LandingNavigationLinksProps) {
  return (
    <>
      <a href="#journey" onClick={onNavigate}>{content.story}</a>
      <a href="#about" onClick={onNavigate}>{content.about}</a>
      <a href="#join" onClick={onNavigate}>{content.join}</a>
    </>
  );
}
