# The National Association of Design System

A reusable Open Design design-system package built from the NASWA
(National Association of State Workforce Agencies) public website
captures. It bundles the canonical visual rules, token CSS, brand
assets, focused preview cards, source-pattern extracts, and an
applied React UI kit so future projects can scaffold a NASWA-aligned
surface in one step.

> **Source surface:** [naswa.org](https://www.naswa.org) page captures
> (login, library, learning, events calendar, integrity center, UI ICON,
> partner-with-us / technology consulting, government relations, contact us,
> affiliates) and the NASWA Constant Contact newsletter masthead
> (April 2026, Volume 11, Issue 4).

## Product Overview

The NASWA web platform is the public-facing member tool and program
service that supports state workforce agency staff, federal partners,
and member affiliates. It provides program directories, a managed
research library, a learning platform, an events calendar, a policy
archive, and short member-facing forms — all on one shared brand
shell. This design system codifies the visual and interaction
contract of that platform.

The National Association of State Workforce Agencies (NASWA) is the
national member organization representing all 50 state workforce
agencies, the District of Columbia, and U.S. territories. Its member
agencies deliver training, employment, career, business, and wage-and-
hour services, and they administer unemployment insurance (UI),
veteran reemployment, and labor-market information programs.

The primary UI surfaces evidenced by the captures are:

- **NASWA Library** — a managed collection (in partnership with USDOL)
  of 4,000+ resources across Unemployment Insurance, Workforce
  Technology, and Behavioral Insights collections.
- **NASWA Learning** — courses, learning paths, and certifications for
  workforce development professionals; multiple delivery formats.
- **UI Integrity Center** — fraud-prevention program with State
  Engagement Team, Integrity Data Hub, and Behavioral Insights tiles.
- **UI Interstate Connection Network (UI ICON)** — interstate
  reporting / overpayment recovery system with a US-map hero.
- **Events Calendar** — month/week/day/list view of member events
  (SIDES seminars, committee meetings, technology webinars).
- **Government Relations · Letters & Testimony** — long-form,
  year-grouped policy archive.
- **Partner With Us · Technology Consulting** — services index for
  state agency digital transformation.
- **Contact Us / Login** — short forms with reCAPTCHA, asterisk
  required fields, and a single outlined Submit button.
- **NASWA Affiliates** — recurring red-rule logo grid at the bottom of
  every public page.
- **Newsletter masthead** — anniversary "90 Years / We Fought for Jobs"
  lockup with a red-white-blue triple rule.

The core capabilities the design system has to support are:

1. Institutional member-facing surfaces with low ornament and high
   trust.
2. Long-form policy archives and form-heavy contact / submission flows.
3. Dense operational tools (calendar, letters list, committee meeting
   schedules).
4. Branded editorial moments (newsletter masthead, anniversary lockup).

## Package contents

```
.
├── DESIGN.md                       ← canonical visual rules
├── README.md                       ← this file
├── SKILL.md                        ← agent-usable skill entry
├── colors_and_type.css             ← single source of token truth
├── assets/                         ← convenience aliases of brand art
│   ├── logo-naswa.png
│   └── hero-ui-icon.png
├── build/                          ← preserved runtime brand files
│   ├── brand-header-mark.png
│   ├── brand-library.png
│   ├── brand-events-calendar.png
│   ├── brand-program-hero.png
│   ├── brand-newsletter-masthead.png
│   └── brand-affiliates-grid.png
├── fonts/                          ← drop Open Sans woff2 files here
├── context/                        ← intake evidence + provenance
│   ├── source-context.md
│   ├── figma/
│   └── local-code/
├── preview/                        ← focused review cards (see manifest)
├── source_examples/                ← reusable pattern extracts (.tsx)
│   ├── NaswaTopBar.tsx
│   ├── AffiliateBand.tsx
│   ├── EventChip.tsx
│   ├── ProgramTile.tsx
│   ├── TileTriplet.tsx
│   └── README.md
└── ui_kits/
    └── app/                        ← applied React kit (entry runs in browser)
        ├── index.html
        ├── README.md
        └── components/
            ├── App.jsx
            ├── TopBar.jsx
            ├── Sidebar.jsx
            ├── ProgramRail.jsx
            ├── LibraryPanel.jsx
            ├── SearchBar.jsx
            ├── ResourceCard.jsx
            └── Footer.jsx
```

### Source repository / folder references

There is no linked GitHub repository or local code folder for NASWA's
public site. All evidence is screenshot-based:

- `context/source-context.md` — setup brief + uploaded asset list.
- `build/*.png` — preserved page captures used as canonical brand
  reference imagery.
- `assets/*.png` — convenience aliases of the captured marks.

If a NASWA codebase is added later, drop a `github-design-context`
evidence note into `context/github/` and a `local-design-context`
note into `context/local-code/` before regenerating `DESIGN.md`.

## Preview Manifest

Each card lives at `preview/<name>.html`. They are small, focused
reviewable surfaces — one concept per card, no marketing prose — and
appear in the right-side **Design System** tab.

| Card | Path | What reviewers should inspect | Demonstrates |
|------|------|------------------------------|--------------|
| Colors · brand core | `preview/colors-primary.html` | Brand swatches in OKLch-friendly hex; two-blue / two-red contract | Tokens `--naswa-navy`, `--naswa-link-blue`, `--naswa-cta-blue`, `--naswa-red`, `--naswa-red-rule`, `--naswa-subhead-red` from `colors_and_type.css` |
| Colors · theme (light) | `preview/colors-theme-light.html` | Surface, text, status, in-context header/footer band | `--bg`, `--surface-tint`, `--surface-card`, `--fg`, `--muted`, status pills, in-context navy header rendering |
| Typography · specimens | `preview/typography-specimens.html` | Display + body + UI ladder; weight rail | `--fs-xxs` … `--fs-4xl`, weights 400 / 600 / 700 / 800, eyebrow tracking |
| Spacing · scale | `preview/spacing-tokens.html` | 4px base, density rhythm rules | `--space-1` … `--space-24`, density notes |
| Spacing · radius | `preview/spacing-radius.html` | Radius ladder + pill examples | `--radius-none`, `--radius-xs`, `--radius-sm`, `--radius-md`, `--radius-pill` |
| Spacing · shadows | `preview/spacing-shadows.html` | Four elevation steps on a tinted page | `--shadow-card`, `--shadow-tile`, `--shadow-elev`, `--shadow-modal` |
| Components · buttons | `preview/components-buttons.html` | Primary / outline / danger / ghost / pill in context | `.btn--primary`, `.btn--outline`, `.btn--danger`, `.btn--ghost`, `.btn--pill`; LOGIN/MEMBERSHIP utility-bar pills |
| Components · inputs | `preview/components-inputs.html` | Captured Contact Us / Login form pattern | `.field__input`, `.field__select`, `.field__textarea`, `.field__label .req`, reCAPTCHA chrome |
| Components · cards & tiles | `preview/components-cards.html` | Tile triplet, program 4-up, calendar with event chips, affiliate band | `.tile`, `.event-chip`, `.rule-label`, program tile pattern |
| Brand assets | `preview/brand-assets.html` | Real preserved screenshots loaded via `<img>` and CSS `url()` | `build/brand-*.png` + `assets/logo-naswa.png` files preserved from the captures |

The manifest is kept in lock-step with the files actually present in
`preview/`. When a new card is added, append a row above with its
path, inspection focus, and the source-backed tokens / components it
demonstrates.

## Reuse workflow (for a new Open Design project)

1. Read `DESIGN.md` end-to-end. The §9 anti-patterns list is the
   shortest path to a NASWA-aligned look.
2. Paste `colors_and_type.css` into your project's first `<style>` (or
   `<link>` to it). Do not re-derive token values.
3. Browse `preview/*.html` cards relevant to the surface you are
   building. Reviewers in the Design System tab see these directly.
4. Lift component shapes from `source_examples/*.tsx` or
   `ui_kits/app/components/*.jsx`. Both are token-bound; no inline
   color literals.
5. For long-form policy pages, use the `--container-narrow 820px` well.
   For grid / dashboard surfaces, use `--container-max 1180px`.
6. If you need a deck instead of a web surface, use the deck-mode
   framework from the Open Design charter — but bind the NASWA palette
   in the framework's `:root` SLOT.
7. Drop Open Sans woff2 files into `/fonts` and uncomment the
   `@font-face` slots in `colors_and_type.css` to bind the brand
   typeface; otherwise the system fallback stack ships.

## Running the kit

`ui_kits/app/index.html` is a browser-runnable entry. It mounts the
tokens, loads React + Babel-standalone, registers every component
file on `window`, and renders the composed `<App />` into `#root`.
See `ui_kits/app/README.md` for the role mapping and component-by-
component notes.
