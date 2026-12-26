import Image from "next/image";

export function TedxLandingLogo({ wide = false }: { wide?: boolean }) {
  if (wide) return (
    <div role="img" aria-label="TEDx Mukalla Youth" dir="ltr" className="flex max-w-full items-center justify-center gap-[3%]">
      <Image src="/assets/landing/1aa25c973caaafe7.svg" width={108} height={31} alt="" className="w-[28%] h-auto" />
      <Image src="/assets/landing/8b01e6c000cd4215.svg" width={138} height={32} alt="" className="w-[36%] h-auto" />
      <Image src="/assets/landing/999bea4046427e0f.svg" width={116} height={32} alt="" className="w-[30%] h-auto" />
    </div>
  );
  return (
    <div role="img" aria-label="TEDx Mukalla Youth" dir="ltr" className="relative h-8 w-[117px] shrink-0">
      <Image src="/assets/landing/8989cdd3c306e254.svg" width={47} height={14} alt="" className="absolute left-0 top-0" />
      <Image src="/assets/landing/179e0aa97ad3872a.svg" width={60} height={14} alt="" className="absolute left-px top-[18px]" />
      <Image src="/assets/landing/87e67a2468e0deef.svg" width={50} height={14} alt="" className="absolute left-[67px] top-[18px]" />
    </div>
  );
}
