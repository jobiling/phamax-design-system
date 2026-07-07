---
name: phamax-digital-design
description: Use this skill to generate well-branded interfaces and assets for phamax Digital (a Swiss pharma digital consulting firm), either for production or throwaway prototypes, mocks, slides, and marketing mockups. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill first — it has the full context on phamax Digital's brand voice, content fundamentals, visual foundations, and iconography approach.

Then explore the other files:
- `colors_and_type.css` — all CSS variables for colors, typography, spacing, radii, shadows, and motion
- `assets/` — logos (SVG + PNG), isolated X-mark, and reference screenshots
- `preview/` — design-system preview cards showing swatches, type specimens, and components in use
- `ui_kits/marketing-site/` — React/JSX recreation of the phamax.ch marketing site with Nav, Hero, Services, Team, Contact, and Footer components

If creating visual artifacts (slides, mocks, throwaway prototypes, etc.), copy the needed assets out of this skill and create static HTML files for the user to view. Always link `colors_and_type.css` and reuse the CSS variables rather than redefining colors.

If working on production code, you can copy assets, read the rules here, and become an expert in designing with the phamax Digital brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design. Ask at least a few questions to understand audience, surface (marketing page vs. internal tool vs. deck), and required components. Then act as an expert designer who outputs HTML artifacts *or* production code, depending on the need.

Key brand rules to remember:
- Two reds (`#E12A26` + `#7E1817`) + dark ink (`#171A2B`) + neutrals. Nothing else.
- Headlines in Title Case with one or two accent words tinted red.
- Nav labels are UPPERCASE with wide tracking.
- No emoji. No hype language. No gradients outside the wave motif.
- Voice is senior, pragmatic, partner-level — "we" and "you", never "I".
