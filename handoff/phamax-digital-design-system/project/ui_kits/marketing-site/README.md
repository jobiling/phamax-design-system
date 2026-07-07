# phamax Digital — Marketing Site UI Kit

A React/JSX recreation of the phamax Digital marketing site (phamax.ch). This kit is visual — it prioritizes pixel-accurate replica of the brand surface over real backend wiring.

Each component is exposed on `window.PhamaxDigitalDesignSystem_369fbf` (via `_ds_bundle.js`) and lives in its own folder with a `.jsx` source, a `.d.ts` declaration, and an `@dsCard` preview:

- `Nav/` — sticky top navigation (logo + uppercase links + red CTA)
- `Hero/` — centered hero with accent-word headline, sub-copy, button, and wave graphic
- `Services/` — six service tiles + "Bridge the Gap" ink callout
- `TeamSection/` — brushstroke portraits on dark ink cards
- `ContactSection/` — pitch copy + validated message form
- `Footer/` — footer with reversed logo and link columns

## Viewing

Open `index.html` to see all components composed as a single marketing page. Open any component's preview HTML (e.g. `Nav/nav.html`) to see it in isolation.

## Caveats

- No codebase or Figma was supplied. Visuals are reverse-engineered from three marketing-site screenshots + the logo SVG.
- Fonts (Karla / DM Sans) and icons (Lucide) are **substitutions** — see the root `README.md`.
- Mobile navigation, Academy / course-taking UI, and contact-form success states are **not** recreated (no source material).
