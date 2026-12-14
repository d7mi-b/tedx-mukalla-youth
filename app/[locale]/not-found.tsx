import { getTranslations } from "next-intl/server";
import { PublicPage } from "@/components/public/public-page";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/routing";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <PublicPage>
      <div className="space-y-3">
        <p dir="ltr" className="text-6xl font-bold leading-none text-primary sm:text-8xl">
          404
        </p>
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">{t("title")}</h1>
        <p className="mx-auto max-w-md text-base text-muted-foreground sm:text-lg">
          {t("description")}
        </p>
      </div>
      <Link
        href="/"
        className={buttonVariants({ variant: "outline", size: "lg", className: "h-11 px-5" })}
      >
        {t("home")}
      </Link>
    </PublicPage>
  );
}
