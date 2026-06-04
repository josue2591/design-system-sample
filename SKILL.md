---
name: the-national-association-of-design-system
description: Generate NASWA-aligned web surfaces — institutional, member-association tone with a navy + white shell, a blue-link page-title language, two-red accent system, low ornament, and a recurring affiliate band. Use whenever the active project is set to "The National Association of Design System" or when an agent needs to produce naswa.org-style portals, program pages, calendars, policy archives, or member-form flows.
user-invocable: true
---

# The National Association of Design System — Skill

## What's inside

This skill bundles the canonical visual rules, token CSS, brand
captures, reusable pattern extracts, focused review previews, and an
applied React UI kit derived from the naswa.org public site captures.

```
DESIGN.md                  ← canonical visual rules (read first)
README.md                  ← package overview + preview manifest
colors_and_type.css        ← single source of token truth
assets/                    ← convenience aliases of brand art
build/                     ← preserved runtime brand files (raw captures)
fonts/                     ← drop Open Sans woff2 here (bound in tokens CSS)
context/                   ← intake evidence + provenance
preview/                   ← focused review cards (see manifest in README)
source_examples/           ← TSX pattern extracts (TopBar, AffiliateBand, …)
ui_kits/app/               ← applied React kit, runnable in browser
```

## Source context

- Public-site captures of naswa.org: login, library, learning, events
  calendar, integrity center, UI ICON program, partner-with-us /
  technology consulting, government relations / letters & testimony,
  contact us, affiliates.
- NASWA Constant Contact newsletter masthead (April 2026,
  Volume 11, Issue 4) — the only display-type evidence in the captures.
- No GitHub repository or local code folder is linked; all evidence is
  screenshot-based. If a NASWA codebase is added later, drop a
  `github-design-context` evidence note into `context/github/` and a
  `local-design-context` note into `context/local-code/` before
  regenerating `DESIGN.md`.

## When to use this skill

- Building a NASWA member-facing portal surface (library, learning,
  integrity, ICON, partner-with-us).
- Generating policy archives, committee schedules, or events calendars
  for a state workforce / civic association tone.
- Producing contact / login / submission forms with the exact
  asterisk + reCAPTCHA + single-outlined-Submit pattern.
- Building anniversary or newsletter takeover surfaces that use the
  "90 Years / We Fought for Jobs" lockup tone.
- Anywhere the active design system in the project is set to **The
  National Association of Design System**.

Do **not** use this skill for:

- Consumer SaaS landing pages that need heavy gradients or
  illustration-led hero rows.
- Dashboards for engineers / operators — see a tech / utility system
  instead.
- Editorial / magazine layouts that need a serif display face.

## How to use

1. Read `DESIGN.md` end-to-end first. The §9 anti-patterns list is
   load-bearing; do not ship without auditing against it.
2. Read `README.md`, especially the **Preview Manifest** section, so
   you know which preview card to point reviewers at for each
   sub-system.
3. Bind tokens by `<link>`-ing `colors_and_type.css` (or pasting it
   into your first `<style>` block). Do not re-derive token values.
4. Browse the relevant `preview/*.html` card before designing a new
   surface. The card already encodes the right density, contrast, and
   restraint.
5. Lift component shapes from `source_examples/*.tsx` or the React
   files in `ui_kits/app/components/*.jsx`. Both are token-bound.
6. Use `build/*.png` references in any brand-asset preview, blog
   header, or hero composition rather than redrawing inline SVGs.
7. If a font binding is needed, drop Open Sans `.woff2` files into
   `fonts/` and uncomment the `@font-face` slots already declared at
   the top of `colors_and_type.css`.
8. For deck-mode output, copy the deck framework from the Open Design
   charter verbatim, then bind the NASWA palette in the framework's
   `:root` SLOT — do not invent a separate deck token file.

## Design system highlights

- **Two reds, two blues.**
  - Action red `--naswa-red` for LOGIN, footer FAB, and danger states.
  - Editorial red `--naswa-red-rule` / `--naswa-subhead-red` for
    affiliate dividers and in-body subheads.
  - Structural navy `--naswa-navy` for header and footer bands.
  - Link blue `--naswa-link-blue` for page titles and primary CTAs.
- **Navy is structural, never a hero wash.** White is the page; navy
  is the chrome at the top and bottom.
- **Open Sans-only typography** (system fallback acceptable). Heads in
  link-blue weight 700; subheads in subhead-red.
- **Restrained radii.** 2–4px on cards and buttons, 6px on program
  pills, 999px reserved for utility-bar pills and the chat FAB.
- **Density rhythm.** Member content uses generous vertical spacing
  (≥ 40px section gap); operational tables (events calendar, letters
  list) tighten to 4–8px row pads.
- **Affiliate band is mandatory** on every public surface: 1px red
  rule label + horizontal logo grid + pagination dots.
- **No gradients, no emoji, no warm pastel canvases.**
- **Plain civic voice.** Sentence case, spell out NASWA on first
  reference, capitalize program proper nouns.

## See also

- `DESIGN.md` — canonical rules.
- `README.md` — package contents, preview manifest, reuse workflow.
- `ui_kits/app/README.md` — role mapping and run instructions for the
  applied React kit.
- `source_examples/README.md` — extract-by-extract notes for the
  high-signal pattern files.
