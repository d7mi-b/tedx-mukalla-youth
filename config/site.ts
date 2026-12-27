import { routing, type Locale } from "@/i18n/routing";

const productionUrl = "https://www.tedxmukallayouth.com";
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
export const siteUrl = !configuredUrl || configuredUrl === "https://tedxmukallayouth.com"
  ? productionUrl
  : configuredUrl;

export function getLocalizedUrl(locale: Locale, path = "/"): string {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return siteUrl + prefix + path;
}

export function getLandingUrl(locale: Locale): string {
  return getLocalizedUrl(locale);
}

export function getLanguageAlternates(path = "/"): Record<string, string> {
  return Object.fromEntries(routing.locales.map((locale) => [locale, getLocalizedUrl(locale, path)]));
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
  { platform: "linkedin", href: "https://www.linkedin.com/company/tedxmukallayouth/" },
  { platform: "x", href: "https://x.com/tedxmukallayout" },
  { platform: "youtube", href: "https://www.youtube.com/@tedxmukallayouth" },
  { platform: "tiktok", href: "https://www.tiktok.com/@tedxmukallayouth" },
].filter(({ href }) => href);
