# Disaster impact (list and add: damages, losses, human effects, non-economic losses, disruptions)

Prototype of Disaster impact in DELTA (Data, Disaster impact), the new name for Disaster records. Built with the DELTA design system (React Aria + Tailwind). The list, the Add dialog, the forms for all five types of impact (damages, losses, human effects, non-economic losses, disruptions), adding several types in one go, and the record view with edit, validate and history are built.

Live preview: https://unisdr.github.io/delta-feature-prototypes/features/disaster-impact/

## Purpose

Today one disaster record holds every type of impact: damages, losses, human effects, disruptions and non-economic losses. Filling it in is one very large task. In this version each type of impact is its own record. People land on one list, filter by type of impact, and choose the kind when they add a record. Each record links to its disaster event, which then adds up the data from all its records.

## Scope

- List with a filter per type of impact (with counts), quick views, search by disaster event or location, Status and Organization filters, sorting, pagination, copy UUID, view, edit and delete (with confirmation).
- Add: a dialog with a tick box per type of impact (damages, losses, human effects, disruptions, non-economic losses). Ticking several runs each type's own form one after the other, with Basic information carried over and editable; see "Add several types in one go".
- Add damages: four steps (Basic information, Observed damage, Value, Review and save). Losses, human effects, disruptions and non-economic losses: three steps (Basic information, the type's own step, Review and save). All have Back and Next, a review step with Edit buttons, and the same Save or submit dialog as Disaster events.
- View record, edit, validate or return for revision, and History, for all types; see "View, edit and validate".

## Not in scope

- Real data. All records, assets, sectors, costs and validators are example data. The unit costs (25,000 and 80,000) and the exchange rate (131.50) are placeholders.
- Saving. The form shows a confirmation and a new record ID, and the new record appears in the list for this session only.
- CSV import and export. History is shown, but from example data, not a real audit log.
- Real user roles. A "Prototype only" switch at the top shows the page as a data collector, data validator, admin or data viewer. The Save or submit dialog in Add damages still shows the admin variant.

## Changes from the current version

Compared with the current Disaster records list in DELTA (read from the code in `app/routes/$lang+/disaster-record+/`).

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Name | "Disaster records" | "Disaster impact" | New name from the business owner. The name is not confirmed |
| Structure | One record holds damages, losses, human effects, disruptions and non-economic losses, each on its own page | One record per type of impact. The list shows all kinds and can filter by kind | Smaller tasks. Each record links to its event. **Backend change** |
| Type of impact | Not a field | A segmented control above the list (All, Damages, Losses, Human effects, Disruptions, Non-economic losses) with a count on each. On phones it is a dropdown "Type of impact: All (22)". It looks different from the quick views because it picks one type, while the quick views switch on and off | One list, one click to a kind |
| Add button | "Add new disaster record" | "Add impact record" in the page header, opens a dialog "Add impact record" with the question "Select the type of impact to add." | The choice decides which form opens. Same wording on the page, the button and the dialog |
| Filters | A "Filters" panel with event name, UUID, from and to date, record status, sector, sub-sector and the two quick views | Quick views and search by event name, Status and Organization in rows above the table. Active filters show as removable chips | Same pattern as Disaster events |
| Not compared | UUID search, date range, sector and sub-sector filters | Not included yet | Needs a decision on which filters each type of impact needs |
| Organization filter | Not in the Filters panel | A field "Search organization" that suggests matching organizations as you type. The first match is highlighted, so Enter picks it. Escape clears the text and closes the suggestions. Picking one adds a chip "Organization: name". "No organization matches." when nothing matches | Organizations are a closed list, so suggestions avoid typing errors. **Backend change**: the list of organizations to suggest, filtered on the server |
| Disaster event filter | "Disaster event name" in the Filters panel, free text | A field "Search disaster event" that suggests matching events as you type. The first match is highlighted, so Enter picks it. Picking one adds a chip "Disaster event: name". "No disaster event matches." when nothing matches | Events are a closed list. Free text re-filtered the list on every key press. Records with no event are found in the "Not linked" group, so location is no longer part of the search |
| Columns | Related event, status, UUID, created, updated | Status, disaster event, location, type of impact (only in All), period, UUID, actions. The actions column stays visible when the table scrolls sideways on tablets and larger screens. On phones the whole table scrolls | Location and period are what people look for. Created and updated dates are not shown. The recording organization is not a column, it is still a filter. The table was 1,519 px wide with nine columns and hid UUID and the actions |
| Period | None (created and updated dates) | Start and end date on one line, for example "30 Jul 2025 to 01 Aug 2025" | What people look for when they find a record |
| Disaster event column | Related event | The event name is a link that opens the disaster event, as the name does in the Disaster events list. "Not linked" when empty. Location is plain text. The record opens with the view button | The event is what people recognise |
| Header | "{total} disaster records in {instance}" | Page title plus the count. "Showing 6 of 22 damages records" when filters are on | Same pattern as Disaster events |
| Group by | None | "Group by" with None (default), Disaster event, Type of impact or Status. It sits on the right of the filter row, directly above the table it changes. The page remembers the last choice (in the prototype, in this browser only). **To be confirmed**, open question 3. Grouped, it stays one table with one column header. Each group starts with a shaded header row. Grouped by disaster event, that row has the event name (a link), the number of records and a count per type of impact, including the types with 0. Records with no event are in "Not linked to a disaster event", last. The grouped column is hidden inside each group | The new structure is one event with several records, so the list shows it that way. Same pattern as grouping in Linear, GitHub Projects and Notion. **Backend change**: counts per event and type, and paging by group |
| Paging | 25, 50 or 100 rows per page | Without grouping: the same. Grouped: all groups on one page | Paging by group is not designed. See topics to explore |
| Roles on the list | Not compared | Data collector and data validator: add, quick views, edit and delete on some records. Admin: everything. Data viewer: only published records, no add, no quick views, no Status filter or column, only the view button. **To be confirmed**, see open question 2 | Each role sees what it can act on |
| Pending my action | Not in the current list | Means something different per role, with a count on the button. Data collector: "Needs revision" in their organisation. Data validator: "Waiting for validation" in their organisation. Admin: both, in all organisations. **To be confirmed** | The same words give each role its own work |
| My records and Pending my action | Not in the current list | Toggle buttons on the same row as the type of impact, on the right. Not icons: there is no icon people would read as "Pending my action" | Both are ways to view the list, like the type of impact. Away from the filters they no longer blend in |
| Edit and delete | Not compared | Shown only where the role may use them. Admin: all records. Data collector: edit Draft and Needs revision, delete Draft, in their organisation. Data validator: the same, and edit Waiting for validation. Unavailable buttons leave an empty space so the columns stay in line. **To be confirmed** | Do not offer actions that fail |

## Add damages: changes from the current version

Compared with the current damages form in DELTA (`app/frontend/damages.tsx`, `app/drizzle/schema/damagesTable.ts`) and the current disaster record form (`app/frontend/disaster-record/form.tsx`). The Figma frames were used for the idea, not copied.

### Structure and navigation

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Steps | A disaster record form, then separate pages for damages, with one row per sector and asset | Four steps in one flow: Basic information, Observed damage (with attachments), Value, Review and save | One task from start to finish. **Backend change**: one request saves the record and all its observations |
| Stepper | None | Same stepper as Disaster events. On phones it shows "Step 3 of 4: Value (optional)" | Same pattern as Disaster events |
| Review | None | Review step with an Edit button per section and a Save or submit dialog | Same pattern as Disaster events |
| Save as draft | A button on the record form | A button on every step before the review | Same pattern as Disaster events |

### Step 1: Basic information

Three sections: Disaster event, Dates and source, Location. Shared by all types of impact record.

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Disaster event | "Linking parameter" with "No link" or "Disaster event", then a picker | A section at the top. A button "Select disaster event" opens a searchable list. Optional | Linking to the event is the main relationship in the new structure. The link stays optional, as today |
| Dates | Start date and end date with a level of detail | Same. Level of detail (full date, month and year, year only), no time | Same behaviour as today |
| Recording organization | "Recording institution", a text field, required | Shown under the page title on every step: "Recording organization: Red Cross Haiti" | It is set by the account, not typed, so it sits with the page information, not between the fields |
| Primary data source | Text, required | Text, required | Unchanged |
| Location | Spatial footprint, and geographic levels | Same two. Geographic levels use the same dialog as Disaster events | Same dialog everywhere |
| Fields not in the prototype | Other data sources, field assessment conducted, assessment methodologies, local warning and local instructions, validated by, checked by, data collector, legacy data, hazard | Not included | The Figma concept does not have them. Needs a decision, see open questions |
| Attachments | On the record form | Moved to the bottom of step 2 | No step just for attachments (decided with Anders, 2026-11-26) |

### Step 2: Observed damage

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Observations | One damages row per sector and asset, each on its own page | Cards on one page, "Add another observation", Remove with a confirmation when it has data | Several kinds of asset in one flow |
| Sector | Chosen before the damages form opens (the form receives the sector as a hidden value). Not checked: which levels the current picker allows | "Select sector" opens a dialog with the sector tree, as in Disaster events: the arrow on the left opens the levels below, and a radio button on every level chooses it. "Chosen: Livestock" shows in the footer. Done confirms, Cancel keeps the old choice. Search shows matches with the levels above them. The asset dialog works the same way, with asset categories as levels. Search finds all levels. The chosen sector shows its name with the levels above it underneath | Anders: any level must be selectable. Same dialog and field as Asset |
| Asset | Required. A dropdown of assets with an "Add asset" link that carries the sector. Not checked: how the server picks which assets to list | Required. "Select asset" appears once a sector is chosen and opens the same dialog as Sector: search, or browse by asset category. It lists only the assets linked to the chosen sector, a level above it or a level below it. When the sector changes to one the asset does not belong to, the asset is cleared. The chosen asset shows its name with the category underneath | One pattern for both pickers, so people learn it once. Each asset is linked to sectors in the database (sector_ids). **Backend change** if the server does not filter assets by sector in this way |
| Specific or multiple assets | None | No switch and no name field. One observation is one kind of asset with a number per damage level. A named asset, such as a bridge, can be written in the description | The Figma switch between "Specific asset" and "Multiple assets" stores the same data. The name would need a new field. Decided with Anders, 2026-11-24 |
| Unit | A unit list (count, area, length, volume, duration), chosen on each damages row | No unit field. The unit comes from the chosen asset, for example m² for a warehouse, and shows inside the count fields | The asset already decides how it is measured, and its replacement cost is per that unit. **Backend change**: a unit on each asset |
| Levels of damage | Two: partially damaged and totally destroyed | Two fields, inactive until an asset is chosen ("Select an asset first."), under the question "How many were damaged?" (or "How much was damaged?" for areas, lengths and volumes), with the unit inside each field. Help: "Enter the total for this asset. For example, if 50 tractors were partially damaged, enter 50 under Partially damaged. Fill in at least one." | One observation is one kind of asset with totals, not one observation per item. The Figma shows a third level, "substantial", which does not exist in the database. See open questions |
| Description | None on damages | Optional text per observation | In the Figma. **Backend change**: new field |
| Per-observation location, spatial footprint and attachments | Damages rows can have their own geography, footprint and attachments (the database has tables for damages geography and geometry, and an attachments field) | Not included. Location and attachments are on the record | Simpler. Needs a decision, see open questions |
| Links to disruptions and losses | None | Not included | Decided with Anders, 2026-11-24: start simple. The other types are not built, and how the links work is open (question 18). Records of the same disaster event are already connected through the event |

### Step 3: Value

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Observation and value | Units and costs are entered together | Units come over from step 2. Totally destroyed: the replacement cost per unit comes from the asset ("set on the asset") and the total is calculated. Partially damaged: the person enters an estimated repair cost per unit. Any level can use "Enter a different total" | Replacement costs are known per asset, repair costs vary with each case. Idea from Anders. **Backend change**: no cost on assets today |
| Costs not known | The cost columns can be empty in the database. Not compared: how the form and the server treat empty costs, and whether a record can say the costs are not known yet | "The costs are not available yet" checkbox. The record is saved with the physical damage only. The list has no value column | A data collector can observe damage before the value is known. **Backend change**: a way to mark "value not entered yet" |
| Unit cost | Repair or replacement cost per unit, with a currency per level | Repair: entered per unit. Replacement: from the asset when the record is in the asset currency (HTG in the prototype), otherwise entered. One currency for the whole record | Fewer fields. The same currency is written on every level |
| Total override | A checkbox "override" on the total, per level | A link "Enter a different total" (or "Enter the total instead"), and a link back to the cost per unit or the cost set on the asset | Same capability, clearer. Uses the existing override fields |
| Recovery cost | A recovery cost per unit and total, per level | Not included | Not in the Figma. Needs a decision |
| Disruption on damages | Duration, users and people affected, per level | Not included | Disruptions become their own type of impact |
| Totals | Total damage, total repair or replacement, total recovery | Total per observation, and a total damage with a USD equivalent | USD equivalent needs a rate. **Backend change**: where the rate comes from is not decided |

### Attachments (in step 2)

At the bottom of step 2, under the observations, so there is no step just for attachments (decided with Anders, 2026-11-26). Up to 10 MB per file, as in the current code (ContentRepeaterFileValidator.maxFileSize); a larger file is not added and an error names it. Photos, documents and files that support the damage record. Responses, assessments and official declarations are not on impact records: they belong to the disaster event, so they are entered once there (decided with Anders, 2026-11-25). The current disaster record form has attachments; it has no responses, assessments or declarations.

### Step 4: Review and save

Same as Disaster events, with the Save or submit dialog (validate, submit for validation, save as draft, and the validators screen). The toast reads "The damages record was submitted for validation. Record ID 3f9a2."

## Add losses: changes from the current version

Today losses are added on a disaster record, one form per sector, with a Public block and a Private block side by side. Figma: section "Losses" (4 steps, made with Figma Make). The Figma was checked against the code: "Related to" was misread as a link to an event or damage, and "Duration" (total = quantity x duration x cost) does not exist in the code. Both are left out. Sector and the public/private split are in the code but missing in the Figma; both are kept.

- Three steps: Basic information (same as the other types), Losses (with attachments at the bottom), Review and save.
- Step 2 holds one or more losses ("Add another loss").
- Each loss: sector (required, any level, same picker as damages); kind of loss (required, current typeNotAgriculture / typeAgriculture); what happened (required, current relatedToNotAgriculture / relatedToAgriculture, filtered by kind of loss); description (optional); who carried the loss: Public, Private or Both (required, new); then for each side: unit, amount, cost per unit, calculated total with "Enter a different total" (current publicUnit, publicUnits, publicCostUnit, publicCostTotal, publicCostTotalOverride, and the same for private).
- Only the side(s) chosen are shown. Today both blocks are always shown.
- Agriculture: if the sector is under Agriculture, the agriculture lists are used (current sectorIsAgriculture). Adds "Production losses" (production inputs, production outputs) and "Workers who lost their jobs permanently". The user does not see this rule.
- Money-only options ("Increase in expenditure", "Decrease in revenues", "Cost incurred but not assessed", and the two risk options): only one field per side, "Revenue lost" or "Extra cost", with help "The drop compared with a normal period, not the total revenue." / "The extra cost compared with a normal period." Saved as the total with the override on (publicCostTotal, publicCostTotalOverride = true). No unit or cost per unit.
- Each kind of loss has a short description in the list and under the field once chosen. **Draft, to be confirmed** by the programme side.
- Units for losses add Tonnes (t) and Kilograms (kg): production losses are usually in tonnes. **Backend change**: add weight units to the unit list.
- Choosing "Work days lost" sets the unit to Days; the "Workers..." and "People..." options set it to Number of units. The user can change it.
- Option wording lightly edited for plain English, keys unchanged. For example "Access difficulted" is now "Access made more difficult", "# of work days lost" is "Work days lost", "Infrastructure- temporary for service/production continuity" is "Temporary measures to keep services or production going". **To be confirmed** with the programme side.
- Units: the current unit list (count, days, hours, area, volume, length).
- One currency per loss. Today public and private each have their own currency. **To be confirmed**.
- Not in the prototype: the consultant's Losses Calculator (reference prices, scenarios, baseline data). It is a separate analysis tool that uses saved records, not part of data entry.

### Backend

- Same as the other types: basic information lives on the impact record.
- Several losses are saved in one go.
- "Who carried the loss" is not stored today: derive it from which side has values, or add a field (Joel).
- One currency per loss: save it to both publicCostUnitCurrency and privateCostUnitCurrency.

## Add human effects: changes from the current version

Today human effects are one large editable table on a disaster record: every combination of breakdowns is a row, and the poverty line is a dropdown in each row. It is one of the most criticised screens. The prototype follows Anders' Figma (section "Human effects", first take) for the structure, the client's technical guide for the age bands, and keeps the current data model where it can.

- Three steps: Basic information (same as the other types), Human effects (with attachments at the bottom), Review and save.
- Step 2: buttons to add an effect: Deaths, Injured or ill, Missing, Directly affected, Indirectly affected, Displaced. Deaths, Injured or ill and the two Affected have one entry each (the button is turned off once added). Missing and Displaced can have several entries.
- An entry is one situation:
  - Missing: "As of" date, required (current missing.as_of). One entry per date.
  - Displaced: Timing (pre-emptive, reactive), How long (first 10 days, 10-30, 30-90, more than 90 days, permanently relocated) and Assistance (assisted, not assisted), all required, plus "As of" (optional). One entry per combination (current displaced table: timing, duration, assisted, as_of).
  - Directly and indirectly affected are separate in the form; both are stored in the affected table (direct, indirect), as today.
- Total: "Total deaths" (the wording follows the effect). Left empty, it is the sum of the combinations (shown in grey in the field). Typed, the combinations may add up to less (the rest is saved as undetermined) but not more. "Number not known yet" for when the source reports people but no number (current presence flag with no total).
- Disaggregation (optional), as in Anders' Figma: the user ticks the sex and age groups the source uses (none ticked at first), and gets one row per combination, for example "Female, 0-14", with People and "Some, number not known". Ticking only sex (or only age) gives one row per sex (or age) group. "Sex not known" and "Age not known" can be ticked like any group, so "20 women, age not known" is Female, Age not known.
- Built from the spec "DELTA Human effects - entry spec" (Claude Docs, 1 December 2026): sex and age make the rows; everything else is an attribute of the people in a row, given per row or for the whole entry, never both.
- "My source gives these per sex and age group" (under Sex and Age): one tick box per attribute - With disability, Below the national poverty line, Below the international poverty line, and each disaggregation the country set up in Settings. The prototype has no country disaggregation (left out on purpose); each one would add a tick box here, "+ Add <name>" lines under the rows when ticked, and a list under "Additional breakdown (optional)" when not. Unavailable until a sex or age group is ticked. Ticked: entered in each row; not ticked: entered once for the whole entry, below the table. Switching asks first when figures would be cleared.
- Yes/no attributes per row are columns of the table. Several-value attributes per row are lines under the row: "+ Add type of disability" (with the With disability column, shown only in rows with a figure under With disability) and "+ Add <country disaggregation>": pick a value, enter a number, remove with X. A value can be picked once per row. Types in a row cannot add up to more than With disability in that row (empty counts as 0: "Enter how many in Female, 0-14 had a disability first.") and never more than People; a country disaggregation not more than People in that row. The entry cannot be saved while a row is over.
- Below the table, only what is not given per row: Disability for the whole entry (With disability, No disability, Disability not known as the rest, and Types of disability), Poverty for the whole entry (one field per line not given per row), and the country's disaggregations under "Additional breakdown (optional)".
- On save, per-row figures are added up into the entry (With disability, types, poverty, country values), so the overview and analytics read one shape. Attributes are never crossed with each other; the table says so.
- "Copy the setup from:" on a new entry copies the ticked groups and what is given per row from another entry (for example Missing from Deaths), not the figures.
- After the usability walkthrough (a separate agent acting as a data collector, 1 December 2026):
  - Ticking the first age group after sex figures are entered (or the other way round) no longer clears them: the figures move to Age not known (or Sex not known), which is ticked too, and a note with an example says so.
  - Hints under Sex and Age: tick Sex not known / Age not known only for people whose sex or age the source does not give.
  - "Add types" sits under each With disability field (unavailable until it has a number); the type lines show under the row with visible labels (Type of disability, People) and "Add another type of disability". A line without a type or a number blocks saving.
  - The tick boxes are headed "Does your source give these for each row?"; the sections below are "Disability, for everyone in this entry" and "Poverty, for everyone in this entry".
  - Wording: table columns "Group", "People", "Mentioned, no number" and "Of these, with a disability" (and "Of these, below the national / international poverty line"); "Not in a sex and age row"; "Use the same ticks as:". Headers are left-aligned with their fields; "Add types" is a plain link under the With disability field.
  - The overview and review show what was given per row under its combination (for example Female, 0-14: With disability 1, Physical: dwarfism 1).
  - Remove asks "Remove missing, as of 20 Nov 2026?" with Cancel and Remove; Remove is a text button.
  - The editor always opens right under the effect buttons, for adding and editing.
  - On phones the whole-entry tables are stacked blocks too.
- After the per-effect walkthroughs (one agent per effect, 1 December 2026):
  - Duplicates: a second Missing entry for the same date, or a second Displaced entry for the same situation, is not saved: "There is already an entry for ... Edit it instead."
  - A Missing date before the event start asks "Save a date before the event started?".
  - Missing entries are sorted by date, oldest first, and the newest column is marked "Latest". Displaced columns show "As of" when given.
  - Each effect shows its definition under its heading, in step 2 and in the review. Directly affected: people hurt themselves, or whose home, belongings or means of earning a living were damaged or destroyed, and who needed help because of it. Indirectly affected: people not harmed themselves, nor their property, but affected by knock-on effects.
  - Notes under the overview tables: Displaced columns are separate situations and are not added up; disability and poverty are counted separately.
  - Displaced "How long" is now "How long or outcome", with help for Permanently relocated.
  - "Number not known yet" keeps the typed total (the field is turned off); the total is cleared only on save.
  - Whole-entry disability and poverty are folded under "Disability and poverty, for everyone in this entry (optional)".
  - One error by the buttons when something is red: "Some figures need fixing. They are marked in red above." A column error shows only when that column is over.
  - Disability types for an entry given per row are shown once, under the rows.
  - On phones, an effect with more than one entry shows one table per entry (Missing newest first).
- By geographic level (optional), new: when two or more geographic levels are ticked in step 1, each entry gets "By geographic level (optional)" with one number per level (the lowest ticked levels only, for example the districts, not the province above them). People the source gives no geographic level for stay under "Geographic level not known" (the total minus the levels). The levels may add up to less than the total, not more: "More than the N people in this entry." Displaced and Missing are split per entry, since each entry is one situation or date. With one level ticked, the section is not shown: all figures belong to that level. The review and view tables show the levels under Total. Urban or rural is not asked. **Backend change**: see Backend.
- Sources that give sex and age separately ("20 women and 12 children"): the link "My source gives sex and age separately, for example 20 women and 12 children" switches the entry to two lists, Sex and Age, each checked on its own against the total (the total is then required). "Enter as sex and age rows instead" switches back. Switching asks first when per-row figures would be cleared, since per-row attributes need rows. Combination rows stay the default. **Deviation from the live system** (Anders, 1 December 2026): today every figure is a crossed row. **Backend change**: the marginal figures are stored as human_dsg rows with only sex or only age set, and a flag on the entry so they are not added up across the two lists.
- Unticking a group with figures, and switching an attribute between per row and whole entry, ask first, because figures are cleared.
- When the total is empty, "Sum of the combinations: 40" shows under the field.
- After saving, the overview and review tables show "Sex and age" with the combinations as entered ("Female, 0-14"), "Not in a sex and age row" for the rest of a typed total, then Disability and any additional breakdowns.
- Settings (not in this prototype): for the country's breakdowns the admin names the groups and a description; "Not specified" (the rest of the total) is added automatically and cannot be edited. **Backend change** to human_dsg_config.
- Sex: Female, Male, Other/non-binary (as in Anders' Figma; stored as o), Sex not known. Age: 0-14, 15-64, 65+, Age not known (Sendai brackets). "Sex not known" and "Age not known" are shown in plain language and stored as undetermined (Anders' Figma and the client's guide say Undetermined). **Backend change**: "Undetermined" for sex and age, "With disability" and "Disability not known" are new values (today sex m/f/o, age 0-14/15-64/65+, disability has 16 types and "no disability").
- **Backend change**: a not-known flag per group (today only per effect, in human_category_presence).
- Missing: "As of" is filled in with today and can be changed.
- After saving, each effect shows one table: a row per group, a column per entry (one per date for Missing, one per situation for Displaced), with Edit and Remove per column. Groups with no figures are hidden. The review shows the same tables.
- Poverty data model: the current data model stores poverty on the same human_dsg row as sex and age, so the poverty columns per row fit it; for the whole entry it is the row without sex and age. A person with every attribute crossed (for example a girl aged 0-14 with a disability below the international line) needs person-level data: left for the spreadsheet import later (topics to explore).
- "As of" dates before the start date in step 1 get a warning (not blocking). Later than the end date is allowed.
- "Import from spreadsheet" stays for large tables (current CSV import). The prototype shows the button only.
- "Injured" is labelled "Injured or ill", with the Sendai definition. **To be confirmed**.

### From the client's documents: left for later or left out

- Later: Washington Group disability set as an alternative, five-year age bands, mental health and psychosocial support, detailed displacement (IOM/IDMC: movements, stock, shelter, resolution), missing-to-dead transitions, reporting stage.
- Left out of data entry: Sendai indicator computation (rates, population, households), supersede or accumulate per submission, the 4-dimension matrix, sex and age required, typing CONFIRM to submit.

### Backend

- Same as the other types: basic information lives on the impact record.
- New sex and age values (Undetermined, Age undetermined).
- Saving an entry: each table cell with a value becomes a human_dsg row with its sex, age, disability and custom values, plus a row in the effect table; poverty figures are their own rows; the entry total is the row with no breakdown columns, copied to human_category_presence, as today. For Missing and Displaced, every row of an entry carries its as_of (and timing, duration, assisted).
- Several Missing entries: the current validation does not check totals for rows with dates; to be confirmed how the latest figure is picked for totals (Joel).

## Add non-economic losses: changes from the current version

Today non-economic losses are added on a disaster record: one category and one description per form, one loss per category per record.

- Three steps: Basic information (same as damages), Non-economic losses (with attachments at the bottom), Review and save. Based on the Figma (section "Non economic losses"), with these changes: one category tree (the current categories) instead of "Type" and "Losses type"; a required description per loss; several losses per record; no assessments step (assessments stay on the disaster event).
- Step 2 holds one or more losses. Each has a category (required) and a description (required). "Add another loss" adds one.
- Category uses the same tree picker as sector and asset. As today, only the lowest level can be chosen. The 49 categories are the current ones (categories table).
- One loss per category, as today (unique per record and category). A second loss with the same category shows: "Loss 1 already uses this category. Add this description to loss 1, or choose another category."
- No value: the current table has none.
- Attachments at the bottom of step 2, as in damages (the Figma has them in step 1). Up to 10 MB per file. The current table has no attachments: needs a backend change.
- The record has no value, so the list shows nothing for it in value-based views.

### Backend

- Same as damages: the basic information (event, dates, source, location) lives on the impact record, not on a separate disaster record.
- Several losses are saved in one go. Today each loss is saved on its own form.
- Attachments for non-economic loss records (new; the table has no attachments column today).
- Rule kept: one loss per record and category (unique constraint on disasterRecordId, categoryId).

## Add disruptions: changes from the current version

Today disruptions are added on a disaster record, one form per sector. Figma: section "Disruptions" (5 steps). The prototype keeps every field of the current table and fixes the issues found in the Figma review.

- Three steps: Basic information (same as the other types), Disruptions (with attachments at the bottom), Review and save.
- Step 2 holds one or more disruptions ("Add another disruption"), so power and water cut by the same flood is one record.
- Each disruption: sector (required, any level, same picker as damages), description (optional, current field "comment"), how long it lasted in days and hours (current durationDays, durationHours), people without the service (usersAffected), total people affected (peopleAffected), response: actions taken (responseOperation), cost and currency (responseCost, responseCurrency). All optional except sector, as today. Numbers accept whole numbers only, so they cannot be below 0 (rule in the current code).
- Duration rules (new; today days and hours are two unrelated numbers, both 0 or more, and the analytics read days only):
  1. Days: whole number, 0 or more.
  2. Hours: whole number, 0 to 23. More shows the error "Enter 23 hours or less. Put whole days under Days." **Backend change**: same check on save.
  3. Both empty: duration unknown.
  4. Only one filled: the other is saved as 0. Not shown to the user. **Backend change**.
  5. Total duration = days + hours / 24, used in analytics and totals (30 hours = 1.25 days). **Backend change**.
- New rule: a warning (not an error) when people without the service is higher than total people affected. The record can still be saved. Today there is no check. Depends on open question 33.
- Kept from the current code, missing in the Figma: response operation, cost and currency; comments.
- Left out of the Figma: assets (the disruptions table has no asset; a disruption is about a service, sector plus description covers it), "Local details" (subject and text, repeated; replaced by one description), Record UUID field (system-made), "Duration (time)" (now "Hours", as in the code).
- Disaster event is the first section of step 1, as in the other types (in the Figma it is last and optional; it is still optional).
- Labels in sentence case, no "&". Review and save marked required.
- Each card title shows the chosen sector, for example "Disruption 1: Water distribution" (same in damages and non-economic losses), so cards can be told apart.
- The warning is also shown on the review.

### Backend

- Same as the other types: basic information (event, dates, source, location, spatial footprint) lives on the impact record. Today the spatial footprint and geographic levels are stored per disruption (disruption_division, disruption_geom tables); in the prototype they are set once for the record. **To be confirmed** with Joel.
- Several disruptions are saved in one go. Today each is saved on its own form.
- Attachments: one set for the record. Today each disruption has its own attachments column.
- Sector: today it comes from the disaster record's sector list (sectorId in the URL); in the prototype it is picked on the disruption.

## Add several types in one go

- The Add dialog has a tick box per type of impact. With one ticked, that type's form opens as before.
- With several ticked, each type runs its own form one after the other. A line above the stepper says "Record 1 of 3: Damages" and so on.
- Basic information is carried over to the next type and can be changed there, for example a different area or dates.
- On each review except the last, the main button is "Next: <type>". On the last it is "Save or submit all", and "Save as draft" becomes "Save as drafts".
- "Back to <previous type>" on the first step returns to the previous type's form, with what was entered kept.
- Each type is saved as its own record with its own ID.

## View, edit and validate (all types)

### View record

- Fixed width of 1,080 px on large screens. A row of facts at the top (status, event, dates, location, recording organization) and a "Not given:" notice listing fields left empty.
- Overview: the map and a summary card of the same height. "View full map" opens a large window.
- "What was recorded": one card per item. For human effects, Deaths is full width with its chart, then three equal cards.
- On phones, tables become labelled blocks.

### Edit

- Edit opens the record's own form on the review step, so the person sees everything and jumps to the step to change.
- A draft has "Continue editing".
- A published record cannot be saved as a draft again.
- If the record belongs to another organization, the view says "Only <organization> can edit this record." and Edit is not shown.

### Validate or return for revision

- Validators and admins see "Validate" and "Return for revision" on records waiting for validation.
- Return for revision needs a note. The recording organization sees the note on the record and in the email. Status becomes "Needs revision".
- Emails for validation and return are not designed yet.

### History

- A quiet History section at the bottom of the view: who did what and when (saved as a draft, submitted, returned with the note, validated, edited).
- Hidden from data viewers.

## Spatial footprint (all types, and Disaster events)

Current code: a dialog with a Leaflet map and five drawing tools (polygon, line, circle, rectangle, markers), saved as GeoJSON (ContentRepeater mapper). Prototype changes, all frontend:

- Full-screen dialog instead of a modal. Top bar: title, place search, close. Map fills the screen. Bottom bar: hint, then title, Cancel and Add footprint once something is drawn.
- The map opens zoomed to the geographic levels chosen in step 1, or to the country if none. The prototype uses a small list of Haitian places; a real build uses the geographic levels in the database. **To be confirmed**: whether the geographic levels table has geometry or centre points to zoom to.
- Place search on the map (same place list in the prototype).
- Tools: "Draw area" and "Add point" visible; Line, Rectangle and Circle under "More shapes". Undo, Clear, Finish (while drawing a line or area).
- Hint on the map for each tool, for example "Click on the map to add corners. Click the first corner to finish."
- Title is asked after drawing, in the bottom bar. Error "Enter a title." if empty.
- Cancel or close after drawing asks "Discard this footprint?".
- New: "Upload file" for a GeoJSON file. **Backend/feature to be confirmed**: today there is no upload; KML is not supported in the prototype.
- Edit: each footprint row has an "Edit" button (as in the live system). It opens the same map with the shapes and title loaded; heading "Edit spatial footprint", button "Save changes". Cancel after a change asks "Discard your changes?".
- In the map, click a shape to select it: it shows dashed, with white handles. Drag a handle to move a corner (area, line, rectangle) or the whole point or circle. "Delete shape" removes only that shape. Shapes from an uploaded file can be deleted, not reshaped.
- The list row shows what was drawn, for example "Flooded area, Les Cayes / 1 area, 1 point".
- Accessibility: drawing needs a mouse or touch screen, as on any map. The map says so and points to Geographic levels, which is keyboard accessible. The footprint is optional.
- Map tiles in the prototype come from CARTO (OpenStreetMap data), because OpenStreetMap's own tile servers block files opened from a computer. The live system uses its own tile setup. Tiles need an internet connection.

## Attachments (all types)

- Each file shows its name once, with a file icon and a remove button. Below it, "Title (optional)", empty by default, with help "Shown instead of the file name." If no title is given, the file name is used. Before, the title was filled in with the file name, so the name was shown three times.
- Up to 10 MB per file, as in the current code.
- Review step: the heading shows the count, for example "Attachments (2)". Each file is listed as in the form: title (or file name), then file name, type and size in grey. No repeated "Attachments" label.

## Copy rules

Same rules as Disaster events: Add puts something into a list, Select picks from a list, Save stores. Selection dialogs end with Cancel or Done. Buttons start with a verb. Empty states end with "yet". UK English, no em-dashes. Exception: "Recording organization" keeps the US spelling, as in the rest of the prototypes.

## Backend

### Needs a backend change

- A record type on the disaster record (damages, losses, human effects, disruptions, non-economic losses). The list needs it as a filter and counts per type.
- One request that saves the record and all its observations together. Today each damages row is saved on its own page.
- Damages: a "description" per row.
- A way to show "value not entered yet" on a record (a flag or a derived state). The cost columns can already be empty in the database, but I did not check the server validation.
- Assets: a unit of measurement and a replacement cost per unit, with its currency. The asset table today has name, category, sectors and notes only (checked).
- An exchange rate to USD, stored with the record, and a source for it. I found none in the current code.
- Human effects by geographic level: a geographic level on each human effects figure, with the rest stored as not known. The human_dsg table has no location column today (checked on dev); the levels themselves come from the record's spatial footprint.

- Counts per type of impact for each disaster event, and paging by group, for "Group by".
- The list of disaster events to suggest in the event filter, searched on the server.
- Remembering each person's last "Group by" (and sort) across visits, if open question 3 is agreed.
- "Pending my action" and "My records" per role, filtered on the server. Data viewers only receive published records.
- The edit and delete rules per role and status must be enforced on the server, not only by hiding the buttons.
- Several types in one go: each type saved as its own record; the shared basic information copied, not linked.
- Return for revision: a required note stored with the status change and sent in the email.
- History per record (audit log) with the note for returns; not returned to data viewers.
- A published record cannot go back to draft.
- Edit only by the recording organization (and admins), checked on the server.

### Front end only

- Filter row with counts, the type dialog, the observation cards, the sector and asset dialogs, "Enter the total instead".
- One currency per record in the form (the database can still store a currency per level).

### Rules to keep in mind

- Save and submit rules are the same as for Disaster events: draft for everyone, submit for validation for data collectors, validators and admins, validate for admins only, data collectors see only validators in their own organisation (the server must enforce it).
- At least one level (partially damaged or totally destroyed) must have units above zero in each observation.
- Primary data source is required. Sector and asset are required in each observation.
- The end date cannot be before the start date. Not enforced today for events either.

### Not backend

- Names, status labels, copy and layout.

## Checks

- Walked through list, type dialog and all four steps, including errors on steps 1 and 2, in a browser.
- axe-core: no violations on the list, the type dialog, the four steps, the event, sector and asset dialogs and the response form at 375, 768 and 1440 pixels.
- No horizontal page scroll at 375, 768 and 1440 pixels.
- The table fits its card at 1440 pixels in all views. At 768 pixels it scrolls sideways inside the card and the actions column stays visible. At 375 pixels the whole table scrolls.
- axe-core: no violations on the list with the organization suggestions open and with the type dropdown open on phones.

## Open questions

Questions to the programme department and the business owner are kept outside this repo. Items marked **To be confirmed** wait on them. `topics-to-explore.md` has topics to take one at a time.

## Source code

The source for this page was rebuilt on 7 December 2026 from the published index.html, after the working files were lost. The rebuilt page matches the published one screen for screen. The code is split into files per screen (list, each form, record view, settings). Many names inside the code were generated during the rebuild rather than chosen, so they are less readable than hand-written code. They get proper names when a screen is next changed. The styles are the compiled stylesheet; new styles go in a separate file.
