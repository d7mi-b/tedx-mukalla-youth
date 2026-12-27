import type { MetadataRoute } from "next";
import { getLanguageAlternates, getLandingUrl } from "@/config/site";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = getLanguageAlternates();

  return routing.locales.map((locale) => ({
    url: getLandingUrl(locale),
    alternates: { languages },
  }));
}
