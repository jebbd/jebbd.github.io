# Design System — Nicole M. Foley (Step 1 Personal CV & Step 2 Lab Expansion)

Minimalist, daylight-first Swiss-editorial academic monograph with domain-native recombination-landscape and phylogenetic motion, built in pure static HTML, CSS, and vanilla JS under `docs/nicole_foley/`.

## Visual Direction

- **Mode:** Academic profile & research overview (Step 1: personal CV page; Step 2: multipage research lab site)
- **Audience:** Academic collaborators, prospective PhD students and postdocs, funding bodies, and comparative genomics peers
- **Register:** Bright, airy European scientific monograph — quiet typography, hairline architectural rules, tabular dates, horizontal recombination-landscape tracks across the Hero masthead, a flush nested phylogenetic Positions cladogram, and zero build dependencies.

## Color Tokens (`docs/nicole_foley/styles.css`)

Anchored on deep botanical teal (`#0F766E`) with an AA-compliant text companion (`#0C615B`) on a mineral off-white canvas (`#F5F7F6`), harmonizing with the sibling daylight design system of `jebbd.github.io`.

| Token | Hex | Role |
|---|---|---|
| `--ground` | `#F5F7F6` | Primary mineral canvas |
| `--surface` | `#E9F1EF` | Subtle hover & index surface |
| `--surface-raised` | `#FFFFFF` | Floating dropdown panel |
| `--rule` | `#C5D8D4` | 1px section, ledger & base cladogram hairlines |
| `--rule-strong` | `#A9C3BE` | Secondary button & portrait borders |
| `--ink` | `#132321` | Primary deep-charcoal text |
| `--ink-muted` | `#405754` | Secondary & metadata text |
| `--accent-brand` | `#0F766E` | Botanical teal for masthead, recombination tracks, cladogram, focus rings & favicon |
| `--accent` | `#0C615B` | Accessible dark teal for links, badges & primary CTA fill |
| `--accent-hover` | `#084A45` | Hover state for accent controls & highlighted branches |

## Structure, Components & Motion

- **Sticky Top Bar:** Translucent mineral ground (`rgba(245, 247, 246, 0.92)` with `backdrop-filter: blur(12px)`), `College Station, Texas` wordmark, smooth sliding scrollspy indicator pill (`[data-nav-indicator]`), accessible `Consortia` dropdown (`#consortia-menu`), and compact mobile drawer (`≤ 680px`).
- **Daylight Masthead & Recombination-to-Phylogeny Canvas:** Full-width `NICOLE M. FOLEY` display title over an animated `2px` `#0F766E` rule, split by a 1px vertical hairline between the hero copy/links and portrait. Behind the masthead, `#recomb-canvas` pairs an upper chromosomal scaffold track (with coordinate ticks and a subtle local recombination-rate contour dropping across a central desert) with eight locus windows whose ribbons descend and taper into terminal leaf tips of a bifurcating orthogonal phylogenetic tree below—evoking the bridge between population recombination analysis and phylogenomic inference. Flanking recombining clades appear in botanical teal (`#0F766E`/`#0C615B`) while the central recombination-desert clade appears in warm mineral ochre (`rgba(148, 118, 66, ...)`). Gently breathes, flexes smoothly on scroll, illuminates the nearest window and traces its ancestral lineage down to the basal root under the pointer, sits behind a soft `#F5F7F6` readability veil, and pauses when offscreen or hidden.
- **Research Pillars:** Three-column editorial grid with quiet left-to-right top-rule sweeps (`#0F766E`) on hover.
- **Positions & Education Nested Cladogram:** Unified precision SVG cladogram (`[data-cladogram-svg]`) dynamically measured against row centers (`ResizeObserver` + `document.fonts.ready`) so top and bottom corners sit flush at every breakpoint. Nests the four Texas A&M roles as a clade (with a nested Faculty subclade for *Assistant Professor* and *Research Assistant Professor*) against the *University College Dublin (BatLab)* Ph.D./M.Sc. root. Scroll progress illuminates the cladogram sequentially; hover tints only `.branch-card` and deepens the role's exact ancestral lineage without breaking the tree.
- **Selected Publications:** Hairline-ruled bibliography with live OpenAlex citation & h-index metrics (`ORCID 0000-0002-8169-9436`, `3,730` / `30` floor), PubMed links, botanical-teal journal badges, and smooth CSS `grid-template-rows` `Compact view` / `Full citations` collapse.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Freezes `#recomb-canvas` on a composed static frame, displays the full cladogram immediately, disables entrance animations and pulse rings, and keeps state changes legible.

## Step 2 Multipage Lab Expansion Plan

The shared header, stylesheet (`styles.css`), and script (`main.js`) are structured so Step 2 can add dedicated pages without refactoring:
- `research.html` — Deep-dive project pages (Recombination-Aware Phylogenomics, Zoonomia / Mammalian Diversification, Bat Longevity & Viral Tolerance, Conservation Genomes)
- `people.html` — Lab members, alumni, and collaborators
- `publications.html` — Complete filterable bibliography (all 37+ PubMed articles + preprints)
- `join.html` — Prospective PhD students, postdocs, and undergraduate opportunities at Texas A&M
