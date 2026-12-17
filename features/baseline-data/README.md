# Baseline data (draft)

Prototype of Baseline data in DELTA (Settings, Baseline data). Built with the DELTA design system (React Aria + Tailwind). Draft: built on assumptions to be confirmed with the programme side. Spec: "DELTA Baseline data - spec" (Claude Doc).

Live preview: https://unisdr.github.io/delta-feature-prototypes/features/baseline-data/

## Purpose

Each asset gets a known value per unit, by year and optionally by area, with its source. Damages records use it to calculate the cost of damage, so the same asset in the same year and area always has the same value.

## Scope

- One flat list, one row per value: asset, unit, year, area, replacement and repair cost (currency in the headings), source (a link when a web address is given; long names wrap), last changed. Sorted by asset, then newest year, whole country before areas. When several sources give a price for the same asset, year and area, the one Damages uses says "Used for damages" and the others "Not used", each with an info button that explains why (no colour badge). Paging is by value. Sector is a filter, not a column.
- Actions per value: Edit, and a menu with History and Delete. "Add price" is in the page header only; when a search narrows the list to one asset, that asset is already picked.
- Costs show thousands separators while typing.
- Empty search: "Clear filters", or "Add a price for <asset>" when the asset exists but has no prices. Paging is hidden when there are no results.
- On phones each value is a block of labelled lines, asset first, with the actions underneath.
- Search by asset or source; filters for sector (all sectors, from the sector list), year and area; "Missing a 2026 price" shows assets with no price for the current year, with a line explaining what that means for Damages, their latest price and an "Add price" link per row.
- Asset picker: searches name, sectors, category and national ID (every word typed must match, name matches first). With nothing typed, assets are listed under sector headings; an asset with several sectors is under each. Each option shows all its sectors, category and national ID. If the page is filtered to a sector, the picker shows that sector's assets until you type. "Create as a new asset" only appears when nothing matches.
- Add price: pick an asset (the same list as Settings, Assets), year, area (Whole country by default), replacement cost (required), repair cost (optional), source (required), published (optional, free text such as "March 2026"), link to the source (optional), notes.
- Missing asset: when the picker or the search finds nothing, "Create \"<name>\" as a new asset" opens the same Add asset form as Settings, Assets, with the name filled in. On save the asset is added to Assets and picked in the value form; what was typed is kept.
- Checks on save: year 1950 to next year; costs numbers only (letters or minus signs give an error, nothing is stripped); repair not more than replacement; same asset, year, area and source not twice; link starts with http(s).
- Second source for the same asset, year and area: "Use this price for damages instead" is not ticked, and names the price Damages uses now. The first price for an asset, year and area is the one used.
- History lists who changed what, with old and new values ("Replacement: 2,400,000 to 1,500,000").
- Delete keeps the value in records that used it.
- Import prices (CSV, first row column names: asset name or national ID, year, area, replacement, repair, source) with a check before saving: new values, duplicates skipped, rows with errors with the reason, and "Export rows with errors". An unknown asset has "Create as a new asset"; after saving it, the file is checked again. Export CSV.
- Values and assets stay when you move between pages (in the prototype only until reload).
- On screen the page says "price" (Add price, Import prices, Latest price); the module is still called Baseline data.
- One message (toast) at a time: a new one closes the last.
- Admins only (the prototype shows the admin view).

## Not in scope

- Values for losses and disruptions items (the Figma's "effects").
- Context data (population, poverty, GDP, exposure models) from the consultant's review.
- The Damages form using the values (described below, not built in this file).
- Real data: assets, prices and sources are made-up samples.

## Changes from the Figma draft and the current system

The current code has no baseline data. The asset table has sectors, name, category, National ID and notes; no unit or costs.

| Area | Figma draft / current | Prototype | Reason |
|---|---|---|---|
| Place | Figma: under Data | Settings, after Assets | Values belong with the assets |
| Creating assets | Figma: the form creates sector, category, name, National ID | Picks an existing asset; a missing one is created with the Assets form from here | One asset list, no dead end |
| Asset or effect | Figma: both | Assets only | "Effect" is not defined and not in the code |
| Costs | Figma: cost per unit, replacement, recovery | Replacement (required) and repair (optional) per unit | Matches Damages |
| Year and area | Figma: "Unit cost last edited" | Year and optional area per value | Prices differ by year and place |
| Source | Figma: System default, Imported, Edited import, Added manually | Free-text source and a default flag | Says where a price comes from; History says how it was entered |
| Damage scale | Figma: optional scale with any number of levels | Left out | Damages has two levels |
| Currency | Figma: $ in the list, THB in the form | The country's currency (HTG in the prototype) | Consistent |
| Asset unit | Current: no unit on assets | Assets form has an optional Unit (dwelling, km, m²); used in the cost labels | A cost per unit needs a unit |
| Source details | Figma: none | Published (text) and link (optional) | Others can check the price |
| Last changed | Figma: "Unit cost last edited" | Last changed date column, who and what in History | Shows how fresh a value is |

## How Damages would use the values

1. The record's asset, with the latest value whose year is on or before the record's start date.
2. The value for the record's area, otherwise the whole-country value.
3. The default source when there are several.
4. No value: the collector enters the cost, as today.

The record stores the value it used and its source; changing or deleting a value here never changes saved records.

## Backend needs

- A table of asset values (asset, year, area, replacement cost, repair cost, currency, source, published, source link, default, notes, last changed).
- A unit on each asset (new optional field on the asset form; already logged for Damages).
- Creating an asset from Baseline data uses the same asset endpoint and rules as Settings, Assets.
- Damages stores the value used and where it came from.
- The lookup by asset, date and area, with the whole-country fallback.
- CSV import with a check before saving, and export.
- History per value (audit log) with the fields changed, old and new values.
- Server checks: admins only; one value per asset, year, area and source; year range; numbers only; repair not more than replacement; one default per asset, year and area (setting a new default clears the old one).

## Open questions

See the spec: do countries have price lists per asset and year; what is an "effect"; year or date for "valid from"; value at the record's start date or entry date; status of the consultant's review.

## Checks

- axe-core: no violations on the list, the missing-value list, the actions menu and the dialogs at 375, 768 and 1440 pixels.
- Tested: create asset from the picker and from an import error, sense checks, second-source default, history detail, real CSV import, sector filter, phone blocks.
- No horizontal page scroll at 375, 768 and 1440 pixels.
- Known axe finding: "scrollable-region-focusable" on the open asset picker list. Focus stays in the search field and the arrow keys scroll the list (standard combobox behaviour), so this is not a keyboard barrier; Joel can confirm with a screen reader.
