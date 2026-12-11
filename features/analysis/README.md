# Analysis

Live preview: https://unisdr.github.io/delta-feature-prototypes/features/analysis/

One Analysis page where a country sees, compares and takes out the disaster data it holds in DELTA. Designed from scratch on the DELTA design system. The figures are example data for Haiti, 2015 to 2026.

## How the page works

- **One filter bar** for the whole page: period, area and hazard. Figures show as soon as the page opens (all years, all areas, all hazards). There is no "Apply filters" button; every change shows at once. "Clear filters" appears when a filter is set.
- **Select a bar** in "by hazard" or "by area" to filter the page to that hazard or area.
- **Five tabs**, one per question:
  - **Overview**: key figures, the chosen measure (deaths, people affected or damage) per year, by hazard and by area, and the five most damaging events.
  - **People**: deaths, missing, injured or ill, displaced and people affected; people affected by sex and by age, with the "Not known" share; deaths per year; persons with disabilities and people living in poverty among those affected.
  - **Damage and losses**: damage and losses by sector, per year, and dwellings damaged and destroyed per year.
  - **Events**: disaster events per year, how often each hazard happens (hazardous events, and how many became disaster events), and the full list of disaster events, sortable, with pagination.
  - **Sendai Framework**: indicators for targets A to D for a reporting year, as one table. An indicator DELTA cannot compute says why in one line.
- **Each card** has "Show as table" and Download. Every chart has a text summary for screen readers.
- **Page actions**: Copy link (opens the page with the same filters) and Download all.
- **Include unpublished records**: switch for validators and admins only. In the prototype everyone sees it.
- **Menu**: Analysis opens the page; its menu items go straight to a tab.

## Changes from the current system

The current system has three separate analysis pages: Hazards, Sectors and Disaster events (`app/routes/$lang+/analytics+/`).

| Area | Current system | Prototype | Why | Backend |
|---|---|---|---|---|
| Pages | Three pages: Hazards, Sectors, Disaster events | One page with five tabs | One place to look, one set of filters | No |
| Menu | Analysis: Sectors, Hazards, Disaster events | Analysis: Overview, People, Damage and losses, Events, Sendai Framework (each opens that tab) | Menu follows the tabs | No |
| Before filtering | Empty page: "Please select and apply filters above to view the analysis." | Figures show at once for the whole country and all years | Users see an answer straight away | No |
| Applying filters | Apply filters and Clear buttons | Each filter applies at once; Clear filters when one is set | Fewer steps | No |
| Hazard filter | Three selects: hazard cluster, hazard type, specific hazard | One Hazard filter. The prototype lists hazard types; the real filter should be a tree select (cluster, type, specific hazard), the same pattern as Sectors | One control instead of three | No |
| Area filter | Geographic level select | Area filter. The prototype lists the first level only; the real filter should be a tree select of the country's geographic levels | Same pattern as other trees | No |
| Period | From and To dates | Period: all years, last 5 years, last 10 years, or one year | Covers the common cases in one control | No |
| Sector | Sectors page needs a sector chosen first | No sector filter. Damage and losses are shown by sector on the Damage and losses tab | See all sectors at once | No |
| Maps | Map of impact by area (OpenLayers) | Bars by area. A map comes later as a design system component | The design system has no map yet | No |
| Click to filter | Not available | Selecting a bar in "by hazard" or "by area" sets that filter | Faster drill-down | No |
| Human effects | Totals and breakdowns by sex, age, disability and poverty | Same, plus the "Not known" share for sex and age | Shows how complete the data is | Yes: the "Not known" share |
| Hazard frequency | Not available | How often each hazard happens, from hazardous events, and how many became disaster events | Hazardous events are recorded but never analysed | Yes |
| Sendai Framework | Not available | Targets A to D for a reporting year | Helps prepare the national report | Yes |
| Unpublished records | Published records only | Validators and admins can include unpublished records | Check data before publishing | Yes |
| Download | Not available | Download per card (CSV) and Download all | Figures go into reports | Yes |
| Share | Not available | Copy link keeps the filters in the link | Send a view to a colleague | No (filters in the address) |
| Events list | Most recent events (hazards page) and most damaging events (sectors page) | Most damaging events on Overview; full list on Events, sortable by every column, with pagination; an event opens its record | One list, sortable | Yes: sorting on the server |
| Effect details per sector | Table of damages, losses and disruptions for one sector | Not in this version | See open questions | No |
| Welcome text | "Welcome to the hazard dashboard! 🌟" | Removed | Not needed | No |

## Backend

- One analysis query that takes period, area, hazard and "include unpublished", and returns the totals and breakdowns each tab shows.
- "Include unpublished" only for validators and admins.
- Hazard frequency: count hazardous events by hazard, and how many are linked to a disaster event.
- "Not known" share for sex and age: people affected minus the people with a breakdown.
- Sendai indicators for a reporting year (see below). Check the `feature/delta-sfm-api` branch first; it may already cover part of this.
- CSV download for each card and for the whole page.
- Sorting and pagination of the disaster events list on the server.

## Sendai Framework tab

| Indicator | Prototype | Source in DELTA |
|---|---|---|
| A-1, B-1 | Not computed: needs the population | DELTA does not hold population yet (to confirm) |
| A-2, A-3, B-2 | Value | Human effects: deaths, missing, injured or ill |
| B-3, B-4 | Not computed: needs the average household size; shows the dwellings count | Damages: dwellings damaged and destroyed |
| C-1 | Not computed: needs GDP | DELTA does not hold GDP yet (to confirm) |
| C-2 | Value | Damage in the Agriculture sector |
| C-4 | Value | Damage in the Housing sector |
| C-5 | Value | Damage in Transport, Energy and Water and sanitation |
| D-2, D-3 | Value | Health and education facilities damaged or destroyed |

The page says these figures are worked out from DELTA records and are not the official submission to the Sendai Framework Monitor.

## Design system

Uses existing components and rules only: filter selects, tabs (pill style), segmented button, cards, key figures, tables with sorting and pagination, switch, charts (Recharts) with one hue per measure, two category colours where two series are compared, a table view and a text summary for every chart.

## Open questions

- Does any user need the effect details table for one sector, or is damage and losses by sector enough?
- Money: in the country's currency, not adjusted for inflation. Is a conversion or adjustment needed?
- Should very small areas hide human effects below a minimum count?
- Does DELTA hold population, household size or GDP anywhere (for A-1, B-1, B-3, B-4, C-1)?
