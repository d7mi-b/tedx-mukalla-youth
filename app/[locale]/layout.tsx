import type { Metadata } from "next";
import { getMessages, getTimeZone, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { hasSupportedLocale, routing } from "@/i18n/routing";
import "../globals.css";
import { getLandingUrl, siteUrl } from "@/config/site";
import { LocaleProviders } from "./providers";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasSupportedLocale(locale)) notFound();
  const t = await getTranslations({ locale });
  const siteName = t("common.brand");
  const url = getLandingUrl(locale);
  const title = `${t("common.title")} | ${siteName}`;
  const description = t("common.description");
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
    openGraph: {
      title,
      description,
      siteName,
      url,
      type: "website",
      images: [sharingImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [sharingImage],
    },
    alternates: {
      canonical: url,
      languages: {
        en: getLandingUrl("en"),
        ar: getLandingUrl("ar"),
      },
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasSupportedLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const [messages, timeZone] = await Promise.all([
    getMessages({ locale }),
    getTimeZone({ locale }),
  ]);
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col text-foreground transition-colors duration-200">
        <LocaleProviders locale={locale} messages={messages} timeZone={timeZone}>
          {children}
        </LocaleProviders>
      </body>
    </html>
  );
}
