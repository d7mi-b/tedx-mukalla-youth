import type { Locale } from "@/i18n/routing";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

const landingPath = { en: "/", ar: "/ar" } satisfies Record<Locale, string>;

export function getLandingUrl(locale: Locale): string {
  return siteUrl + landingPath[locale];
}
