# Assets

Prototype of the Assets screen in DELTA (Settings, Assets). Built with the DELTA design system (React Aria + Tailwind), version 0.7.2.

Live preview: https://unisdr.github.io/delta-feature-prototypes/features/assets/

## Purpose

Let administrators see the types of asset that can be recorded as damaged or destroyed, and manage custom ones.

## Users

- Admins and super admins.

## Scope

- Asset list with search, type filter, sorting and pagination.
- View for built-in assets. Edit and delete for custom assets.
- Import CSV, Export CSV and Add asset.

## Not in scope

- Real data. Assets are example data.

## Changes from the current version

Compared with the current Assets pages in DELTA.

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Add, edit, delete | Each opens as a separate page | Dialogs on the list page | The user keeps their place in the list |
| Errors | Returned by the server after the form is sent | Shown under the field when the button is pressed, cleared when the field is edited | Clear feedback, WCAG 2.2 |
| Confirmations | A message after the page redirects | Short message that fades out | One pattern across screens |
| Sorting | None | Click a column header to sort, click again to reverse, arrow on the sorted column | Find the newest or specific rows |
| Rows per page | 10, 25, 50 | 25, 50, 100, default 25 | Design system standard for tables |
| Actions | Actions column | Built-in assets have a View button only. Custom assets have Edit and Delete | Built-in assets cannot be changed |
| Category | Not shown (columns are Name, Sector(s), Is custom, Actions) | New Category column | Helps find assets |
| Type | Is custom | Type column with Built-in or Custom | Plain language |
| Sortable columns | None | Name, category, type | Find assets faster |
| Closing dialogs | Clicking outside the dialog does not close it (the code does not turn that on; PrimeReact default) | Same. A dialog closes only with Cancel, the close button or Escape | Now a design system rule (DESIGN.md, Dialog dismiss), so nobody loses what they typed |
| Sectors field | Multi-select of sector names, not required | Required, "(required)" on the label; error "Select at least one sector." if none is chosen. Design system tree select: the field shows "2 selected" and opens the sector tree in a dropdown with search and tick boxes (ticking a sector ticks everything inside it; a sector shows a tick when everything inside it is ticked and a dash when only some is; only the highest fully ticked sectors are saved and listed, for example "Education" rather than its three sub-sectors). Chosen sectors are listed under the field with a remove button each | Requested by the developer on #833. Sectors are a hierarchy, so a tree is easier to scan than a long list. A dropdown, not a second dialog, because the form is already a dialog. No backend change: assets already store a list of sector IDs (sector_ids). Required because every asset in the database already has a sector (Joel, #833); the server should reject an asset without one |
| Unit | No unit on assets | Optional Unit field (dwelling, km, m²) | Needed by Baseline data and Damages. Needs a unit column on the asset (backend) |
| Dialog height | Grows with its content and can run off the screen | Never taller than the window: title and buttons stay in place and only the content in between scrolls | Design system rule (DESIGN.md, Dialog). Found by Joel on #833 with many sectors selected |

## Backend

- Sectors required: the server should reject an asset without a sector. No migration: every asset in the database already has one.
- Sorting applies to the whole list. The list query is paginated on the server and always sorted by name, so it needs a sort column and direction.
- Category column: the list query returns the custom category but not the built-in category, so it needs to return both.

## Assets

- `assets/`: the DELTA Resilience logo used in the top bar (SVG, two-line version).

## Checks

- Automatic accessibility check (axe-core, WCAG 2.0, 2.1 and 2.2 A and AA rules): no problems found.
