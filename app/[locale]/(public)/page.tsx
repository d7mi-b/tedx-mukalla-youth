import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { hasSupportedLocale } from "@/i18n/routing";
import { LandingPage } from "@/features/landing/components/landing-page";

import { getSiteMetadata } from "@/config/site-metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasSupportedLocale(locale)) notFound();
  const t = await getTranslations({ locale });
  return getSiteMetadata(locale, t("landing.seoTitle"), t("landing.seoDescription"), t("common.brand"));
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasSupportedLocale(locale)) notFound();
  setRequestLocale(locale);
  return <LandingPage locale={locale} />;
}
