import { getTranslations } from "next-intl/server";
import { socialProfiles } from "@/config/site";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export async function FollowUs() {
  const t = await getTranslations();

  return (
    <section aria-labelledby="follow-us-heading" className="space-y-2 text-center text-lg text-gray-600 dark:text-zinc-400">
      <h2 id="follow-us-heading" className="font-semibold">
        {t("common.follow-us")}
      </h2>
      <ul className="flex flex-wrap items-center justify-center gap-2">
        {socialProfiles.map(({ platform, href }) => {
          const label = t(`social.${platform}`);

          return (
            <li key={platform}>
              <Tooltip>
                <TooltipTrigger
                  render={(
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex size-11 items-center justify-center rounded-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    />
                  )}
                >
                  <svg
                    aria-hidden="true"
                    className="size-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <use href={`/assets/social-icons.svg#${platform}`} />
                  </svg>
                </TooltipTrigger>
                <TooltipContent>{label}</TooltipContent>
              </Tooltip>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
