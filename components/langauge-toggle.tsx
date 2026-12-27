"use client";

import { Link, routing, usePathname } from "@/i18n/routing";
import { Languages } from "lucide-react";
import { buttonVariants } from "./ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { useLocale, useTranslations } from "next-intl";

export default function LanguageToggle() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const targetLocale = routing.locales.find((supported) => supported !== locale);
  const label = t("switchLanguage");
  if (!targetLocale) return null;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Link
            href={pathname}
            locale={targetLocale}
            aria-label={label}
            className={buttonVariants({
              size: "icon",
              variant: "outline",
              className: "dark:text-muted-foreground",
            })}
          />
        }
      >
        <Languages aria-hidden="true" className="size-4" />
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
