import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import LanguageToggle from "@/components/langauge-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { PublicFooter } from "./public-footer";
import { SiteLogo } from "./site-logo";

export async function PublicPage({ children }: { children: ReactNode }) {
  const t = await getTranslations("common");

  return (
    <div className="relative isolate flex min-h-svh flex-1 flex-col font-sans transition-colors duration-200">
      <div aria-hidden="true" className="absolute inset-0 -z-1 gradient-cover-center" />
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-8 sm:py-7 lg:px-12">
        <SiteLogo
          alt={t("brand")}
          width={100}
          priority
        />
        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-6 px-4 py-10 text-center sm:px-8 sm:py-14">
        {children}
      </main>

      <PublicFooter />
    </div>
  );
}
