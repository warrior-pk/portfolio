"use client";

import type { ReactNode } from "react";
import gsap from "gsap";
import { SECTIONS, type SiteSectionMeta } from "@/lib/site";
import { useMotionGate } from "@/lib/motion-gate";
import { SectionMotionProvider } from "@/lib/section-motion";
import { cn } from "@/lib/utils";
import {
  PinnedSection,
  type RevealRange,
  type StageTimelineBuilder,
} from "./PinnedSection";

/** Shared entrance timing for `[data-scrub-step]` elements. */
export interface StepTiming {
  y?: number;
  duration?: number;
  stagger?: number;
}

export function buildStepTimeline(
  tl: gsap.core.Timeline,
  stage: HTMLElement,
  { y = 32, duration = 0.35, stagger = 0.1 }: StepTiming = {},
) {
  const q = gsap.utils.selector(stage);
  tl.from(q("[data-scrub-step]"), { opacity: 0, y, duration, stagger }, 0);
}

/** The full-screen shell every numbered SiteSection shares. */
const SHELL =
  "relative flex min-h-[calc(100svh-6rem)] flex-col justify-center overflow-hidden border-b border-(--color-hairline) px-6 md:px-12";

/** The three vertical rhythms the sections actually use. */
const PADDING = {
  standard: "py-16 md:py-24",
  vault: "py-16 md:py-28",
  contact: "border-b-0 pt-16 pb-24 md:pt-28",
  /** Hero owns its own inner padding. */
  bare: "",
} as const;

export type SectionPadding = keyof typeof PADDING;

const NUMERAL =
  "bg-numeral font-display pointer-events-none absolute -top-4 right-4 text-[7rem] leading-none font-semibold select-none md:text-[10rem]";

export interface SiteSectionProps {
  id: SiteSectionMeta["id"];
  children: ReactNode;
  /** Render the ghost section numeral. Hero opts out. */
  numeral?: boolean;
  /** Vertical rhythm: standard, taller Vault, or the borderless Contact finale. */
  padding?: SectionPadding;
  /** Extra classes merged onto the default shell. */
  className?: string;
  /** Replace the default shell entirely (Hero's bespoke composition). */
  shellClassName?: string;
  /** Override the scrub timeline; the default animates `[data-scrub-step]`. */
  buildTimeline?: StageTimelineBuilder;
  /** Extra scrub work composed after the shared step timeline. */
  extraScrub?: StageTimelineBuilder;
  step?: StepTiming;
  revealFrom?: RevealRange;
  onScrub?: (progress: number) => void;
}

/**
 * SiteSection: the single shell for a numbered full-screen section. It owns
 * the registry lookup, ghost numeral, pin, reveal gate, and the default
 * scrub-step timeline, so section modules supply content rather than
 * re-stating the choreography.
 */
export function SiteSection({
  id,
  children,
  numeral = true,
  padding = "standard",
  className,
  shellClassName = SHELL,
  buildTimeline,
  extraScrub,
  step,
  revealFrom,
  onScrub,
}: SiteSectionProps) {
  const { pointerFX } = useMotionGate();
  const meta = SECTIONS.find((section) => section.id === id);

  if (!meta) {
    throw new Error(`Unknown SiteSection: ${id}`);
  }

  const build =
    buildTimeline ??
    ((tl, stage) => {
      buildStepTimeline(tl, stage, step);
      extraScrub?.(tl, stage);
    });

  return (
    <SectionMotionProvider value={{ revealDisabled: pointerFX }}>
      <PinnedSection
        buildTimeline={build}
        revealFrom={revealFrom}
        onScrub={onScrub}
      >
        <section
          id={id}
          aria-labelledby={`${id}-heading`}
          className={cn(shellClassName, PADDING[padding], className)}
        >
          {numeral ? (
            <span aria-hidden data-num={meta.index} className={NUMERAL} />
          ) : null}
          {children}
        </section>
      </PinnedSection>
    </SectionMotionProvider>
  );
}
