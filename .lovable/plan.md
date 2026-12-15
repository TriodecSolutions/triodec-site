## Guiding principles (updated)

- **No exaggerated or unverifiable claims anywhere on the site.** Specifically remove "100% senior-led", "40+ businesses helped", and any "X years of experience" framing that implies the company itself is 25 years old. Triodec was founded in 2022; only the founders bring deep prior experience.
- **Cinematic but restrained.** Motion should feel premium and intentional — slow, subtle, layered — never colorful, never busy, never overpowering the copy. One quiet hero motion system, not five competing animations.

---

## A. Hero — "Quiet Cinematic" redesign

### Copy & claims (honest version)
- Eyebrow: `Triodec · engineering studio · est. 2022`
- Headline (smaller, two lines): **"Software and AI that help your business work {smarter}."**
  - Rotating word stays (smarter / faster / simpler / calmer) with the existing stable-width "ghost span" so layout never jumps.
- Lede (tightened, no boasts):
  *"We design, build and run practical software and AI — from first conversation to a working system in production. Senior-led at the architecture and review layer, with a hands-on team beside it."*
- Drop the trust-chip row from the hero (duplicated by the section right below).
- Replace the proof-points strip with a softer, factual strip:
  - `Est. 2022` · *Founded by senior IT veterans*
  - `Senior-led architecture` · *Reviews on every engagement*
  - `Production-grade` · *Cloud, security, observability built in*
  - No big numbers, no percentages, no counts.

### Typography
- Headline drops one tier: from current `display-hero` to a new `display-hero-sm` utility — `clamp(2.4rem, 5vw, 3.75rem)`, tighter leading, same family. ~30% smaller than today.
- Lede capped at ~2 lines on desktop.

### Layout
- Single centered editorial column over a full-bleed cinematic backdrop (no right-side image card). Copy stays calm and dominant; the graphic lives behind.

### The cinematic backdrop — "Slow Atmosphere"
A single restrained, monochromatic motion system. Light-first, never dark, never neon.

```text
┌──────────────────────────────────────────────────────────────┐
│  · faint blueprint grid, fading at the edges                 │
│      ╲     ·         ·            ·       ╱                  │
│   slow drifting "depth field" — 30–40 tiny                   │
│   nodes at very low opacity, parallax with                   │
│   cursor (max 6–8px), barely perceptible                     │
│                                                              │
│        [ HEADLINE                                ]           │
│        [ lede                                    ]           │
│        [ CTA   secondary →                       ]           │
│                                                              │
│   one or two thin connector arcs slowly trace                │
│   across the canvas (8s loop, single packet dot)             │
│                                                              │
│  honest proof strip ────────────────────────────────         │
└──────────────────────────────────────────────────────────────┘
```

Specifics:
- Palette: white / off-white background, single tone of `#0466C8` at 6–14% opacity, hairline strokes only. No gradients with multiple colors. No purple, no neon, no dark panels.
- Layers (back → front), all `pointer-events: none` except the parallax field:
  1. Soft radial wash (already in the project).
  2. Faint blueprint grid, masked to fade at edges.
  3. Depth field of ~30 tiny dots, mouse-parallax (very subtle, spring-eased).
  4. One thin SVG connector arc with a slow dashed offset and a single moving "packet" dot — 8s loop, easeInOut.
  5. A single ultra-slow rotating hairline ellipse (already in `HeroShowcase`, kept as a quiet halo behind the copy).
- Reduced motion: parallax disabled, dashed offset frozen, packet dot hidden — visual still reads as composed, never empty.

Why this satisfies "cinematic but limited":
- Everything moves slowly and on long loops, so the eye reads it as atmosphere, not animation.
- One color, hairline strokes — premium feel without color noise.
- Parallax gives depth and reactivity without any "click me" moment.

---

## B. Capabilities grid — DevOps card fix only

Same surgical change as before, scoped to `EmbeddedVisual` for `kind === "devops"`. Add two compact rows beneath the existing pipeline so the card matches the AI Systems card height:

```text
[ pipeline 1—2—3—4—5     commit build test stage deploy ]
[ last deploy       main · 2m 14s              ● green  ]
[ change failure   0.6%   ·   lead time   1d 4h         ]   ← NEW
[ env  prod ●  stage ●  dev ●         uptime  99.98%    ]   ← NEW
```

No metric inflation — these are illustrative DORA-style indicators, kept generic and clearly diagrammatic (not framed as Triodec's audited stats). Same tokens, borders and typography as the AI panel.

---

## Files touched

- `src/components/sections/Hero.tsx` — rewrite layout (single centered column), remove trust chips, replace proof points with honest factual strip, swap headline class, trim lede.
- `src/components/system-visuals/SlowAtmosphere.tsx` — **new** full-bleed hero backdrop (grid + parallax depth field + single connector arc).
- `src/components/sections/CapabilitiesGrid.tsx` — extend the `devops` branch only.
- `src/styles.css` — add `display-hero-sm` utility.
- `HeroShowcase.tsx` — no longer used by the hero (kept in the repo, not deleted).

## Out of scope

- No changes to other sections (`TrustBar`, `AIShowcase`, `OperationsViz`, footer, etc.).
- No new dependencies.
- No copy changes outside the hero.

## Honest-claims sweep (deferred, not in this change)

If you want, I can do a follow-up pass to scrub the rest of the site for similar overstatements (e.g. `StatsStrip` shows "20 Years / 1500+ Projects / 98% Satisfaction" which has the same problem). Flagging it now so we can plan it as a separate task — not touched in this implementation.
