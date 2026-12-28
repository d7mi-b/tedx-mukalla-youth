export type JourneyMessage = { first: string; emphasis: string; last?: string; divider: "wave" | "knot"; dividerBefore?: boolean };
export type LandingContent = {
  story: string; about: string; join: string; openMenu: string; closeMenu: string; playAudio: string; pauseAudio: string; audioError: string; heroTitle: string; heroDescription: string; discoverStory: string; scrollHint: string;
  skip: string; city: string; island: string; location: string; discoverEvent: string; stages: JourneyMessage[];
  galleryCaption: string; galleryHarbor: string; galleryCoast: string; galleryFort: string; galleryCity: string; galleryPrevious: string; galleryNext: string; memory: string; aboutTitle: string; aboutDescription: string; faqTitle: string; faqDescription: string; whyTitle: string; whyDescription: string;
  faces: { headline: string; subline: string; inviteTitle: string; inviteDescription: string; privacy: string; skip: string; cue: string; replay: string; placeholder: string; adjustHint: string; editPhoto: string; confirmPhoto: string; removePhoto: string };
  joinTitle: string; joinDescription: string; upload: string; downloadHint: string; footerDescription: string; explore: string; home: string; followTitle: string; followDescription: string; footerTitle: string; footerCreditTeam: string; footerCreditPlace: string; footerRights: string; footerLicense: string;
};
