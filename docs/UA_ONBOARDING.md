# Onboarding

Generated from the Understand-Anything knowledge graph at commit `bac8daf`
(60 files, 115 nodes, 257 edges, 9 layers, 9 tour steps). Regenerate with
`/understand`; read a single file in depth with `/understand-explain`.

## What this project is

A single-route personal portfolio for Piyush Kumar. There is exactly one
Next.js route (`/`), and its story is told by scrolling: five numbered
full-screen sections — hero, about, skills, projects, contact.

That "single route" choice is the defining constraint. There is no page
transition, no router state, no server data. Navigation is anchors, smooth
scroll, and a pinned-scrub engine. Most of the complexity lives in *how a
section enters*, not in *what data it fetches*.

Stack: Next.js 16.3 (App Router, static export), React 19, TypeScript,
Tailwind v4, GSAP ScrollTrigger, `motion`, Lenis, three.js (hero blob),
Vitest.

## Architecture layers

| Layer | Owns | Key files |
| --- | --- | --- |
| **App Shell & Navigation Chrome** | the route, layout, metadata routes, boot providers, persistent chrome | `app/layout.tsx`, `app/page.tsx`, `app/manifest.ts`, `app/robots.ts`, `app/sitemap.ts`, `LenisProvider`, `CursorSpotlight`, `PreloaderDismiss`, `Masthead`, `SectionDots`, `StatusBar`, `SectionActivity` |
| **SiteSection Composition** | the five acts and the frame that makes them one page | `SiteSection`, `HeroSection`, `IdentitySections`, `ClosingSections`, `PinnedSection`, `Reveal`, `HeroBlob` |
| **Periodic Skills View** | the chemistry-table skills grid | `ElementTable`, `SkillMark`, `MagicBento` |
| **Motion & Scroll Engine** | pure scroll math and shared motion policy | `lib/scrub.ts`, `lib/scroll.ts`, `lib/section-motion.ts`, `lib/motion-gate.ts`, `lib/motion-tokens.ts`, `lib/use-once-visible.ts`, `lib/gravity.ts`, `lib/glow.ts` |
| **Content Model** | the typed source of every word and tile | `lib/site.ts`, `lib/utils.ts` |
| **Design System & Branding** | tokens, the finish, the brand mark | `app/globals.css`, `app/ledger.css`, `TriquetraMark`, `ui/button.tsx`, `public/dark_logo-veil.webp` |
| **Test Suite** | the contracts worth locking down | `elements.test.ts`, `scrub.test.ts`, `scroll.test.ts`, `glow.test.ts` |
| **Documentation & Decisions** | vocabulary and the four ADRs | `CONTEXT.md`, `AGENTS.md`, `docs/adr/*`, `docs/agents/*` |
| **Configuration & Tooling** | build and agent setup | `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs` |

## Vocabulary

These are the project's own terms. `CONTEXT.md` is the source of truth; use
them and avoid the listed synonyms.

- **SiteSection** — one of the five numbered full-screen sections. Not page,
  tab, or screen.
- **PeriodicTile** — a skill rendered as a periodic-table cell with a
  monochrome logo or short text mark. The tile face never spells out the
  name; the accessible label does.
- **Vault** — the projects section in its pre-showcase state: teaser copy plus
  three **Sealed slots**.
- **ContactLink** — one of four contact channels with a provisional flag.
- **StatusBar / SectionDots** — persistent TUI chrome; they read the active
  section, they do not own it.

Three technical seams worth naming:

- **PinnedSection** — the single pin/scrub seam. Two ScrollTriggers: one pins
  the stage below the masthead, one drives the reveal timeline on approach.
- **Reveal** — the only scroll-entrance primitive (300 ms fade-up). Inside a
  pinned SiteSection the section context disables it, because the scrub owns
  entrances.
- **Motion gate** — one place that decides reduced-motion, coarse-pointer, and
  pointer-FX.

## Reading path

1. `src/app/page.tsx` and `CONTEXT.md` — the route is one page; the glossary
   is the front door. Below-fold sections load through `next/dynamic`.
2. `src/app/layout.tsx` — fonts, both stylesheets, SEO and JSON-LD, and the
   boot providers. This file shows what is truly global.
3. `SectionActivity` then `SectionDots`, `StatusBar`, `Masthead` — one
   observer decides the active section; chrome subscribes. Masthead derives
   its links from the section registry.
4. `src/lib/site.ts` — every section, tile, slot, and link is typed data. This
   is the file you edit to change content.
5. `src/components/SiteSection.tsx` — the shared frame: registry lookup,
   numeral, padding rhythm, pin, reveal gate, default timeline. Sections
   supply only their insides.
6. `ElementTable` then `SkillMark` then `MagicBento` — 18-column S/P/D/F grid
   plus a detached f-block, 70 tiles, icons from devicons, simple-icons, or
   lucide.
7. `src/lib/scrub.ts`, `PinnedSection`, `Reveal`, `motion-gate` — the scroll
   storytelling machinery.
8. `globals.css` and `ledger.css` — the styling split: system and tokens
   versus the Ledger finish, which loads second and restates the palette.
9. Tests and ADRs — `elements.test.ts` pins grid bounds and tile
   accessibility; the ADRs explain why pinning, separate sections, the
   stacked grid, and the single Ledger route were chosen.

## Complexity hotspots

| File | Lines | Why to approach carefully |
| --- | ---: | --- |
| `MagicBento.tsx` | 857 | nine-prop tile component; the table uses two effects and disables the rest; the default export and demo data are unused |
| `globals.css` | 647 | Tailwind import, tokens, base type, preloader, cursor, table, plus a dormant shadcn token layer |
| `ledger.css` | 470 | restates the palette and styles sections by DOM depth (`#projects > ul li > div > div`) |
| `layout.tsx` | 420 | mostly SEO keywords and a long `knowsAbout` JSON-LD list |
| `HeroBlob.tsx` | 294 | three.js, lazy-loaded after paint |
| `ElementTable.tsx` | 228 | grid geometry assembled inside the renderer |
| `site.ts` | 210 | the content model; changes ripple everywhere by design |

## How work happens here

- **Bun only.** `bun run dev`, `bun run test`, `bun run typecheck`,
  `bun run build`. Never npm, pnpm, or yarn.
- **Issues** live in GitHub Issues (`warrior-pk/portfolio`) via `gh`.
- **Commits:** never commit or push without explicit approval; present the
  diff first.
- **Versioning:** fix or chore → patch, feature → minor, major only on
  request. `package.json` and `VERSION` in `src/lib/site.ts` move together.
- **Docs:** root `CONTEXT.md` plus `docs/adr/`. A decision that is hard to
  reverse becomes an ADR.

## First hour

1. Run `bun run dev` and scroll the page once, end to end.
2. Read `CONTEXT.md`; the vocabulary pays for itself immediately.
3. Read `src/app/page.tsx`, then `src/components/SiteSection.tsx`.
4. Read `src/lib/site.ts` and change one label locally; watch it move.
5. Read ADR-0001 and ADR-0004 — pinning and the Ledger finish.
6. Run `bun run test` and open `elements.test.ts` to see what counts as a
   contract.
