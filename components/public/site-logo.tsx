import Image from "next/image";

interface SiteLogoProps {
  alt: string;
  width: number;
  priority?: boolean;
}

export function SiteLogo({ alt, width, priority }: SiteLogoProps) {
  const height = Math.round((width * 32) / 117);
  const imageProps = { width, height, priority };

  return (
    <>
      <Image src="/assets/logo-light.svg" className="object-contain dark:hidden" alt={alt} {...imageProps} />
      <Image src="/logo.svg" className="hidden object-contain dark:block" alt={alt} {...imageProps} />
    </>
  );
}
