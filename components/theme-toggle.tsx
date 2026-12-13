"use client";

import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { Button } from "./ui/button";

export function ThemeToggle() {
  const t = useTranslations("nav.theme");
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      size="icon"
      variant="outline"
      aria-label={t("toggle")}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="relative flex items-center justify-center transition-all duration-200 dark:text-muted-foreground"
    >
      {mounted && (isDark
        ? <Sun aria-hidden="true" className="size-4" />
        : <Moon aria-hidden="true" className="size-4" />)}
    </Button>
  );
}
