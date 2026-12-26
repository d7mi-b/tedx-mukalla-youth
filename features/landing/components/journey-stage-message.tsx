import Image from "next/image";
import type { LandingContent, JourneyMessage } from "../landing-content";

export function JourneyStageMessage({ message, content, final, scale }: { message: JourneyMessage; content: LandingContent; final: boolean; scale: number }) {
  const divider = message.divider === "wave" ? "/assets/landing/a5b7467307e7d9aa.svg" : "/assets/landing/4f3795745dfb2f1c.svg";
  const fit = Math.min(1, Math.max(0.52, scale));
  return (
    <div className="mx-auto flex max-w-[90vw] flex-col items-center px-4 text-center font-medium leading-[1.2]" style={{ gap: 8 * fit }}>
      <p className="text-[#17205a]" style={{ fontSize: Math.max(24, 48 * fit) }}>{message.first}</p>
      {message.dividerBefore && <Image src={divider} alt="" width={108} height={16} />}
      <p className="text-[#670000]" style={{ fontSize: Math.max(36, 80 * fit) }}>{message.emphasis}</p>
      {!message.dividerBefore && <Image src={divider} alt="" width={message.divider === "wave" ? 160 : 108} height={message.divider === "wave" ? 8 : 16} />}
      {message.last && <p className="text-[#17205a]" style={{ fontSize: Math.max(24, 48 * fit) }}>{message.last}</p>}
      {final && <a href="#about" className="flex items-center gap-2 text-[#17205a]" style={{ fontSize: Math.max(22, 48 * fit) }}><Image src="/assets/landing/7595ef20409c4bb1.svg" alt="" width={32} height={32} />{content.discoverEvent}</a>}
    </div>
  );
}
