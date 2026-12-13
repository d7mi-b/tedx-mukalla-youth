import Image from "next/image";

interface SiteLogoProps {
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
}

export function SiteLogo({ alt, ...props }: SiteLogoProps) {
  return (
    <>
      <Image src="/assets/logo-light.svg" className="object-contain dark:hidden" alt={alt} {...props} />
      <Image src="/logo.svg" className="hidden object-contain dark:block" alt={alt} {...props} />
    </>
  );
}
