import { getTranslations, setRequestLocale } from "next-intl/server";
import { ThemeToggle } from "@/components/theme-toggle";
import LanguageToggle from "@/components/langauge-toggle";
import { PublicFooter } from "@/components/public/public-footer";
import { SiteLogo } from "@/components/public/site-logo";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations();

  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans transition-colors duration-200">
      <div className="absolute inset-0 -z-1 gradient-cover-center" />
      <main className="flex flex-1 w-full max-w-6xl flex-col items-center space-y-6 py-32 px-16 sm:items-start shadow-xs">
        <div className="flex w-full justify-between items-start gap-4">
          <SiteLogo
            alt={t("common.brand")}
            width={100}
            height={20}
            priority
          />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </div>

        <header>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-zinc-50">
            {t("common.title")}
          </h1>
        </header>

        <p className="text-gray-600 dark:text-zinc-400 text-lg text-center sm:text-start">
          {t("common.description")}
        </p>

      </main>
      <div className="w-full"><PublicFooter /></div>
    </div>
  );
}
