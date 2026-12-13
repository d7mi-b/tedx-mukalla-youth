import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { SiteLogo } from "./site-logo";

export async function PublicFooter() {
  const t = await getTranslations("common");

  return (
    <footer className="mt-auto border-t border-border/60 bg-card/50">
      <div className="mx-auto max-w-6xl py-10">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="space-y-2 max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-foreground hover:text-foreground"
            >
              <SiteLogo alt="" width={26} height={26} />
              <span className="text-base font-bold">{t("brand")}</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("description")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
