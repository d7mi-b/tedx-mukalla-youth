import type { Locale } from "@/i18n/routing";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

const landingPath = { en: "/", ar: "/ar" } satisfies Record<Locale, string>;

export function getLandingUrl(locale: Locale): string {
  return siteUrl + landingPath[locale];
}

const phone = "+967 733 822 127";

export const siteContact = {
  email: "TEDxMukallaYouth@gmail.com",
  phone,
  phoneHref: "tel:" + phone.replaceAll(" ", ""),
};

export const socialProfiles = [
  { platform: "instagram", href: "https://www.instagram.com/tedxmukallayouth/" },
  { platform: "facebook", href: "https://www.facebook.com/Tedxmukallayouth/" },
  { platform: "linkedin", href: "" },
  { platform: "x", href: "" },
  { platform: "youtube", href: "https://www.youtube.com/@tedxmukallayouth" },
  { platform: "tiktok", href: "" },
].filter(({ href }) => href);
