# source_examples/

Reusable extracts of the highest-signal patterns observed in the
naswa.org page captures. Each file is a clean, standalone
implementation that a future agent can lift into a new project
without dragging in the rest of the UI kit.

| File | Pattern source |
|------|----------------|
| `NaswaTopBar.tsx` | Two-row navy + white header band (every page) |
| `EventChip.tsx`   | Navy event chips on the Events Calendar |
| `AffiliateBand.tsx` | "NASWA Affiliates" red-rule label + logo grid + dots |
| `ProgramTile.tsx` | Integrity Center 4-up program grid tile |
| `TileTriplet.tsx` | EXPLORE / SHARE / FOLLOW triplet from the Library page |

These are extracted patterns, not raw vendor source — naswa.org's
underlying component source was not in scope of the captured
evidence. Each example matches the tokens in
`../colors_and_type.css` and the rules in `../DESIGN.md`.
