import { getTranslations } from "next-intl/server";
import type { LandingContent } from "../landing-content";

export async function getLandingContent(): Promise<LandingContent> {
  const t = await getTranslations("landing");

  return {
    story: t("story"),
    about: t("about"),
    join: t("join"),
    heroTitle: t("heroTitle"),
    heroDescription: t("heroDescription"),
    discoverStory: t("discoverStory"),
    scrollHint: t("scrollHint"),
    skip: t("skip"),
    city: t("city"),
    island: t("island"),
    location: t("location"),
    discoverEvent: t("discoverEvent"),
    galleryCaption: t("galleryCaption"),
    memory: t("memory"),
    aboutTitle: t("aboutTitle"),
    aboutDescription: t("aboutDescription"),
    faqTitle: t("faqTitle"),
    faqDescription: t("faqDescription"),
    joinTitle: t("joinTitle"),
    joinDescription: t("joinDescription"),
    upload: t("upload"),
    downloadHint: t("downloadHint"),
    footerDescription: t("footerDescription"),
    footerTitle: t("footerTitle"),
    footerCreditTeam: t("footerCreditTeam"),
    footerCreditPlace: t("footerCreditPlace"),
    footerRights: t("footerRights"),
    footerLicense: t("footerLicense"),
    explore: t("explore"),
    home: t("home"),
    followTitle: t("followTitle"),
    followDescription: t("followDescription"),
    stages: [
      {
        first: t("stages.shore.first"),
        emphasis: t("stages.shore.emphasis"),
        divider: "wave",
      },
      {
        first: t("stages.people.first"),
        emphasis: t("stages.people.emphasis"),
        last: t("stages.people.last"),
        divider: "wave",
      },
      {
        first: t("stages.ideas.first"),
        emphasis: t("stages.ideas.emphasis"),
        last: t("stages.ideas.last"),
        divider: "knot",
      },
      {
        first: t("stages.dream.first"),
        emphasis: t("stages.dream.emphasis"),
        last: t("stages.dream.last"),
        divider: "knot",
        dividerBefore: true,
      },
      {
        first: t("stages.arrival.first"),
        emphasis: t("stages.arrival.emphasis"),
        divider: "knot",
      },
    ],
  };
}
