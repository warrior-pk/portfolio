"use client";

import gsap from "gsap";
import { Reveal } from "./Reveal";
import { ElementTable } from "./ElementTable";
import { SiteSection } from "./SiteSection";
import type { StageTimelineBuilder } from "./PinnedSection";

/** Skills scrub: the table arrives after the heading, as one unit. */
const buildSkillsExtra: StageTimelineBuilder = (tl, stage) => {
  const q = gsap.utils.selector(stage);
  tl.from(
    q("[data-scrub-table]"),
    { opacity: 0, y: 40, duration: 0.45 },
    0.1,
  );
};

/** 02 About: dev identity in 2–3 sentences + one chase/clutch copy line. Words only. */
export function AboutSection() {
  return (
    <SiteSection id="about" step={{ y: 28, stagger: 0.12 }}>
      <Reveal>
        <h2
          id="about-heading"
          data-scrub-step
          className="font-display text-4xl font-semibold tracking-tight md:text-5xl"
        >
          About
        </h2>
      </Reveal>
      <Reveal delay={0.08}>
        <p
          data-scrub-step
          className="font-display mt-6 text-2xl leading-snug text-(--color-lume)/90 md:text-[1.7rem]"
        >
          Fast, quiet interfaces and the systems behind them.
        </p>
      </Reveal>
      <Reveal delay={0.14}>
        <p
          data-scrub-step
          className="mt-5 max-w-md leading-relaxed text-(--color-faint)"
        >
          I&apos;m Piyush Kumar, a software developer exploring tech across
          TypeScript, JavaScript, Java, C++, and Python. Right now I&apos;m
          learning in public — fast, quiet interfaces up front, solid
          fundamentals behind them.
        </p>
      </Reveal>
      <Reveal delay={0.2}>
        <p
          data-scrub-step
          className="mt-8 border-l-2 border-(--color-brass) pl-4 font-mono text-xs leading-relaxed text-(--color-faint)"
        >
          typescript · python · java · react · node · nextjs · spring boot
        </p>
      </Reveal>
    </SiteSection>
  );
}

/**
 * 03 Skills: tech skills rendered as a chemistry table of PeriodicTiles,
 * under a Breaking Bad logo heading.
 */
export function SkillsSection() {
  return (
    <SiteSection
      id="skills"
      step={{ y: 28, duration: 0.3, stagger: 0 }}
      extraScrub={buildSkillsExtra}
    >
      <Reveal className="-mt-6 mb-6 md:-mt-10 md:mb-8">
        <h2
          id="skills-heading"
          data-scrub-step
          aria-label="Tech Skills"
          className="font-display text-4xl font-semibold tracking-tight md:text-5xl"
        >
          <span aria-hidden className="flex items-center gap-[0.02em]">
            <span className="bb-tile">
              <span className="bb-sym">Te</span>
            </span>
            <span>ch</span>
          </span>
          <span aria-hidden className="ml-[1.15em] -mt-[0.12em] flex items-center gap-[0.02em]">
            <span className="bb-tile">
              <span className="bb-sym">Sk</span>
            </span>
            <span>ills</span>
          </span>
        </h2>
      </Reveal>
      <Reveal>
        <ElementTable />
      </Reveal>
    </SiteSection>
  );
}
