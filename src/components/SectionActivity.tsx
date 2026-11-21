"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { SECTIONS, type SiteSectionMeta } from "@/lib/site";

const SectionActivityContext = createContext<SiteSectionMeta>(SECTIONS[0]);

/**
 * One route-level observer for the active SiteSection: the section crossing
 * viewport center. Pinned stages keep their own box fixed mid-pin, but the
 * center band remains truthful for pinned and unpinned sections alike.
 */
export function SectionActivityProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<SiteSectionMeta>(SECTIONS[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const found = SECTIONS.find((section) => section.id === entry.target.id);
          if (found) setActive(found);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    for (const section of SECTIONS) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <SectionActivityContext.Provider value={active}>
      {children}
    </SectionActivityContext.Provider>
  );
}

export function useActiveSection(): SiteSectionMeta {
  return useContext(SectionActivityContext);
}
