# Design System — David Jebb (`jebbd.github.io`)

Minimalist, daylight-first Swiss-editorial scientific monograph with domain-native genomic synteny and phylogenetic motion, built in pure static HTML, CSS, and vanilla JS under `docs/`.

## Visual Direction

- **Mode:** Persuade (personal leadership & research profile)
- **Audience:** Industry peers, data science & bioinformatics leadership, academic collaborators, and R package users
- **Register:** Bright, airy European scientific monograph — crisp geometric typography, architectural hairlines, vibrant `#008A97` teal accents, horizontal genomic synteny tracks across the Hero masthead, and a flush phylogenetic Experience cladogram. Zero frameworks, zero build step.

## Color Tokens (`docs/styles.css`)

Anchored on vibrant teal (`#008A97`) with an AA-compliant text companion (`#007480`) and subtly teal-tinted mineral neutrals throughout.

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--ground` | `#F4F7F7` | Primary airy mineral-teal canvas | Base |
| `--surface` | `#E9F0F1` | Subtle hover & index surface | Subtle tint |
| `--surface-raised` | `#FFFFFF` | Floating dropdown panel | Crisp lift |
| `--rule` | `#D0DDDF` | 1px section, ledger & base cladogram hairlines | Structural |
| `--rule-strong` | `#B3C7CA` | Secondary button & portrait borders | Interactive |
| `--ink` | `#132326` | Primary deep-teal-charcoal text | 15.2:1 on `--ground` (AAA) |
| `--ink-muted` | `#40575B` | Secondary & metadata text | 7.2:1 on `--ground` (AAA) |
| `--accent-brand` | `#008A97` | Vibrant teal for display title, masthead rule, synteny tracks, cladogram, focus rings & favicon | 3.84:1 on `--ground` (AA large/UI) |
| `--accent` | `#007480` | Accessible teal for links, badges & primary CTA fill | 5.12:1 on `--ground` (AA) |
| `--accent-hover` | `#005B64` | Hover state for accent controls & highlighted branches | 7.1:1 on `--ground` (AAA) |
| `--on-accent` | `#FFFFFF` | Text on primary CTA & active toggle buttons | 5.52:1 on `--accent` (AA) |

## Typography

- **Display & Headings:** `'Futura', 'Jost', 'Century Gothic', sans-serif` (`500` medium) — geometric, crisp, and light for the hero `<h1>`, section `<h2>`, work index titles, and contact email (`Jost` is loaded from Google Fonts for non-Apple devices).
- **UI & Body:** `'Albert Sans', sans-serif` (`400`, `500`, `600`) — airy geometric-humanist sans for navigation, body copy (`16px`–`17px`, max measure `56ch`), publication titles, buttons, and tabular dates (`font-variant-numeric: tabular-nums`).

## Structure, Components & Motion

- **Sticky Top Bar:** Translucent mineral ground (`rgba(244, 247, 247, 0.92)` with `backdrop-filter: blur(12px)`), `Dublin, Ireland` wordmark, smooth sliding scrollspy indicator pill (`[data-nav-indicator]`), accessible `Packages` dropdown (`#packages-menu`), and compact mobile drawer (`≤ 680px`).
- **Daylight Masthead & Genomic Synteny Canvas:** Full-width `DAVID JEBB` display title over an animated `2px` `#008A97` rule, split by a 1px vertical hairline between the decision-making thesis + bio + profile links on the left and the `djebb_2026.jpg` portrait on the right. Behind the masthead, `#synteny-canvas` renders parallel chromosomal scaffold tracks, coordinate ticks, and translucent cubic Bézier synteny ribbons in `#008A97` / `#007480` (including one subtle chromosomal inversion in warm mineral sand) that breathe gently, counter-shear smoothly on scroll, and illuminate the nearest aligned pair under the pointer — framed by a soft `#F4F7F7` readability veil behind the hero copy. Pauses automatically when scrolled offscreen or hidden.
- **Experience Phylogenetic Cladogram:** Unified precision SVG cladogram (`[data-cladogram-svg]`) dynamically measured against row centers (`ResizeObserver` + `document.fonts.ready`) so top and bottom trunk corners are flush at every breakpoint. Nests the two Optum roles (`Director Data Science` and `Principal Data Scientist`) as a shared clade off an internal bifurcation node, with `Genuity Science` and `Dr. Michael Hiller's Lab (Dresden)` branching off the main trunk. Scroll progress illuminates the cladogram paths sequentially, while row hover tints only the right-hand `.branch-card` and deepens its connected SVG branch without breaking the tree.
- **Selected Publications:** Hairline-ruled bibliography with live OpenAlex citation & h-index metrics (`ORCID 0000-0001-6362-7378`, `1,779` / `13` floor), teal journal/year pill badges, and a smooth CSS `grid-template-rows` `Compact view` / `Full citations` toggle.
- **Bottom Side-by-Side Panes (`Packages & Code` | `Contact`):** Two equal columns separated by a 1px vertical hairline — `eightdegrees` and `GitHub` on the left, `jebbdaithi@gmail.com` + one-click `Copy address` button and profile links on the right.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Freezes `#synteny-canvas` on a composed static synteny plate, displays the full Experience cladogram immediately, disables entrance animations and pulse rings, and keeps state changes legible.

## Maintaining Without R

- Edit `docs/index.html`, `docs/styles.css`, and `docs/main.js` directly — no build step required.
- To add a new R package, add one `<li>` to `#packages-menu` and one `<li class="work-item">` to `.work-index` in `docs/index.html`.
- `docs/.nojekyll` ensures GitHub Pages serves `docs/` directly without Jekyll processing.
