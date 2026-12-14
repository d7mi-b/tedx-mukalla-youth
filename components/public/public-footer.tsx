import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { ContactLinks } from "./contact-links";
import { SiteLogo } from "./site-logo";

export async function PublicFooter() {
  const t = await getTranslations("common");

  return (
    <footer className="border-t border-border/60 bg-card/50">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-10 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:gap-8">
          <div className="space-y-2 max-w-md">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-foreground hover:text-foreground"
            >
              <SiteLogo alt="" width={26} />
              <span className="text-base font-bold">{t("brand")}</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t("description")}
            </p>
          </div>
          <ContactLinks />
        </div>
      </div>
    </footer>
  );
}
