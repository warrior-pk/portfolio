"use client";

import { createContext, useContext } from "react";

export interface SectionMotion {
  /**
   * True inside a pinned SiteSection on a fine-pointer desktop: the scrub
   * owns entrances, so `Reveal` must render its final state immediately.
   */
  revealDisabled: boolean;
}

const SectionMotionContext = createContext<SectionMotion>({
  revealDisabled: false,
});

export const SectionMotionProvider = SectionMotionContext.Provider;

export function useSectionMotion(): SectionMotion {
  return useContext(SectionMotionContext);
}
