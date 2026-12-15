# Design System — David Jebb (`jebbd.github.io`)

Minimalist, daylight-first editorial personal website built in pure static HTML, CSS, and vanilla JS under `docs/`.

## Visual Direction

- **Mode:** Persuade (personal leadership & research profile)
- **Audience:** Industry peers, data science & bioinformatics leadership, academic collaborators, and R package users
- **Register:** Bright, airy, understated European scientific monograph — quiet typography, hairline architectural rules, tabular dates, and a single warm focal portrait. Zero frameworks, zero build step.

## Color Tokens (`docs/styles.css`)

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--ground` | `#F5F6F3` | Primary mineral-linen canvas | Base |
| `--surface` | `#ECEFE9` | Subtle hover & index surface | Subtle tint |
| `--surface-raised` | `#FFFFFF` | Floating dropdown panel | Crisp lift |
| `--rule` | `#D6DDD5` | 1px section & ledger hairlines | Structural |
| `--rule-strong` | `#BDC7BC` | Secondary button borders | Interactive |
| `--ink` | `#16201D` | Primary spruce-charcoal text | 15.6:1 on `--ground` (AAA) |
| `--ink-muted` | `#45544F` | Secondary & metadata text | 7.4:1 on `--ground` (AAA) |
| `--accent` | `#26534C` | Coastal spruce-teal links & primary CTA | 8.3:1 on `--ground` (AAA) |
| `--accent-hover` | `#1A3B36` | Hover state for accent controls | 11.6:1 on `--ground` (AAA) |
| `--on-accent` | `#F5F6F3` | Text on primary CTA button | 8.3:1 on `--accent` (AAA) |

## Typography

- **Display & Headings:** `'Futura', 'Jost', sans-serif` (`500` medium) — geometric, crisp, and light for the wordmark, hero `<h1>`, section `<h2>`, work index titles, and contact email (`Jost` is loaded from Google Fonts as a faithful geometric Futura webfont for non-Apple devices).
- **UI & Body:** `'Albert Sans', sans-serif` (`400`, `500`, `600`) — airy geometric-humanist sans for navigation, body copy (`16px`–`17px`, max measure `54ch`–`58ch`), publication titles, buttons, and tabular dates (`font-variant-numeric: tabular-nums`).

## Structure & Components

- **Sticky Header:** Translucent mineral ground (`rgba(245, 246, 243, 0.92)` with `backdrop-filter: blur(10px)`), hairline border on scroll, scrollspy active states, accessible `Packages` dropdown (`#packages-menu`), and compact mobile drawer (`≤ 680px`).
- **Hero:** Asymmetric 2-column grid (`1.45fr` copy left, `310px` 1:1 rounded portrait right so gaze leads inward toward copy).
- **Background Ledger:** Two-column editorial grid with tabular date periods (`2021–`, `2019–2021`, `Postdoc`, `PhD`) separated by 1px rules.
- **Work & Packages Index:** Full-width interactive hairline rows with subtle surface hover and gliding north-east SVG arrow.
- **Contact & Footer:** Direct `mailto:` link, one-click `Copy address` button with `aria-live="polite"` feedback, and quiet colophon footer.

## Maintaining Without R

- Edit `docs/index.html`, `docs/styles.css`, and `docs/main.js` directly — no build step required.
- To add a new R package, add one `<li>` to `#packages-menu` and one `<li class="work-item">` to `.work-index` in `docs/index.html`.
- `docs/.nojekyll` ensures GitHub Pages serves `docs/` directly without Jekyll processing.
