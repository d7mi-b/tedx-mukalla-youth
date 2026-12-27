import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";
import { getLandingUrl, getLanguageAlternates, siteUrl } from "./site";

export function getSiteMetadata(locale: Locale, title: string, description: string, siteName: string): Metadata {
  const url = getLandingUrl(locale);
  const sharingImage = {
    url: "/assets/social-card.png",
    type: "image/png",
    width: 1200,
    height: 630,
    alt: siteName,
  };

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: { canonical: url, languages: getLanguageAlternates() },
    openGraph: {
      title,
      description,
      siteName,
      url,
      locale: locale === "ar" ? "ar_YE" : "en_US",
      type: "website",
      images: [sharingImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [sharingImage],
    },
  };
}
