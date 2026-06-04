# NASWA Member Portal — UI Kit

An applied interface example showing the NASWA design system in
action. The kit composes seven small React components into the
member-portal surface implied by the naswa.org page captures
(navy header band → programs sidebar → library workspace → search
bar → resource list → affiliates rail → navy footer + FAB).

The kit exists so a future agent can:

1. Skim a working composition without re-deriving the brand chrome.
2. Lift any single component (e.g. `TopBar.jsx`, `Sidebar.jsx`) into
   a new project file with minimal edits.
3. Validate that `colors_and_type.css` produces the captured
   look-and-feel end-to-end.

## Structure

```
ui_kits/app/
├── index.html             ← browser entry (loads tokens + JSX)
├── README.md              ← this file
└── components/
    ├── App.jsx            ← shell composing every role component
    ├── TopBar.jsx         ← navy utility bar + white nav band
    ├── Sidebar.jsx        ← programs sidebar (role: list rail)
    ├── ProgramRail.jsx    ← NASWA Affiliates band (role: list/rail)
    ├── LibraryPanel.jsx   ← main workspace (role: chat-area equivalent)
    ├── SearchBar.jsx      ← input/composer (role: input bar)
    ├── ResourceCard.jsx   ← message/comment equivalent (resource row)
    └── Footer.jsx         ← navy footer + red chat FAB
```

## Running

Open `ui_kits/app/index.html` in the Open Design preview pane (or any
browser). React 18 + Babel standalone are loaded from unpkg via the
pinned URLs from the design-system charter. Each component file is
loaded as a `<script type="text/babel">` and registers itself on
`window` (e.g. `window.TopBar = TopBar`) so the entry script can
compose them.

Tokens come from `../../colors_and_type.css` — `<link>`-mounted at the
top of `index.html`. Do not duplicate token values inline.

## Component roles

| File | Role (chat-app analogy) | Source basis |
|------|------------------------|--------------|
| `TopBar.jsx` | top chrome | naswa.org navy utility band + ABOUT/POLICY/PROGRAMS nav |
| `Sidebar.jsx` | sidebar | program quick-jump column (Library, Learning, Integrity, ICON, …) |
| `ProgramRail.jsx` | list rail | NASWA Affiliates band captured on every page footer |
| `LibraryPanel.jsx` | main workspace / chat area | Library page composition + EXPLORE / SHARE / FOLLOW triplet |
| `SearchBar.jsx` | input bar / composer | Contact Us / Submit form interaction |
| `ResourceCard.jsx` | message bubble / comment | Library entry + Letters & Testimony row + event chip |
| `Footer.jsx` | foot chrome + FAB | navy footer + red bottom-right chat bubble |

## Usage workflow

1. Copy a single component (e.g. `Sidebar.jsx`) into your project.
2. Mount `colors_and_type.css` to pick up tokens.
3. Re-export the component via `window.<Name>` if you keep the
   Babel-standalone pattern, or transpile and import normally if your
   project ships a bundler.
4. Stay inside the documented anti-patterns in `DESIGN.md` (no warm
   beige washes, no LOGIN red as a global primary CTA, no emoji
   feature icons).

## Design notes

- The kit is intentionally light-DOM: no shadow DOM, no portals,
  no router. It exists to demonstrate composition, not to be a
  production SPA.
- All copy is sourced from real NASWA captures (Library, Events
  Calendar, Letters & Testimony, Learning). No invented metrics.
- Component-level CSS lives in `index.html` so reviewers can read it
  in one screen. Move into a dedicated stylesheet when reusing.

## Source basis

The role mapping above mirrors the naswa.org screenshots preserved in
`build/` and `assets/`. The closest reusable source surface is the
NASWA Library page (`build/brand-library.png`) — it carries the
breadcrumb, blue page title, red subhead, body copy, and the EXPLORE /
SHARE / FOLLOW tile triplet rendered here in `LibraryPanel.jsx`.
