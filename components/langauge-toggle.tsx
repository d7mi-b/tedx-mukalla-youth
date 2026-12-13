"use client";

import { Link, usePathname } from "@/i18n/routing";
import { Languages } from "lucide-react";
import { buttonVariants } from "./ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { useLocale, useTranslations } from "next-intl";

export default function LanguageToggle() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const targetLocale = locale === "ar" ? "en" : "ar";
  const label = t("switchLanguage");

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
