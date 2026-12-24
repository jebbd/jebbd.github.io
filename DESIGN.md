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

- **Sticky Top Bar:** Translucent mineral ground (`rgba(244, 247, 247, 0.92)` with `backdrop-filter: blur(10px)`), `Dublin, Ireland` wordmark, scrollspy active states, accessible `Packages` dropdown (`#packages-menu`), and compact mobile drawer (`≤ 680px`).
- **Swiss Futura Masthead:** Full-width `DAVID JEBB` display title over a `2px` `#008A97` rule, split by a 1px vertical hairline between the highlighted decision-making thesis + bio + action links on the left, and the `djebb_2026.jpg` portrait + live OpenAlex citation/h-index metric strip (`1,779` / `13` floor) on the right.
- **Experience Branch Timeline:** Phylogenetic-inspired stepped SVG branch timeline connecting career roles (`Director Data Science`, `Principal Data Scientist`, `Laboratory Bioinformatician`, `Postdoctoral Researcher`).
- **Selected Publications:** Hairline-ruled bibliography with teal journal/year pill badges and a `Compact view` / `Full citations` toggle.
- **Bottom Side-by-Side Panes:** Two equal columns separated by a 1px vertical hairline — `Packages & Code` (`eightdegrees`, `GitHub`) on the left, and `Contact` (`jebbdaithi@gmail.com` + one-click `Copy address` button) on the right.

## Maintaining Without R

- Edit `docs/index.html`, `docs/styles.css`, and `docs/main.js` directly — no build step required.
- To add a new R package, add one `<li>` to `#packages-menu` and one `<li class="work-item">` to `.work-index` in `docs/index.html`.
- `docs/.nojekyll` ensures GitHub Pages serves `docs/` directly without Jekyll processing.
