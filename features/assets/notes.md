---
feature: assets
status: prototype
owner: design
---

## Design decisions

-

## Interaction decisions

- Dialogs, error messages and confirmations follow the pattern in DESIGN.md v0.7.2.

## Rationale

-

## Alternatives considered

-

## Open questions

-

## Changelog

- 2026-11-18: First version of the prototype page.
- 2026-11-19: Dialogs close only with Cancel, the close button or Escape (not on outside click). Documented in the changes table.
- 2026-11-19: Backend section corrected: sorting the whole list and the built-in category need server changes.
- 2026-12-08: Sectors field is a tree dropdown (any level can be ticked, chosen sectors listed under the field with a remove button). Unit field added (backend need in README).
- 2026-12-09: Sector tick boxes cascade: ticking a sector ticks everything inside it; only the highest fully ticked sectors are saved (Joel, #833).
- 2026-12-11: Sectors required (Joel, #833). Dialog never taller than the window; only the content scrolls (design system rule).
