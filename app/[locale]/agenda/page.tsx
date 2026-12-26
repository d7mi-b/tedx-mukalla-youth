import type { Metadata } from "next";
import Image from "next/image";
import localFont from "next/font/local";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, hasSupportedLocale } from "@/i18n/routing";
import { getLanguageAlternates, getLocalizedUrl } from "@/config/site";
import { notFound } from "next/navigation";
import { AgendaTimeline } from "./timeline";
import { agendaSchedule } from "./schedule";
import styles from "./agenda.module.css";

const notoKufi = localFont({
  src: [
    { path: "../../../public/fonts/noto-kufi-arabic/regular.ttf", weight: "400" },
    { path: "../../../public/fonts/noto-kufi-arabic/medium.ttf", weight: "500" },
    { path: "../../../public/fonts/noto-kufi-arabic/bold.ttf", weight: "700" },
  ],
  display: "swap",
  variable: "--font-agenda",
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasSupportedLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: "agenda" });
  const url = getLocalizedUrl(locale, "/agenda");
  return {
    title: t("pageTitle"),
    description: t("description"),
    alternates: {
      canonical: url,
      languages: getLanguageAlternates("/agenda"),
    },
    openGraph: {
      title: t("pageTitle"),
      description: t("description"),
      url,
      images: ["/assets/social-card.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: t("pageTitle"),
      description: t("description"),
      images: ["/assets/social-card.png"],
    },
  };
}

export default async function AgendaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("agenda");
  const items = agendaSchedule.map((entry) => ({
    ...entry,
    title: t(`items.${entry.id}`),
    // These two mobile line breaks are intentional in the Figma layout.
    titleLines: locale === "ar" && (entry.id === "structure" || entry.id === "team")
      ? [t(`mobileLines.${entry.id}.first`), t(`mobileLines.${entry.id}.second`)]
      : undefined,
  }));

  return (
    <main className={`${notoKufi.variable} ${styles.page}`} aria-labelledby="agenda-title">
      <header className={styles.header}>
        <Link href="/" className={styles.logo} aria-label={t("home")}>
          <Image src="/assets/agenda/logo-light.svg" alt="TEDx Mukalla Youth" width={480} height={41.0214} priority className={styles.logoLightDesktop} />
          <Image src="/assets/agenda/logo-dark.svg" alt="TEDx Mukalla Youth" width={480} height={41.0214} priority className={styles.logoDarkDesktop} />
          <Image src="/assets/agenda/logo-light-mobile.svg" alt="TEDx Mukalla Youth" width={220} height={18.8015} priority className={styles.logoLightMobile} />
          <Image src="/assets/agenda/logo-dark-mobile.svg" alt="TEDx Mukalla Youth" width={220} height={18.8015} priority className={styles.logoDarkMobile} />
        </Link>
        <h1 id="agenda-title" className={styles.heading} dir={locale === "ar" ? "rtl" : "ltr"}>
          {t("titleLead")}{" "}<br className={styles.headingBreak} />{t("titleEvent")}
        </h1>
      </header>
      <AgendaTimeline items={items} toLabel={t("to")} />
    </main>
  );
}
