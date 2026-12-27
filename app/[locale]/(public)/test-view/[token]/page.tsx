import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { LAUNCH_AT } from "@/config/launch";
import { LANDING_PREVIEW_DIGEST, isPreviewTokenAllowed } from "@/config/landing-preview";
import { LandingPage } from "@/features/landing/components/landing-page";
import { hasSupportedLocale } from "@/i18n/routing";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
  alternates: null,
  openGraph: null,
  twitter: null,
};

export default async function LandingPreview({ params }: { params: Promise<{ locale: string; token: string }> }) {
  const { locale, token } = await params;
  if (!hasSupportedLocale(locale) || !isPreviewTokenAllowed(token, LANDING_PREVIEW_DIGEST, Date.parse(LAUNCH_AT))) notFound();
  setRequestLocale(locale);
  return <LandingPage locale={locale} />;
}
