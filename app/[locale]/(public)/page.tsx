import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { hasSupportedLocale } from "@/i18n/routing";
import { getLandingContent } from "@/features/landing/lib/get-landing-content";
import { JourneySection } from "@/features/landing/components/journey-section";
import { AboutSection } from "@/features/landing/components/about-section";
import { JoinSection } from "@/features/landing/components/join-section";
import { LandingFooter } from "@/features/landing/components/landing-footer";
import layout from "@/features/landing/styles/landing-layout.module.css";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasSupportedLocale(locale)) notFound();
  setRequestLocale(locale);
  const content = await getLandingContent();
  return (
    <main className={layout.landingRoot}>
      <JourneySection content={content} />
      <AboutSection content={content} />
      <JoinSection content={content} />
      <LandingFooter content={content} direction={locale === "ar" ? "rtl" : "ltr"} />
    </main>
  );
}
