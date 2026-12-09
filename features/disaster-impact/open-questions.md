# Disaster impact: open questions for the programme department

Questions that came up while designing Disaster impact (the list, Add damages, Add non-economic losses and Add disruptions). Most need an answer from the programme side. Questions Joel can answer from the code are marked "Joel". Each question says what we do in the prototype for now.

## General

### 1. Is "Disaster impact" the final name?

For now the prototype uses "Disaster impact" for the page and "Type of impact" for the filter, the column and the Add dialog.

To decide:
- Are both names final?

### 2. Who can add which type of impact, and what can each role do in the list?

The roles are data collector, data validator, admin and data viewer. For now the prototype assumes:
- A data viewer sees only published records.
- Data collectors and validators edit Draft and Needs revision records in their own organization, and delete only drafts.
- Validators also edit records waiting for validation.
- Admins edit and delete everything.
- All roles can add all types of impact.

To decide:
- Is that right?
- Can a data validator use "Validate" in the Save or submit dialog? Today only admins can (Joel). If validators can, the Disaster events ticket changes too.

### 3. Does the list remember how it was shown?

For now the list opens with no grouping the first time, and then remembers each person's last "Group by". Filters are not remembered, so nobody opens the page with records hidden by an old filter.

To decide:
- Is that the rule? Should it also be remembered across devices?

### 4. Link to the disaster event

Data is often collected before the disaster event exists, so the link is optional. When no event matches, the picker says "No event matches. You can save without one and link it later."

To decide:
- Can a record stay unlinked for ever, or should someone be reminded?
- Can one record belong to more than one event?

### 5. Event totals

To decide:
- How does an event add up its impact records?
- How are damages and losses kept apart so nothing is counted twice?
- What happens when records use different currencies?

### 6. Existing records (Joel and programme)

Today one disaster record holds all types of impact. In the prototype each type is its own record.

To decide:
- How are today's records split into one record per type?

### 7. Spatial footprint

For now the map opens at the geographic levels chosen in step 1, and there is a new "Upload file" option for GeoJSON files.

To decide:
- Does the geographic levels table have coordinates to zoom to? (Joel)
- Is file upload wanted? Which formats (GeoJSON, KML, shapefile)?

## Damages

### 8. Can a damages record be submitted with no value?

For now yes: a data collector can record damage before the costs are known. The record shows "Not entered yet".

To decide:
- Who adds the value later?
- Can a validator validate a record without a value?

### 9. Is there a third damage level, "substantial"?

The Figma shows partial, substantial and total in one step, but only two in another. The database has two (partially damaged, totally destroyed). For now the prototype has two.

### 10. Recovery cost

The current damages record has a recovery cost. The Figma does not. For now the prototype leaves it out.

To decide:
- Keep it? If yes, as an optional field in the Value step.

### 11. Replacement costs on assets

For now the replacement cost per unit comes from the asset. If the asset has no cost, or the record uses another currency, the user enters it.

To decide:
- Who sets and updates asset costs, in which currency, and how often?
- How do we handle prices that change over time? Proposal: an asset cost with the year it applies from.

### 12. Exchange rate to US dollars

For now the prototype has an editable rate with a sample value.

To decide:
- Where does the rate come from, which date does it use, and who can change it?

### 13. Fields in the current record that are not in the Figma

Other data sources, field assessment conducted, assessment methodologies, local warning and local instructions, validated by, checked by, data collector, legacy data, hazard. For now the prototype leaves them out.

To decide:
- Were they dropped on purpose?

### 14. Location per observation

Today each damages row can have its own location, spatial footprint and attachments. For now the prototype has one location and one set of attachments per record.

To decide:
- Is one location per record enough?

### 15. Disruption fields on damages (Joel and programme)

The current damages record holds duration, users affected and people affected. For now the prototype leaves them out, because disruptions are now their own type.

To decide:
- What happens to the existing data?

### 16. Sector level

For now people can pick any level of the sector tree, as today.

To decide:
- Should it be limited to the lowest level?

### 17. Long sector names

Some sector names are very long, for example "Short-term accommodation in hotels, resort hotels, suite/apartment hotels, motels, motor hotels, guest houses, pensions, bed-and-breakfast units, visitor flats and bungalows, time-share units, holiday homes, chalets, housekeeping cottages and cabins, and youth hostel and mountain refuges". They fill card titles, the review and lists. The prototype cuts them off in titles and shows them in full elsewhere.

To decide:
- Can the sector list have short names, with the long text kept as a description?

### 18. Links between types of impact

The Figma lets a damage observation link to disruptions and losses. For now the prototype leaves this out.

To decide:
- Is it needed? Per observation or per record?

## Losses

### 19. Wording of the kinds of loss

The prototype rewords the current options in plain English, for example "Access difficulted" becomes "Access made more difficult" and "# of work days lost" becomes "Work days lost".

Each kind of loss also has a short description (draft):
- Temporary measures to keep services or production going: extra costs or lost income from temporary solutions that keep a service or business running, for example a generator or a temporary bridge.
- Production losses (agriculture only): lost harvest, livestock or catch, and lost inputs such as seed or feed.
- Production, service delivery and access to goods and services: lost sales, lower output or higher running costs of businesses and services.
- Governance and decision-making: extra costs or lost income of government bodies, or government work held up.
- Risks and vulnerabilities: costs to reduce new risks after the disaster, or lost income from protection such as insurance.
- Employment and livelihoods: work days, jobs and livelihoods lost.
- Other losses: losses that fit none of the above.

"Decrease in revenues" appears under five kinds. A collector entering a company's lost revenue does not know which kind to choose without these descriptions.

To decide:
- Is the new wording right?
- Are the descriptions right?

### 20. One currency per loss

Today public and private each have their own currency. The prototype has one currency per loss.

To decide:
- Is one currency enough?

### 21. Agriculture details

The consultant's documents (with Iria's comments) say agricultural losses need inputs, stocks and outputs, annual versus perennial crops, and yield. Today only "Production inputs" and "Production outputs" exist.

To decide:
- Are more agriculture fields needed in the form, or only in the Losses Calculator?

## Human effects

### 22. "Injured or ill"

The prototype labels "Injured" as "Injured or ill", with the Sendai definition: people with a new or worse physical or mental harm, trauma or illness caused by the disaster.

To decide:
- Is that the label and definition we use?

### 23. Undetermined sex and age

The prototype adds "Undetermined" for sex and "Age undetermined" for age, so a figure can be entered when only one of them is known. Today these values do not exist.

To decide:
- Confirm both values (programme), and how existing data maps to them (Joel).

### 24. Several Missing entries

Missing can have one entry per date. Which figure counts for the event totals: the latest date?

### 25. Which of the client's additions do we need, and when?

Washington Group disability set, five-year age bands, mental health and psychosocial support, detailed displacement (IOM/IDMC), missing-to-dead transitions, reporting stage. None is in the data model today.

To decide:
- Which are needed for the first version, and which later?

### 26. Dates in step 1 and dates in the entries

Step 1 has a start and end date for the record. Missing and Displaced entries have an "As of" date. For now the prototype warns (but does not block) when an "As of" date is before the start date, and allows dates after the end date.

To decide:
- Is that the rule?

### 27. Poverty: is per entry enough?

The prototype asks poverty per entry (for example for the deaths), and optionally per sex and age combination. It cannot say that the same people had a disability and were below the poverty line.

To decide:
- Do real sources (situation reports, assessments) break poverty down by sex, age or disability? An example from the client would settle it.
- Is person-level detail (every attribute crossed) needed? If yes, it comes through spreadsheet import, not the form.

### 28. "Some, number not known" for the per-row attributes

People in a row can be ticked "Some, number not known". The per-row columns (With disability, the poverty lines) cannot. For now the prototype leaves them out.

To decide:
- Is it needed, for example "some of the girls had a disability, number not known"?

### 29. Sex and age given separately

Some sources give "20 women and 12 children" with no crossing. The prototype offers two lists for this (Sex and Age), each checked against the total, with combination rows as the default.

To decide (Joel):
- How analytics should read an entry with separate lists, so the two lists are never added up.

### 30. "How long or outcome" for displaced people

The current list mixes time (first 10 days, 10-30, 30-90, more than 90 days) with an outcome (permanently relocated). The prototype keeps the list and names the field "How long or outcome".

To decide (programme):
- Should the outcome be its own field?

### 31. Injured or ill "with a disability"

For injured or ill people it is not clear whether "with a disability" means a disability they already had, or one caused by the disaster.

To decide (programme):
- Which one is meant, and should the label say so?

## Non-economic losses

### 32. Can a top-level category be chosen?

Today only the lowest level can, for example "Sacred sites" but not "Meaningful Places". The prototype keeps that.

## Disruptions

### 33. "Number of users affected" and "Number of people affected"

These are the two fields in the current system. In the prototype they are labelled "People without the service" (help: "For example, people left without water.") and "Total people affected" (help: "Everyone affected, including the people without the service."). This is the designer's interpretation, not an official definition. The prototype warns (but does not block) when people without the service is higher than total people affected.

To decide:
- What is the official definition of each field?
- Is the warning right?

### 34. Duration rules (Joel and programme)

Today days and hours are two separate numbers, and the analytics use days only. For now the prototype uses these rules:
- Days: a whole number, 0 or more.
- Hours: 0 to 23.
- If only one is filled, the other is saved as 0.
- Total duration = days + hours / 24, used in analytics.

To decide:
- Are these rules right?

### 35. Location per disruption or per record?

Today the spatial footprint and geographic levels are stored per disruption. For now the prototype sets them once for the record, like the other types.

To decide:
- Is one location per record enough?

## Note on questions 36 to 38

Questions 36 to 38 were added between 3 and 5 December (about the record view, editing and validation) and were lost with the working files. Their wording could not be recovered. They will be written again when those screens are next reviewed.

### 39. Figures by geographic level (human effects) - done 8 December 2026

Agreed in issue #786: figures are entered per area, not repeated or split across areas. The prototype does not do this yet (location breakdowns were removed on 30 November). Proposed: District as a breakdown under each effect, like Sex and Age, with the rest as "District not known". To be designed next.

Done: "By geographic level (optional)" per entry, shown when two or more geographic levels are ticked in step 1, with "Geographic level not known" as the rest. See the README, Add human effects.
