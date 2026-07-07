# phamax Digital — Design System

A design system for **phamax Digital**, the digital arm of phamax — a consulting firm focused on analytics, digital, omnichannel, and business consulting projects for pharma and healthcare companies. The team is based in Switzerland with colleagues across Europe.

This system captures the visual language, tone, and reusable UI components that live on phamax.ch / phamax Digital's marketing site, and gives a design agent everything it needs to produce on-brand slides, decks, mocks, and prototypes.

---

## Sources

This system was assembled from the following materials the user provided:

| Source | Location in project |
|---|---|
| phamax Digital master logo (PNG) | `uploads/22 10 07 phamax Digital Logo.png` → `assets/phamax-digital-logo.png` |
| phamax Digital master logo (SVG) | `uploads/22 10 07 phamax Digital Logo.svg` → `assets/phamax-digital-logo.svg` |
| Homepage hero screenshot | `uploads/Screenshot 2026-04-23 at 14.56.28.png` → `assets/reference-hero.png` |
| "Get Help Where You Need It" services section | `uploads/Screenshot 2026-04-23 at 14.56.34.png` → `assets/reference-services.png` |
| Team / founder bio card | `uploads/Screenshot 2026-04-23 at 14.56.40.png` → `assets/reference-team.png` |

No codebase or Figma was attached — the system is reverse-engineered from the logo file and three marketing-site screenshots. See the **Caveats** section at the end.

---

## Index

| File / folder | Contents |
|---|---|
| `README.md` | This file |
| `SKILL.md` | Agent-Skill manifest — how to use this system when invoked |
| `colors_and_type.css` | All color + typography CSS variables + base element styles |
| `assets/` | Logos, X-mark, reference screenshots |
| `preview/` | Design-system preview cards (swatches, type specimens, component examples) |
| `ui_kits/marketing-site/` | React/JSX recreation of the phamax Digital marketing site |

---

## Components

Exposed on `window.PhamaxDigitalDesignSystem_369fbf` via `_ds_bundle.js`, in `ui_kits/marketing-site/`:

- **Nav** — sticky top navigation (logo + uppercase links + red CTA)
- **Hero** — centered hero with accent-word headline, sub-copy, CTA, and the two-red wave motif
- **Services** — six service tiles + "Bridge the Gap" ink callout
- **TeamSection** — brushstroke portraits on dark ink cards
- **ContactSection** — pitch copy + validated message form
- **Footer** — reversed logo, tagline, and link columns on ink

---

## Content Fundamentals

phamax Digital's voice is **senior, pragmatic partner**: clear, structured, and usable. They help pharma teams *implement and move forward*, not evangelize.

### Voice & tone

- **Clarity over cleverness.** Short, confident sentences. No hype, no slogans, no marketing-speak superlatives ("revolutionary", "next-gen", "game-changing").
- **Partner, not vendor.** The consultant-to-client relationship is peer-level. "We" and "you" are used plainly. Example from the site: *"You take care of improving the life of your patients, we take care of making your digital marketing shine."*
- **Structured.** Copy is often organized as labeled buckets — six service tiles with a title + two-sentence description each, rather than a long paragraph.
- **Specific and operational.** Services are named in practitioner language: "Digital Audits & Suggestions", "Agency Management & Selection", "Project Management & Performance Measurement". The verbs are *evaluate, recommend, analyze, support, manage* — not *transform, empower, unleash*.

### Casing

- **Headlines: Title Case**, with one or two accent words picked out in red. E.g. `Healthcare Companies Have Untapped Digital **Potential**. Our Digital Wingmen Turn It Into **Performance**` — "Potential" and "Performance" are the payoff words and they're the ones tinted red.
- **Nav labels: ALL CAPS**, tracked wide. HOME / ACADEMY / ABOUT US / CONTACT / SCHEDULE A CALL.
- **Body: Sentence case**, normal punctuation.
- **Button labels: Sentence case**, short verb phrases — "How we do it", "Contact Us", "Schedule a Call".

### Person

- **First person plural** ("we", "our") for phamax.
- **Second person** ("you", "your") to address the client.
- **Never "I"** on the marketing surface — this is an agency voice.

### Vibe

Confident, under-promising, Swiss-pragmatic. The brand calls its consultants *"Digital Wingmen"* — the one mildly playful metaphor in an otherwise restrained voice. Imagine a senior strategist who has seen many bad dashboards and will calmly fix yours.

### No emoji. Ever.

The brand doesn't use emoji on the marketing site. Don't introduce them.

### Example good copy

> We uncover the hidden potential of your digital efforts and support you across all your e-streams.

> Evaluate content types and architectures. Then suggest actions to optimize digital strategies.

> We Bridge The Gap Between Potential And Performance.

### Example bad copy (avoid)

> 🚀 Unlock game-changing digital transformation with our next-gen omnichannel AI!
> (Hype, emoji, vague superlatives — wrong on every axis.)

---

## Visual Foundations

### Color palette

Two reds + a dark navy + clean neutrals. That's the whole system.

- **phamax Red `#E12A26`** — the primary brand red. Seen in the logo "X", the "How we do it" button, the accent word in headlines, the red "Contact Us" button on dark panels. Used for emphasis and primary CTAs. *Never used as a large flat background behind body text.*
- **phamax Red Deep `#7E1817`** — the oxblood/brick shadow under the X in the logo, and the darker half of the wave graphic on the homepage. Used as a second tone of red, layering with the primary to create depth.
- **phamax Ink `#171A2B`** — a cool near-black navy used as the "dark card" background (founder bio, "Bridge the Gap" panel). Reads as serious and premium, not black.
- **Neutrals** — cool-gray stops from near-white `#F7F7F8` through mid-gray to near-black. Page backgrounds alternate white and a very light gray `#F4F4F6` (see the services-section background).
- **No other hues.** No greens, blues, purples, yellows in the brand. Semantic success/warning/info colors exist for UI affordances but are used sparingly.

See `colors_and_type.css` for all tokens.

### Typography

The logo wordmark is a geometric humanist sans with a double-storey `a`, a low x-height, and a distinctive slashed `X`. The closest free Google Font match is **Karla** — we use it for display/headlines. Body copy is set in **DM Sans**, a DIN-adjacent humanist sans that matches the paragraph copy on phamax.ch.

> **⚠ FONT SUBSTITUTION — please confirm.** We don't have the original font files. If phamax has licensed a specific typeface (e.g. Gotham, Avenir, Proxima Nova, or an Adobe/Monotype license), **please upload the `.woff2` / `.ttf` files** so we can swap them into `fonts/` and update `colors_and_type.css`.

Scale: 12 → 64 px with ratios around 1.25. Display headings run heavy (700–800), body stays regular (400) with semibold (600) for UI strong emphasis. Headings are tracked slightly tight (`-0.015em`); nav labels are tracked wide (`0.12em`) and uppercased.

### Backgrounds

- **Primarily white.** The marketing site is a white canvas with occasional full-width section breaks.
- **Light gray (`#F4F4F6`) panels** for alternating sections.
- **Dark navy (`#171A2B`) cards** for high-emphasis blocks — founder bios, "Bridge the Gap" callouts.
- **The wave graphic.** The signature homepage motif is a pair of overlapping wave/blade shapes in the two reds (`#E12A26` over `#7E1817`) forming an X-like crossover across the viewport. This is the only illustrative background element in the system.
- No gradients, no noise textures, no photographic hero imagery on the marketing site. Portraits (team) are cut out on the dark navy with a **red brushstroke** behind them.

### Imagery

- **Team portraits: cut out, placed over a red hand-drawn brushstroke, on a dark-navy card.** This is the single recurring photographic treatment. The brush is rough-edged, not a clean rectangle.
- **No stock photography** on the marketing site. Illustrations are strictly the wave graphic + the X mark.
- **Warm, saturated reds** are the only color note. Photography stays natural (skin tones, unsaturated backgrounds).

### Animation

The marketing site itself has minimal motion. For prototypes/mocks:

- **Easing:** `cubic-bezier(0.2, 0, 0, 1)` for standard transitions; `cubic-bezier(0.2, 0.6, 0, 1)` for emphasis (buttons, slide-in panels).
- **Duration:** 120 ms for micro-interactions (hover), 200 ms for standard (state change), 360 ms for emphasis (panel enter).
- **Fades and short Y-translates preferred** over bounces, springs, or rotational motion. The brand is restrained.
- **No parallax, no scroll-jacking.**

### Hover and press states

- **Primary red button hover:** background darkens to `#C41F1C` (`--accent-hover`); subtle lift `translateY(-1px)` + `--shadow-red` (a soft red-tinted shadow).
- **Ghost / link hover:** color transitions from `--fg-1` to `--phamax-red` in 120 ms.
- **Nav link hover:** underline from left, 2 px thick, `--phamax-red`.
- **Press state:** scale `0.98`, shadow reduces. No color change beyond the hover tone.
- **Focus ring:** 2 px outside stroke in `--phamax-red` with 2 px white offset (`outline: 2px solid var(--phamax-red); outline-offset: 2px`).

### Borders

- **Hairline `1px solid var(--border-subtle)`** (cool gray) on cards and table rows.
- **No thick decorative borders.** No colored left-rail accents (avoid that AI-slop trope).
- **On dark cards** (ink), borders step up to `--border-ink` (`#2B2F47`).

### Shadows

A light, cool shadow system. Nothing dramatic.

- `--shadow-xs` — subtle separation (default chips, input borders)
- `--shadow-sm` — resting cards on white
- `--shadow-md` — hover-raised cards
- `--shadow-lg` — modals and floating panels
- `--shadow-red` — red-tinted shadow for primary CTA hover only

### Layout rules

- **12-column grid**, max content width **~1200 px** with ~40 px gutters on desktop.
- **Nav: fixed top**, 80 px tall, white background, logo left + links right.
- **Generous vertical rhythm** — sections breathe with 96–128 px of vertical padding. Pharma clients read carefully; copy gets room.
- **Center-aligned hero copy** in large headlines; left-aligned body in service tiles.

### Transparency and blur

- Used very sparingly. No glassmorphism.
- The only transparent moment in the system is the overlapping red wave graphic — two semi-opaque shapes layering to suggest depth.

### Corner radii

- **Buttons and inputs: `--radius-md` (6 px).** The "How we do it" and "Contact Us" buttons on the live site are near-rectangular with a very gentle round.
- **Cards: `--radius-lg` (10 px)** or squared (0) for the dark ink blocks — mostly squared in the live site.
- **Pills / badges: `--radius-pill`** for tags.

### Cards

- **White card:** 1 px subtle border, `--radius-lg`, `--shadow-sm`, white background, inner padding `--space-6` (32 px).
- **Dark ink card:** no border, often squared (0 radius), no shadow, padding `--space-7` (48 px), white text.
- Cards do **not** use colored left borders, gradient headers, or decorative corner ribbons.

---

## Iconography

The marketing site uses **thin-stroke line icons** in a monochrome treatment — they render as dark gray/near-black on white panels, matching the body-text weight. The six service icons seen on the homepage are simple 24×24 line-art glyphs (an org-chart node graph, a shopping cart, a bar-chart with a magnifying glass, a clipboard-check, a target/bullseye, a vertical-bars presentation icon).

- **No emoji. No unicode glyphs as decoration.**
- **No icon font was shipped with the assets provided.** Until phamax supplies their exact icon SVGs, this system uses **[Lucide](https://lucide.dev)** as the closest available match: same 24×24 grid, same consistent 2 px stroke, same geometric feel. Load from CDN:
  ```html
  <script src="https://unpkg.com/lucide@latest"></script>
  <script>lucide.createIcons();</script>
  ```
  Lucide names corresponding to the six site icons:
  - `git-fork` or `network` → Digital Audits & Suggestions
  - `shopping-cart` → Online Sales Strategy
  - `bar-chart-3` → Analytics & Support
  - `clipboard-check` → Agency Management & Selection
  - `target` → Omnichannel Strategy
  - `presentation` or `columns-3` → Project Management & Performance Measurement
- **⚠ ICON SUBSTITUTION — please confirm.** If phamax has their own icon set, upload the SVGs into `assets/icons/` and we'll switch to them.

### The "X" mark as a brand device

The logo's X — red over oxblood, with a trailing dispersion of red pixels — is the strongest visual signature phamax Digital owns. Use it:

- As a hero graphic at very large scale
- As a loading indicator (stagger-fade the pixels)
- As a section divider (the X alone, small, centered)

An isolated mark is available at `assets/phamax-x-mark.svg` for this purpose.

---

## Caveats & Asks

**Caveats** (things I had to guess at):

1. **Fonts are substituted** (Karla for display, DM Sans for body). I could not identify or access the licensed typeface. Please upload the real font files and I'll swap them in.
2. **Icons are substituted** with Lucide. If phamax ships proprietary icon SVGs, please attach `assets/icons/*.svg`.
3. **No codebase or Figma** was attached. All visuals are reverse-engineered from 3 marketing-site screenshots + the logo SVG. Deep interaction states, form-validation patterns, mobile nav, and the Academy / course-taking UI are all unknown.
4. **Team-photo brushstroke treatment** — I saw it in the bio card but don't have the source brush asset. Ask phamax for the PNG brush layer for accurate reuse.

**Clear ask:** to make this design system truly production-ready, please share:

- The **real web fonts** (as `.woff2` or a Typekit/Fonts.com kit ID)
- The **icon SVG set** phamax uses on their site
- The **phamax.ch codebase** or a **Figma file** if one exists
- A few more **existing slide decks** so we can define a deck template

The more source material, the less I have to substitute.
