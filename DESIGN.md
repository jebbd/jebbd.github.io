# Design System — David Jebb (`jebbd.github.io`)

Minimalist, daylight-first editorial personal website built in pure static HTML, CSS, and vanilla JS under `docs/`.

## Visual Direction

- **Mode:** Persuade (personal leadership & research profile)
- **Audience:** Industry peers, data science & bioinformatics leadership, academic collaborators, and R package users
- **Register:** Bright, airy, understated European scientific monograph — quiet typography, hairline architectural rules, tabular dates, and a single warm focal portrait. Zero frameworks, zero build step.

## Color Tokens (`docs/styles.css`)

Anchored on vibrant teal (`#008A97`) with an AA-compliant text companion (`#007480`) and subtly teal-tinted neutrals.

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--ground` | `#F4F7F7` | Primary airy mineral-teal canvas | Base |
| `--surface` | `#E9F0F1` | Subtle hover & index surface | Subtle tint |
| `--surface-raised` | `#FFFFFF` | Floating dropdown panel | Crisp lift |
| `--rule` | `#D0DDDF` | 1px section & ledger hairlines | Structural |
| `--rule-strong` | `#B3C7CA` | Secondary button borders | Interactive |
| `--ink` | `#132326` | Primary deep-teal-charcoal text | 15.2:1 on `--ground` (AAA) |
| `--ink-muted` | `#40575B` | Secondary & metadata text | 7.2:1 on `--ground` (AAA) |
| `--accent-brand` | `#008A97` | Vibrant teal for hero lead, focus rings, underlines & favicon | 3.84:1 on `--ground` (AA large/UI) |
| `--accent` | `#007480` | Accessible teal for small links & primary CTA fill | 5.12:1 on `--ground` (AA) |
| `--accent-hover` | `#005B64` | Hover state for accent controls | 7.1:1 on `--ground` (AAA) |
| `--on-accent` | `#FFFFFF` | Text on primary CTA button | 5.52:1 on `--accent` (AA) |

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
