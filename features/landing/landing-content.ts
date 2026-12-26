export type JourneyMessage = { first: string; emphasis: string; last?: string; divider: "wave" | "knot"; dividerBefore?: boolean };
export type LandingContent = {
  story: string; about: string; join: string; heroTitle: string; heroDescription: string; discoverStory: string; scrollHint: string;
  skip: string; city: string; island: string; location: string; discoverEvent: string; stages: JourneyMessage[];
  galleryCaption: string; memory: string; aboutTitle: string; aboutDescription: string; faqTitle: string; faqDescription: string;
  joinTitle: string; joinDescription: string; upload: string; downloadHint: string; footerDescription: string; explore: string; home: string; followTitle: string; followDescription: string; footerTitle: string; footerCreditTeam: string; footerCreditPlace: string; footerRights: string; footerLicense: string;
};
