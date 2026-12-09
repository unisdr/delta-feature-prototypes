---
feature: baseline-data
status: prototype
owner: design
---

## Design decisions

- Baseline data sits under Settings, after Assets, because the values belong to the assets.
- One flat list, one row per value; no group rows by asset or sector (there can be hundreds of categories).
- Values are only for assets, not "effects" (not defined in the current system).
- Replacement and repair cost per unit, to match Damages.

## Interaction decisions

- Dialogs and confirmations follow DESIGN.md v0.7.4: dialogs close only with Cancel, the close button or Escape.
- The asset picker searches name, sectors, category and national ID, and takes the page's sector filter.
- A missing asset is created from here with the same form as Settings, Assets.
- One message (toast) at a time.

## Rationale

- Prices differ by year and place, so each value has a year and an optional area.
- A source on every value lets others check where a price comes from.

## Alternatives considered

- List grouped by asset with sector sections: dropped, it used a lot of space and the grouping looked random.

## Open questions

- See README, Open questions.

## Changelog

- 2026-12-08: First version of the prototype page.
