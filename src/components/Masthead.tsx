"use client";

import { SECTIONS } from "@/lib/site";
import { useMotionGate } from "@/lib/motion-gate";
import { goToSection } from "@/lib/scroll";

/**
 * 00 Masthead: sticky route chrome, independent of every SiteSection so
 * pinned scenes can never trap it. The section registry drives the links,
 * so labels and indices cannot drift from SECTIONS. Clicks route through
 * the scroll bus (layout-stable targets under pinning) with plain-anchor
 * hrefs as the no-JS fallback.
 */
export function Masthead() {
  const { motionOK } = useMotionGate();
  return (
    <header className="sticky top-0 z-50 border-b border-(--color-hairline) bg-(--color-void)/85 backdrop-blur-md">
      <div className="flex flex-wrap items-baseline justify-between gap-2 px-6 py-4 md:px-12">
        <p className="font-display text-lg font-semibold tracking-tight md:text-2xl">
          Piyush Kumar
          <span aria-hidden className="ml-2 inline-block h-2 w-2 rounded-full bg-(--color-brass)" />
        </p>
        <nav
          aria-label="sections"
          className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-(--color-faint)"
        >
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                goToSection(section.id, motionOK);
              }}
              className="inline-block py-1 -my-1 transition-colors duration-200 hover:text-(--color-brass)"
            >
              <span aria-hidden className="mr-1 text-(--color-faint)/75">
                {section.index}
              </span>
              {section.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
