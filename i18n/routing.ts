import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

const locales = ["ar"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "ar",
  localePrefix: "as-needed",
  localeDetection: false,
});

export function hasSupportedLocale(locale: string): locale is Locale {
  return locales.some((supported) => supported === locale);
}

export const { Link, usePathname } = createNavigation(routing);
