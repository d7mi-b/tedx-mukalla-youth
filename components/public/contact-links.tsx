import { Mail, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { siteContact } from "@/config/site";

export async function ContactLinks() {
  const t = await getTranslations("contact");

  return (
    <section className="space-y-2">
      <h2 className="text-sm font-semibold text-foreground">{t("title")}</h2>
      <address className="flex flex-col items-start gap-2 text-sm text-muted-foreground not-italic">
        <a
          href={`mailto:${siteContact.email}`}
          className="inline-flex max-w-full items-center gap-2 hover:text-foreground"
        >
          <Mail aria-hidden="true" className="size-4 shrink-0" />
          <span className="sr-only">{t("email")} </span>
          <bdi dir="ltr" className="min-w-0 break-all">
            {siteContact.email}
          </bdi>
        </a>
        <a
          href={siteContact.phoneHref}
          className="inline-flex items-center gap-2 hover:text-foreground"
        >
          <Phone aria-hidden="true" className="size-4 shrink-0" />
          <span className="sr-only">{t("phone")} </span>
          <bdi dir="ltr">{siteContact.phone}</bdi>
        </a>
      </address>
    </section>
  );
}
