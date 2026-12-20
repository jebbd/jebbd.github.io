# Design System — Nicole M. Foley (Step 1 Personal CV & Step 2 Lab Expansion)

Minimalist, daylight-first Swiss-editorial personal academic website built in pure static HTML, CSS, and vanilla JS under `docs/nicole_foley/`.

## Visual Direction

- **Mode:** Academic profile & research overview (Step 1: personal CV page; Step 2: multipage research lab site)
- **Audience:** Academic collaborators, prospective PhD students and postdocs, funding bodies, and comparative genomics peers
- **Register:** Bright, airy European scientific monograph — quiet typography, hairline architectural rules, tabular dates, phylogenetic stepped timeline, and zero build dependencies.

## Color Tokens (`docs/styles.css`)

Anchored on deep botanical teal (`#0F766E`) with an AA-compliant text companion (`#0C615B`) on a mineral off-white canvas (`#F5F7F6`), harmonizing with the sibling design system of `jebbd.github.io`.

| Token | Hex | Role |
|---|---|---|
| `--ground` | `#F5F7F6` | Primary mineral canvas |
| `--surface` | `#E9F1EF` | Subtle hover & index surface |
| `--surface-raised` | `#FFFFFF` | Floating dropdown panel |
| `--rule` | `#C5D8D4` | 1px section & ledger hairlines |
| `--rule-strong` | `#A9C3BE` | Secondary button borders |
| `--ink` | `#132321` | Primary deep-charcoal text |
| `--ink-muted` | `#405754` | Secondary & metadata text |
| `--accent-brand` | `#0F766E` | Botanical teal for masthead, focus rings & favicon |
| `--accent` | `#0C615B` | Accessible dark teal for links & primary CTA fill |
| `--accent-hover` | `#084A45` | Hover state for accent controls |

## Step 2 Multipage Lab Expansion Plan

The shared header, stylesheet (`styles.css`), and script (`main.js`) are structured so Step 2 can add dedicated pages without refactoring:
- `research.html` — Deep-dive project pages (Recombination-Aware Phylogenomics, Zoonomia / Mammalian Diversification, Bat Longevity & Viral Tolerance, Conservation Genomes)
- `people.html` — Lab members, alumni, and collaborators
- `publications.html` — Complete filterable bibliography (all 37+ PubMed articles + preprints)
- `join.html` — Prospective PhD students, postdocs, and undergraduate opportunities at Texas A&M
