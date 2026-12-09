---
feature: disaster-impact
status: prototype
owner: design
---

# Notes: Disaster impact

For the team and for Anders. Decisions, business rules and a changelog. Deviations from the current system and backend needs are in `README.md`.

## Decisions

- One record per type of impact (damages, losses, human effects, disruptions, non-economic losses). One list, filtered by type. Idea from the business owner, kept as the starting point.
- The list shows counts per type and a "Type of impact" column when all types are shown. The column is hidden when one type is selected.
- "Add impact" opens a dialog to choose the type. When a type is already selected in the list, it is preselected.
- Damages, non-economic losses and disruptions are designed (non-economic losses added 2026-11-25). The other four are listed in the dialog as not in this prototype yet, because they are very different and the requirements are not ready.
- The Figma was used for the idea (five steps, observation then computation). The layout and fields were designed from the problem, not copied.
- Observed damage and value are separate steps. A data collector can observe damage before the value is known, so the value step is optional and has "The costs are not available yet".
- Two damage levels only (partially damaged, totally destroyed), as in the database. The Figma has a third, "substantial". Not added until the programme department confirms it.
- The "Specific asset" and "Multiple assets" toggle is not used. Both store one kind of asset with counts. A named asset goes in the description. No name field (decided 2026-11-24).
- Replacement cost per unit comes from the asset; repair cost per unit is the person's estimate (Anders, 2026-11-24). "Enter a different total" replaces the override checkbox.
- Sector and asset are chosen in dialogs with search, not shown as an always-open tree. Any sector level can be chosen.
- Step 4 was "Additional details" (responses, assessments, declarations, attachments). Changed to attachments only on 2026-11-25.

## Business rules in the prototype

- Primary data source is required.
- Each observation needs a sector, an asset and units above zero in at least one level.
- End date cannot be before the start date, and an end date needs a start date.
- Value: units x unit cost, or a total entered directly. Total damage is the sum of all observations. USD equivalent is the total divided by the exchange rate.
- Save, submit and validate follow the Disaster events rules.

## Changelog


- 2026-11-23: First version. List, type dialog and Add damages (five steps). Checked with axe at 375, 768 and 1440 pixels.
- 2026-11-23: List reworked after a design critique and copy review. Type filter is a segmented control. The Recording organization column is removed (still a filter). The table fits at 1440 px. Value is hidden for types without a value. Search covers disaster event and location. "Kind of impact" is now "Type of impact". The button and dialog are "Add impact record". Open: Value column (18), event link (19), organization suggestions (20).
- 2026-11-23: Value column removed from the list (Anders). Period on one line. Organization filter suggests organizations as you type and adds a chip. Open: event link (open question 19).
- 2026-11-23: UI polish. The disaster event is the link (opens the event), location is plain text. Actions column pinned only from 768 px. Type of impact is a dropdown on phones. Organization suggestions: Enter picks the highlighted match, Escape clears and closes. Event names are no longer cut at 1440 px.
- Roles (from Anders, 2026-11-23): data collector collects data. Data validator can do the same and also validates data. Admin can do everything and controls system settings. Data viewer, often public, can only view.
- 2026-11-23: List grouped by disaster event by default, with a count per type of impact for each event. Group by Type of impact, Status or None. Prototype-only role switch. Pending my action, edit and delete follow the role (assumptions, open question 18). Data viewer sees published records only.
- 2026-11-23: Group by defaults to None and the prototype remembers the last choice in the browser (proposed rule, open question 20). Disaster event filter suggests events as you type and adds a chip, replacing the free text search. My records and Pending my action are quiet buttons on the filter row. Group by moved to the type of impact row. Two control rows instead of three.
- 2026-11-23: Control area rebalanced. Row 1: type of impact on the left, My records and Pending my action on the right. Row 2: disaster event, Status and Organization filters on the left, Group by on the right, directly above the table.
- 2026-11-23: Grouped view is one table with one column header and a shaded header row per group, instead of one card and table per group.
- 2026-11-24: Sector and asset use one picker: the same field (name, path underneath, Select or Change button) and the same dialog (search with keyboard arrows, browse by level, Cancel). Assets are limited to the chosen sector and browsed by category. The search field gets focus when the dialog opens.
- 2026-11-24: One pattern for single choices (disaster event, sector, asset): the chosen item shows as a bordered row with name, details underneath and a remove button, with "Select ..." or "Change ..." below. Recording organization moved under the page title. Damage level fields have no "0" placeholder and show the unit inside the field.
- 2026-11-24: Geographic levels show as rows (place, with the levels above it underneath) with an empty text, like the other choices. Unit of measurement help text on one line.
- 2026-11-24: "Select asset" shows as a disabled button with "Select a sector first." until a sector is chosen. Disabled button style added to the prototype (inset background, secondary text, standard border). Design system to update later: DESIGN.md and the Figma button component.
- Business proposal (Anders, 2026-11-24): users can make custom assets and link them to one or more sectors, because assets cut across sectors. The current code already has custom assets per country and a list of sectors on each asset.
- 2026-11-24: Sector dialog: selecting a name chooses it at any level; the arrow shows the levels below. Replaces the hidden "Select Productive" row inside the level.
- 2026-11-24: Sector and asset dialogs: selecting a row marks it as chosen, Done confirms (disabled until something is chosen), Cancel keeps the old choice. Footer shows "Chosen: name". Follows the copy rule that selection dialogs end with Cancel or Done.
- 2026-11-24: Sector and asset dialogs rebuilt as an expandable tree with one radio choice, the same look as the sector tree in Disaster events. Replaces the drill-down list, where Anders could only choose the top level.
- 2026-11-24: "Count" renamed "Number of units" (Anders: the term used is units). Damage levels asked as "How many were damaged?" with the 50 tractors example. Error: "Enter how many were partially damaged or totally destroyed."
- 2026-11-24: "(from your account)" removed. Links from damages to disruptions and losses left out for now (start simple).
- 2026-11-24: Unit comes from the asset (no unit field in step 2). Damage counts inactive until an asset is chosen. Step 3: replacement cost from the asset, estimated repair cost entered, any total can be changed. Unit names in UK spelling (metres, litres).
- 2026-11-25: Step 4 is Attachments only. Responses, assessments and declarations stay on the disaster event, to avoid entering them twice. Review shows counts with their unit, for example "500 m² totally destroyed".
- 2026-11-25: Added "Add non-economic losses" (3 steps). Step 1 shared with damages. One loss per category.
- 2026-11-26: Non-economic losses checked against the Figma. Added an Attachments step (from the Figma). Description example changed to a market square.
- 2026-11-26: No step only for attachments. Attachments moved to the bottom of step 2 in damages (now 4 steps) and non-economic losses (now 3 steps). "Up to 10 MB per file" shown on every file upload, also in Disaster events, from the current code (the Figma says 10 MB in total). Larger files are refused with an error.
- 2026-11-26: Added "Add disruptions" (3 steps), based on the Figma section "Disruptions" and the current disruptions table. Several disruptions per record; response operation and cost kept; assets and "Local details" left out.
- 2026-11-26: Disruptions copy for service users and all people affected rewritten. Hours only counts as 0 days; review converts hours over 23. Warning when service users is higher than all people affected. Attachment rows show the file name once; title optional and empty by default.
- 2026-11-26: Review lists attachments with title, file name, type and size; heading shows the count.
- 2026-11-26: Duration rules: hours 0 to 23 (error above), no 0 placeholder, empty part saved as 0, total = days + hours / 24.
- 2026-11-26: Critique fixes: card titles show the chosen sector or category ("Disruption 1: Water distribution"), in all three types; step 1 section "Record" renamed "Dates and source"; service users warning repeated on the review; Hours help hidden while its error shows; "Response" and "Response cost" used in form and review; group titles medium weight.
- 2026-11-26: UI review and polish: "Response" group has one help line; text field renamed "Actions taken" (form and review). Number fields show thousands separators while typing (all types). Checked at 375, 768 and 1440.
- 2026-11-26: Step 1 pickers (event, geographic levels, spatial footprint) and step 2 pickers drop the "No ... yet." sentence: empty shows only the button, chosen shows the bordered row. Start and end date side by side from tablet width. Placeholder "For example: ..." instead of "e.g.". Disruptions card: "(optional)" removed from the four groups and "Leave empty if you don't know" removed; section help says "Only the sector is required."
- 2026-11-26: Event picker empty state: "No event matches. You can save without one and link it later." Help added to Geographic levels; spatial footprint help says "Only if you have one". Sector picker intro: "If you're not sure, choose the higher level, for example Water."
- 2026-11-26: Spatial footprint is a full-screen map (Leaflet + OpenStreetMap): opens at the chosen geographic levels, place search, Draw area / Add point / More shapes, Undo, Clear, Upload GeoJSON, title after drawing, discard confirmation. Shared with Disaster events.
- 2026-11-26: Spatial footprint can be edited (Edit on each row). In the map: select a shape, drag its corners or move it, delete it. Disaster events footprint list uses the same row.
- 2026-11-26: Damages: "(optional)" removed from Description; section help says only the description is optional.
- 2026-11-26: People fields renamed "People without the service" and "Total people affected" (ux-copy).
- 2026-11-26: Added "Add losses" (3 steps), based on the current losses table; the Figma (Figma Make) was checked and its invented fields left out. Who carried the loss (public, private, both) shows only the needed blocks.
- 2026-11-26: Losses: money-only options ask for one amount ("Revenue lost" or "Extra cost"); descriptions for each kind of loss (draft); tonnes and kilograms added to units. Long select values are cut off with an ellipsis in all selects.
- 2026-11-26: Pickers: radio circles keep their size; tree shows a line per level and the top two levels in medium weight. Chosen rows show the path above the name. Card titles cut long names to one line. Kind of loss options spaced and separated. Losses review uses labelled rows (Sector, Kind of loss, What happened, Description, Public, Private) with a narrow label column.
- 2026-11-27: Added "Add human effects" (3 steps): tick effects, one card each with total or "Number not known", breakdowns of one or two dimensions with live sum checks, review with summary and breakdown tables.
- 2026-11-27: Human effects breakdowns no longer limited to two: any number combined, nested row groups with sums, collapsible; review hides empty combinations.
- 2026-11-27: Human effects rebuilt on the entry model from Anders' Figma: add an effect, entries per date (Missing) or situation (Displaced), total only / by sex and age (sex x age table, total calculated) / number not known, Undetermined for sex and age, More detail with poverty counts (below the line), disability and country breakdowns.
- 2026-11-27: Human effects: breakdowns chosen first (Sex, Age, Disability, country's own), nothing ticked at first, each removable; one table for any mix (grows downwards); poverty in its own fold with a live error; warning for an As of date before the start date; the made-up custom examples replaced by one marked example.
- 2026-11-27: Human effects: "Other/non-binary" (from Anders' Figma); "Some, number not known" per cell, with the total shown as "At least ...".
- 2026-11-27: Human effects: fixed the table disappearing when a breakdown was added before its groups were ticked; other breakdowns now share one label column so the table never widens; fixed the table running out of the form.
- 2026-11-27: Human effects after the end-to-end review: total first with "Number not known yet"; disaggregation each on its own (default) or in combinations; rest of the total calculated as Undetermined; With disability plus optional types; copy disaggregation from the previous entry; Missing date defaults to today; one table per effect with a column per entry; poverty once per record with "international".
- 2026-11-30: Human effects, critique with five custom breakdowns: one breakdown open at a time, closed ones as a one-line summary; "How does your source give these figures?" asked first, with the number of combinations; switching to each on its own keeps figures; no groups pre-ticked in combinations, table hidden above 200; Add buttons grouped Standard / Set up by your country with descriptions; fixed order; "Some, number not known" as one column; Not specified added automatically; copy from any entry; five example custom breakdowns.
- 2026-11-30: Human effects simplified: fixed Sex, Age and Disability sections (no adding or collapsing), sex and age together as an optional switch, disability types directly under With disability, location breakdowns dropped (from the geographic levels), one example country breakdown.
- 2026-11-30: Human effects back to Anders' Figma model: tick sex and age groups, one row per combination, total added up (or typed, with the rest undetermined); disability for the whole entry or per combination; country breakdowns under Additional breakdown (optional).
- 2026-11-30: Human effects: combinations shown in the overview and review; asks before clearing figures when unticking a group, splitting rows or switching disability; sum line under the total; help text for sources that give sex and age separately.
- 2026-12-01: Human effects: poverty moved from the record to each entry, with an optional per-combination mode (two columns, same pattern as With disability); help text that columns are counted on their own; person-level crossing added to topics to explore.
- 2026-12-01: Human effects editor: column choices (With disability, poverty lines) moved above the table as tick boxes, unavailable until there are rows; text links removed; disability types kept for the whole entry when disability is per row; phone layout as stacked blocks; X to close with a discard question.
- 2026-12-01: Human effects built from the entry spec: Give per row switches for every attribute (disability, each poverty line, each country disaggregation); several-value attributes as lines under a row (+ Add type of disability, + Add <country disaggregation>); whole-entry sections only for what is not per row; copy the setup from another entry.
- 2026-12-01: Human effects: First responders example removed; "+ Add type of disability" only in rows with people with a disability; switch label "My source gives these per sex and age group"; overview lists Disability before Poverty, as in the editor.
- 2026-12-01: Human effects: fixed types of disability in a row adding up to more than the row when With disability was empty; types are now checked against With disability (empty = 0) and People.
- 2026-12-01: Human effects: fixes from the usability walkthrough (figures move to Undetermined instead of being cleared, Add types under the field, labelled type lines, per-row detail in the overview, clearer headings and wording, named remove dialog, editor in one place, stacked tables on phones).
- 2026-12-01: Human effects copy and layout: Sex not known / Age not known, Group, Mentioned, no number, Of these, with a disability; plainer tip; Add types as a plain link; headers aligned with their fields.
- 2026-12-01: Human effects table alignment: all fields of a row on one line (top-aligned), Add types hangs under its own field, tick box centred on the fields, type line labels above their own fields.
- 2026-12-01: Human effects, after one walkthrough per effect: sex and age given separately as two lists (Sex, Age), each checked against the total (Anders chose this, option A); duplicate Missing dates and Displaced situations blocked; Missing sorted by date with Latest; date before the start asks first; definitions under each effect; overview notes; "How long or outcome"; total kept while "Number not known yet" is ticked; whole-entry disability and poverty folded; one error by the buttons; one table per entry on phones.
- 2026-12-02 to 2026-12-05: Several types in one go (tick boxes in Add, one form per type one after the other, "Next: <type>", "Save or submit all"). View record for all types (facts row, "Not given" notice, map and summary card, "View full map", "What was recorded", phone blocks). Edit for all types, opening on the review step. Return for revision with a required note. History section, hidden from data viewers. Published records cannot be saved as drafts. "Continue editing" on drafts. "Only <organization> can edit this record." One message (toast) at a time. "organization" spelled with z (UN standard).
- 2026-12-07: Source rebuilt from the 5 December page after the working files were lost; checked screen for screen against the published page.
- 2026-12-08: Human effects by geographic level (open question 39, option D agreed with Anders): one number per lowest ticked level per entry, "Geographic level not known" as the rest, error when over the total, shown in review and view. 'Geographic level' is the DELTA term; 'places' and 'district' are not used.
