# The National Association of Design System

> Category: Custom · Surface: web
> Source: naswa.org page captures (login, library, learning, events
> calendar, integrity center, UI ICON program, partner-with-us,
> government relations, contact us, affiliates) and the Constant
> Contact NASWA newsletter masthead.

The National Association of State Workforce Agencies (NASWA) is the
national organization representing all 50 state workforce agencies,
D.C., and U.S. territories. The agencies deliver training, employment,
career, business and wage-and-hour services and administer
unemployment insurance, veteran reemployment, and labor-market
information programs. NASWA produces policy expertise, shares state
practices, and runs member programs such as the **UI Integrity
Center**, **UI Interstate Connection Network (UI ICON)**, **NASWA
Library**, and **NASWA Learning**.

This document is the canonical rules document for the design system.
Bind `colors_and_type.css` as the token source; pick component shapes
from `preview/` and `ui_kits/app/` rather than re-deriving them.

---

## 1. Product Context & Visual Theme

**Tone:** institutional, civic, plain. NASWA is a member association
that speaks to state workforce agency leaders, policy staff, and
federal partners; the site reads like a federal/state government
property without leaning bureaucratic. The atmosphere is **calm
navy + white** with **two warm accents** (a member-action red and an
editorial red rule) used sparingly.

**Visual signals (consistent across every captured page):**
- A two-row navy header band: thin top bar (search, MEMBERSHIP pill,
  LOGIN pill, social icons) above a white logo band (NASWA90 mark,
  full association name, ABOUT / POLICY & ADVOCACY / PROGRAMS /
  PARTNER WITH US / MEETINGS / RESOURCES nav).
- A wide white content well. No hero gradient. Page titles are blue,
  set left, with a thin breadcrumb above.
- Section/program titles use a saturated **link blue**; complementary
  subheads (e.g. "Don't Reinvent the Wheel!", "Get Started with
  Learning") use a **muted red** that matches the affiliates rule.
- A full-width **navy footer** with white copy and a red circular
  chat-bubble FAB anchored bottom-right.
- A repeating **NASWA Affiliates** band — a thin red rule with a
  centered "NASWA Affiliates" label followed by a horizontal logo grid
  and pagination dots — closes most pages.

**Personality keywords:** trustworthy, official, plain-spoken,
member-first, low-ornament, dense on substance.

---

## 2. Color

Tokens live in `colors_and_type.css` under `:root`. Use these
semantic names; do not invent off-token hexes.

### 2.1 Brand core
| Token | Value | Role |
|------|-------|------|
| `--naswa-navy` | `#1a4e7e` | Top + bottom header bands, primary navy fields |
| `--naswa-navy-deep` | `#143f66` | Hover / pressed navy |
| `--naswa-navy-ink` | `#0e2f4d` | Nav link rest state, prose emphasis on white |
| `--naswa-link-blue` | `#1d6cb0` | Page titles, link copy, active tab fill |
| `--naswa-link-blue-hover` | `#155188` | Hovered links |
| `--naswa-red` | `#c62528` | LOGIN pill, danger CTA, footer FAB |
| `--naswa-red-deep` | `#a31b1e` | Hovered red |
| `--naswa-red-rule` | `#c0392b` | "NASWA Affiliates" divider rule |
| `--naswa-subhead-red` | `#b1372e` | Editorial subheads inside body copy |
| `--naswa-cta-blue` | `#1a5a9e` | Primary "Visit / Submit / Subscribe" buttons |

### 2.2 Surfaces
| Token | Value | Role |
|------|-------|------|
| `--bg` | `#ffffff` | Page body |
| `--surface-tint` | `#f4f6f8` | Alternating section bands, table zebras |
| `--surface-card` | `#e7eaee` | EXPLORE / SHARE / FOLLOW tile fill |
| `--surface-card-strong` | `#d9dde2` | Active tile / disabled state |
| `--surface-event` | `#1f5a91` | Calendar event chips |

### 2.3 Text
| Token | Value | Role |
|------|-------|------|
| `--fg` | `#2b2b2b` | Default body |
| `--fg-strong` | `#1c1c1c` | Prose emphasis, labels |
| `--muted` | `#6b6f76` | Breadcrumb, meta, captions |
| `--on-navy` / `--on-red` | `#ffffff` | Text on brand-fill surfaces |

### 2.4 Borders & status
- Hairline `--border` (`#d6d9dd`) on every form input, table cell, and
  card edge. Stronger `--border-strong` only when paired with the
  navy header band.
- `--border-rule` is the red affiliate rule color — reserved for the
  "NASWA Affiliates" divider and similar editorial separators.
- Status palette: `--success #2f7a3a`, `--warning #c87a17`,
  `--danger` reuses `--naswa-red`, `--info` reuses `--naswa-link-blue`.

### 2.5 Usage rules
- Navy is structural (header/footer/active-tab) — never a hero wash.
- Two reds maximum per page: one **action red** (LOGIN, FAB, danger
  buttons) and one **editorial red** (affiliate rule, subheads). Do
  not blur the two roles.
- Blue is for **links and primary actions**; red is for **identity
  + member actions**. No purple/violet gradients.
- Backgrounds default white. Tinted bands (`--surface-tint`) are
  reserved for alternating product sections (Library tiles, Learning
  Quick Start Guides, Footer pre-band).

---

## 3. Typography

### 3.1 Families
- **Display / body:** Open Sans (observed weight range 400 / 600 /
  700 in the page captures). System fallbacks are SF / Segoe / Roboto.
- **Mono:** JetBrains Mono / SF Mono for code, ticket IDs, log lines.
  Mono is incidental — NASWA does not display code in member-facing
  surfaces.

When font files are dropped into `/fonts`, uncomment the `@font-face`
slots already declared at the top of `colors_and_type.css`.

### 3.2 Scale
| Token | px | Use |
|------|----|-----|
| `--fs-xxs` | 11 | Tile eyebrow, footer microtext |
| `--fs-xs` | 12 | Nav uppercase, calendar weekday, meta |
| `--fs-sm` | 14 | Secondary body, button text, captions |
| `--fs-base` | 15 | Default body |
| `--fs-md` | 17 | Lead paragraph |
| `--fs-lg` | 20 | Card title, program subhead |
| `--fs-xl` | 24 | In-page section heading |
| `--fs-2xl` | 30 | Page title (e.g. "Library", "Contact Us") |
| `--fs-3xl` | 40 | Newsletter masthead lockup |
| `--fs-4xl` | 56 | Editorial display (reserved) |

### 3.3 Weights, leading, tracking
- 400 default; 600 for labels and buttons; 700 for headings and nav.
- Body leading 1.55 (`--leading-body`); headings 1.2.
- Uppercase nav: `letter-spacing: 0.08em`. Tile eyebrows: `0.12em`.
- Page titles set in `--naswa-link-blue`, weight 700, sentence case
  ("Library", "Learning", "UI Interstate Connection Network").
- Subheads in `--naswa-subhead-red` keep a punchy, plain-spoken voice
  ("Don't Reinvent the Wheel!", "Get Started with Learning").

### 3.4 Body rules
- Line length ≤ 72ch in long-form pages (Library, Learning, UI ICON).
- Lists use a 1.7 leading (`--leading-loose`); bullets are filled
  discs, not custom glyphs.

---

## 4. Spacing

Base unit 4px. Use the named tokens; do not hand-spec margins.

| Token | px | Role |
|------|----|-----|
| `--space-1` | 4 | Form gap, chip padding |
| `--space-2` | 8 | Icon-to-label gap |
| `--space-3` | 12 | Tight stack |
| `--space-4` | 16 | Standard stack, button vertical pad |
| `--space-5` | 20 | Field padding |
| `--space-6` | 24 | Tile padding, card padding |
| `--space-8` | 32 | Section gap |
| `--space-10` | 40 | Page-section gap (small) |
| `--space-12` | 48 | Page-section gap (default) |
| `--space-16` | 64 | Hero / between major bands |
| `--space-20` | 80 | Footer top pad |

### 4.1 Radius
- `--radius-xs 2px` — form fields, tile cards.
- `--radius-sm 4px` — default button radius.
- `--radius-md 6px` — pill tabs (Library / Learning / Integrity).
- `--radius-pill 999px` — MEMBERSHIP / LOGIN pills + FAB.
- No rounded hero cards over 8px; NASWA is not a consumer SaaS.

### 4.2 Borders
- Hairline 1px is the default. Outlined buttons step up to 2px
  (`--bw-rule`). Never use a heavier visible border than 2px on
  member-facing surfaces.

### 4.3 Density rhythm
- Member-facing content surfaces (Library, Learning, Integrity Center)
  use generous vertical rhythm — body section ≥ `--space-10`.
- Operational surfaces (Events Calendar, Letters & Testimony list)
  step density up: rows hug `--space-2`, table cells `--space-1`/`-2`.

---

## 5. Layout & Composition

### 5.1 Grid + container
- Max content width `--container-max 1180px`.
- Narrow editorial well `--container-narrow 820px` for long-form
  policy text (Letters & Testimony, integrity articles).
- 24px page gutter (`--gutter`).

### 5.2 Page anatomy
1. **Navy thin band** — search, MEMBERSHIP pill (white on navy),
   LOGIN pill (red on navy), four circular social icons.
2. **White nav band** — NASWA90 mark + full association name (left),
   six uppercase nav items (right), active item underlined in
   `--naswa-link-blue`.
3. **Breadcrumb** — `Home / Section` in `--muted`, separator `/`.
4. **Page title** — `--fs-2xl` in `--naswa-link-blue`, weight 700.
5. **Content body** — single-column long-form or a 2/3-row card grid.
6. **NASWA Affiliates band** — red rule label + horizontal logo grid
   + pagination dots.
7. **Navy footer** — address line, `naswa@naswa.org | Contact Us`,
   four social circles, red FAB anchored bottom-right.

### 5.3 Responsive behaviour
- Above 960px: 3-tile rows, 6-up nav, full footer line.
- 720–960px: tiles collapse to 2 columns; nav collapses to hamburger.
- ≤ 720px: 1-column tiles; logo + name stack; nav drawer; FAB
  stays anchored.
- Calendar collapses Month → List on narrow viewports.

### 5.4 Section patterns
- **Pill tab row** (Library / Learning / Integrity / UI ICON) —
  blue-outlined inactive, navy-filled active. Use for program subnav.
- **Tile triplet** (EXPLORE / SHARE / FOLLOW) — three even tiles, red
  eyebrow, gray fill, blue primary CTA inside each.
- **Hero map / illustration** (UI ICON) — full-bleed navy map image
  above breadcrumb-led body content.

---

## 6. Components

Concrete examples live in `preview/components-*.html` and
`ui_kits/app/components/`.

### 6.1 Buttons
- **Primary**: navy-blue fill, white text, 2px transparent border,
  4px radius, 10/18 padding.
- **Outline**: transparent fill, navy-blue text + 2px navy border.
- **Danger pill**: red fill, white text, pill radius, uppercase,
  used for LOGIN and footer FAB.
- **Ghost**: transparent fill, gray border, dark text — used for
  "Today" calendar control and tertiary actions.

### 6.2 Navigation
- **Top utility bar** (navy): search icon, MEMBERSHIP pill (white),
  LOGIN pill (red), LinkedIn / Facebook / Instagram / X circles.
- **Main nav**: six uppercase items, 12px, 0.08em tracking,
  weight 700. Active item underlined in link-blue 2px.
- **Breadcrumb**: 14px muted, slash separator, last item is current
  page in `--fg-strong`.
- **Program subnav (pill tabs)**: see Layout § 5.4.
- **Footer nav**: address line, email + Contact link, four social
  circles, copyright row.

### 6.3 Forms
- Field label 14px bold, asterisk `*` in `--naswa-red`.
- Field 10/12 padding, 1px gray border, 2px focus ring in 18% blue.
- Buttons sit aligned-left under the last field, never full-width.
- Required-CAPTCHA pattern is reCAPTCHA-style — preserve when migrating.

### 6.4 Cards & tiles
- **Tile (EXPLORE/SHARE/FOLLOW)**: 24px padding, eyebrow + body +
  primary CTA, gray surface.
- **Program tile (Integrity)**: 4-up grid (State Engagement Team,
  Integrity Data Hub, Behavioral Insights, Library), navy/red icon,
  square ratio, 2-line label.
- **Feature card (Library / Learning)**: rectangular, blue title,
  body, single outlined button.

### 6.5 Tables / data
- Letters & Testimony pattern: year-grouped accordion with red
  section labels and dense rule-less rows.
- Calendar table grid: 7 columns, fixed 6 rows; day number top-left;
  events stacked as navy chips inside the cell.

### 6.6 Newsletter masthead
- NASWA90 lockup centered, "90 Years / WE FOUGHT FOR JOBS" tagline,
  red-white-blue triple rule beneath. Use only for newsletter /
  anniversary takeovers — not member-product pages.

### 6.7 Floating chat FAB
- 56px circle, `--naswa-red`, white glyph, fixed `bottom: 20px;
  right: 20px;`. Box-shadow `--shadow-elev`.

---

## 7. Motion & Interaction

- Default transitions 180ms (`--duration-base`) using
  `cubic-bezier(0.2, 0.7, 0.2, 1)`. Faster (120ms) on link hovers.
- Hover: color shift only (link-blue → deeper blue, CTA blue → 7%
  darker). Never raise/scale buttons.
- Focus ring: 3px outline in 40%-opacity link-blue, 2px offset.
  Required on every interactive element for AA keyboard support.
- Loading: skeleton bars in `--surface-card`. Do not use spinners on
  long-form content; reserve them for form submission only.
- `prefers-reduced-motion: reduce` disables fade/slide on tab
  switches; instant swap is the fallback.

---

## 8. Voice & Brand

- **Plain civic English.** Sentence case for headings; full
  prepositions ("of", "for", "with"); no marketing exclamations
  except in editorial subheads sourced from NASWA programs ("Don't
  Reinvent the Wheel!", "Get Started with Learning").
- **Always spell out NASWA on first reference**: "The National
  Association of State Workforce Agencies (NASWA)".
- **Program names are proper nouns**: UI Integrity Center, UI
  Interstate Connection Network (UI ICON), NASWA Library, NASWA
  Learning, Integrity Road Podcast.
- **Audience**: state workforce agency staff, federal partners
  (USDOL, IRS), member affiliates. Avoid pop-tech idioms.
- **No emoji**. NASWA literature does not use emoji.
- **Capitalize roles**: "Subcommittee", "Committee" when naming a
  specific body. Lowercase generic nouns.

---

## 9. Anti-patterns

Do not ship these in NASWA-branded artifacts:

1. **Aggressive gradient backgrounds.** Navy is structural; no
   purple/violet/teal hero washes.
2. **Beige / peach / pastel page canvases.** White is the page.
3. **Emoji feature icons** (✨ 🚀 🎯). NASWA uses photographic or
   solid-fill icons.
4. **Hand-drawn SVG humans / faces.** Program tiles use a quiet
   pictogram inside a colored square instead.
5. **Inter / Roboto / Arial as a *display* face.** Open Sans is
   the brand; system fallbacks are only acceptable while a font is
   loading.
6. **Borderless / shadow-heavy cards.** Hairlines + flat fills.
7. **Marketing stat-slop** ("10× faster", "99.9% uptime") on
   member-facing pages. NASWA cites sources.
8. **Rebranded program logos.** When affiliate or partner marks are
   shown, preserve their wordmarks rather than recoloring.
9. **Replacing the red affiliate rule with a colored bar.** It is a
   1px red rule with a centered word label; do not solid-fill.
10. **Using the LOGIN red as a primary call-to-action across the
    site.** Red is reserved for member actions and danger states;
    primary CTAs are `--naswa-cta-blue`.
