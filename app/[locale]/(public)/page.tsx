import { getTranslations, setRequestLocale } from "next-intl/server";
import { FollowUs } from "@/components/public/follow-us";
import { PublicPage } from "@/components/public/public-page";
import ImageFramer from "@/features/image-framer/components/image-framer";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("common");

  return (
    <PublicPage>
      <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl dark:text-zinc-50">
        {t("title")}
      </h1>
      <FollowUs />

      <ImageFramer />
    </PublicPage>
  );
}
