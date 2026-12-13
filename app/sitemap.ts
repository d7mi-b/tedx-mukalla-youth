import type { MetadataRoute } from "next";
import { getLandingUrl } from "@/config/site";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: getLandingUrl("en"), ar: getLandingUrl("ar") };

  return routing.locales.map((locale) => ({
    url: languages[locale],
    alternates: { languages },
  }));
}
