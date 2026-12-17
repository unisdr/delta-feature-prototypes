# Disaster events (list and add event)

Prototype of the Disaster events list in DELTA (Data, Disaster events). Built with the DELTA design system (React Aria + Tailwind), version 0.7.2. The list and the Add event flow (four steps) are built. Edit event and view event are not part of this prototype yet.

Live preview: https://unisdr.github.io/delta-feature-prototypes/features/disaster-events/

## Purpose

Let people find a disaster event, see its status and open, edit or delete it. Let a data officer record a new disaster event in four steps, link it to the events it relates to and the records that belong to it, and save, submit or validate it.

## Scope

- List with search by event name, quick views, filters and chips for the active filters.
- Sorting, pagination, copy UUID, view, edit and delete (with confirmation).
- Add event: four steps (Basic information, Linked records and events, Additional details, Review), with Back and Next, a review step with Edit buttons, and a Save or submit dialog (validate, submit for validation, save as draft).

## Not in scope

- Edit event and view event. Edit will reuse the Add event form, with the same changes.
- Real data. All events, records, validators and hazards are example data.
- Saving. The form shows a confirmation and the new event ID, but nothing is stored.
- User roles. The prototype shows the admin variant of the Save or submit dialog.
- Which users can see the edit and delete buttons (see below).

## Changes from the current version

Compared with the current Disaster events list in DELTA.

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Quick views | Two checkboxes: "View my records" and "Pending my action". Both can be on at once | Two separate toggle buttons on their own row above search and filters, with a check when on. Both can be on at once | No change in behaviour. Neither on shows all events |
| Filters | A "Filters" panel that expands, with hazard type, cluster, specific hazard, record status and event start dates | Search by event name, Status, Hazard and Organization in one row. Active filters show as removable chips with Clear all | Fewer fields on screen, the active filters are always visible |
| Hazard filter | Three dropdowns (type, cluster, specific hazard) and a text field "Enter hazard name or HIPS code" | One Hazard button with a panel: type list, cluster list and a search field for the specific hazard. Choosing only a type or a cluster includes every hazard under it. The search finds hazards by name; the real page keeps the HIPS code search it has today | Same three levels, in one place |
| Recording organization | Search field in the main bar | Search field in the same row as the other filters | Same filter, no panel to open |
| Event start dates | "Event start from" and "Event start to" fields. They are not connected to anything: they are not sent to the server and do not filter the list | Not included | Removed because they do nothing today |
| Status legend | "Status legend" section above the table | Dot plus text in the status column, no legend | The text carries the meaning |
| Header | "Disaster event data management" and "{total} disaster events in {instance}" | Page title "Disaster events". The count reads "Showing 7 of 34 disaster events" when filters are on. The button "Add new event" is now "Add event" and sits in the page header, top right beside the title, like the add button on the other list pages | Same page title pattern as the other settings screens. The count tells you what you are looking at |
| Status filter | "Record status" dropdown inside the Filters panel | "Status" dropdown in the main row, shows "Status: Validated" when set | Same filter, one click less |
| Linked records | A link to the linked records, also when the number is 0 | A link only when the number is above 0, plain 0 otherwise | A zero has nothing to open. Front end only |
| Event name | Plain text. The view button (eye icon) opens the event | The event name is a link to the event. The view button stays | The name is what people look for. Front end only |
| Empty result | "No disaster events found" | "No disaster events match these filters" with a Clear all filters button. The pagination is hidden when there are no results | One count, no "0-0 of 0" |
| Sort arrows | Sort icon on every sortable column | Arrow on the sorted column, and on the others when you hover or focus the header | Less visual noise |
| Sorting | Several columns can be sorted at once, on the rows of the current page only | Click a column header to sort one column. Sorting applies to the whole list | Sorting only the visible page gives a misleading order |
| Rows per page | 20, 50, 100. Default 20 | 25, 50, 100. Default 25 | Design system standard for tables |
| Delete confirmation | "Are you sure you want to delete this record?" and "This data cannot be recovered after being deleted." Buttons "Do not delete" and "Delete permanently" | "Delete disaster event", then "[Name] will be deleted. This cannot be undone." Buttons Cancel and "Delete event" | Names the event being deleted |
| Closing dialogs | Same (the dialog does not close on outside click) | Same. A dialog closes only with Cancel, the close button or Escape | Design system rule (DESIGN.md, Dialog dismiss) |
| Action buttons | Edit and delete are hidden depending on the status of the event and the role of the user | All three buttons are shown on every row | The prototype has no roles. The real page keeps today's rules |

The columns (status, name, recording organization, UUID, event start date, linked records) and the copy UUID, view, edit and delete actions exist in both versions.

## Add event: changes from the current version

Compared with the current Add disaster event form (rows say "Not compared" where the current page was not checked) (`app/routes/$lang+/disaster-event+/edit.$id.tsx`, shared by add and edit). Where a row says "Backend", see the Backend section below.

### Structure and navigation

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Steps | PrimeReact stepper with four panels: Basic information, Linked records and events, Additional details, Review. The step headers can be clicked | Same four steps, with the step status (Required, Optional, Optional, Required). The stepper is an indicator only. People move with Back and Next | Back and Next keep the order of the work and the validation in one place |
| Event attachments | At the end of step 1 | Event-level attachments are in step 3, under Additional details | Step 1 only holds what is needed to create the event |
| Edit from the review | Click a step header | Each block on the review has an Edit button. After editing, a primary button "Back to review" appears next to Next | Fixing one value should not mean going through all steps again |
| Leaving the form | Cancel opens "Are you sure you want to exit?" with "If you leave this page, your work will not be saved." and a Save as draft option | Cancel opens "Discard this event?" with Keep editing, Save as draft and Discard and exit. The body says "Your changes are lost unless you save them as a draft." | Same behaviour. The title and the button names say what each button does |
| Unsaved inline form | Not applicable (dialogs) | Back, Next and Save as draft are blocked while an inline form in step 3 is open. A message says "Save or cancel this form before you continue." | Prevents silently losing a half-filled response, assessment or declaration |
| Footer buttons | Back and Next | Cancel on the left. On the right: Save as draft (steps 1 to 3), Back, Next. Step 4 has "Save or submit" | Save as draft is available without finishing |

### Step 1: Basic information

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Validation | Only the national name is required in the front end. Date checks only on dates | Same: only National name is required. Errors are shown under the field and the first error field gets focus | Same rule, better error handling |
| Dates | Text and date fields in the locale of the browser | Dates are written yyyy-mm-dd (en-CA). Each date has a level of detail: full date, month and year, or year only. Full dates can have an optional time, entered in a segmented 24-hour field (hours and minutes, digits only) with the help text "24-hour, for example 14:30". A time cannot be typed as free text. Messages: "Select a month.", "Enter a year.", "Enter a full date to add a time.", "Enter a start date when the end date has a value." | Old events often only have a month or a year |
| End before start | Checked | Checked when both dates have the same level of detail: "The end date cannot be before the start date." | Dates of different detail cannot be compared safely |
| Recording organization | Not shown | Shown as read-only text | Tells the user which organisation will own the event |
| Hazard | Type, cluster and specific hazard | Type and cluster pickers, plus a search field for the specific hazard that narrows to the chosen type and cluster. Once a type or cluster is picked, a clear button (X) next to the arrow removes it; clearing the type also clears the cluster and specific hazard | Same three levels, quicker to find a specific hazard. Without a clear button a wrong pick could only be swapped, not removed |
| Geographic levels | Opens an affected areas modal | Dialog with a tree and an indeterminate state for partly selected parents | Same data. Parents show when only some children are chosen |
| Spatial footprint | Opens a spatial footprint modal | Dialog that stands in for the mapping tool | The mapping tool is not part of the prototype. Keep the current tool |

### Step 2: Linked records and events

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Four lists | Four lists, each with its own modal: "Triggering (causal) hazardous events", "Triggering (causal) disaster events", "Triggered (subsequent) hazardous events", "Triggered (subsequent) disaster events" | Two groups with plain labels: "Caused by" and "Led to". Each group has one "Add events" button. It opens one dialog with two tabs, "Hazardous events" and "Disaster events", each with a count of what is chosen. The chosen events show on the page grouped under "Hazardous events" and "Disaster events" | The user thinks in cause and effect and in two kinds of event, not in four lists. Maps onto the same four lists. No backend change |
| Picking an event | Modal selector | Multi-select list with search in each tab and a footer "Add selected (n)". The search is per tab: "Search by hazard or ID" and "Search by name or ID". Each option shows enough to tell events apart: for a hazardous event the hazard, short ID, type and cluster, and date. For a disaster event the name, short ID, type and cluster, and date. The dialog does not close on outside click | Hazardous events have no name. See open question 1. The two kinds have different rows and searches, so each has its own tab |
| Short ID | Not shown | The first 5 characters of the UUID (for example 7d043) | Enough to tell events apart. Copy in the list copies the full UUID |
| Disaster records | Opens a linked disaster records modal | Same data. Picker is a placeholder | The picker design is parked. See open question 3 |
| Order | Order of selection | Chosen events are sorted by date, most recent first, in step 2 and in the review | One rule everywhere, not random order |

### Step 3: Additional details

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Responses, Assessments, Official declarations | Added in dialogs | Each group has an Add button. The form opens inline as a card in the page. Edit reopens the same card. Save "Save response", "Save assessment", "Save declaration" or "Save changes" | Dialogs inside a four-step form are heavy. Inline keeps the context |
| Required fields | Type for response and assessment, date for declaration (checked on save) | Same. Messages: "Select a type." and "Enter the date of the declaration." The first invalid control gets focus | Same rule |
| Response types | Early action, Response operation | Same | Taken from the system |
| Assessment types | Rapid or preliminary assessment, Post-disaster assessment, Other assessment | Same | Taken from the system |
| Declaration statuses | Declared / In force, Extended, Modified, Lifted / Revoked, Expired, Annulled / Invalidated | Same | Taken from the system |
| Sectors | Tree in a dropdown, 4 levels, 367 rows | Inline tree with search, expand and collapse, tags for the chosen sectors. Choosing a parent chooses everything below it (indeterminate state for partial) | A tree inside a modal or dropdown is hard to use. Same data. Backend: parent-most selection is stored as today |
| Attachments | Per item and at the end of step 1 | Per item, and event-level attachments here | See Structure |
| Intro line | A line describing the step | Removed | The section titles say enough |

### Step 4: Review

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Content | Read-only summary | Basic information, Linked records and events, Additional details. Each block has an Edit button. Only filled rows show. Empty items show "Nothing added." | Shorter review |
| Linked items | Names in a list | Grouped under "Hazardous events (n)" and "Disaster events (n)", sorted by date with the most recent first. Each item is a row in a bordered list, the same as in step 2: the name, then the short ID, type and cluster, and date on a second line. Disaster records use the same rows. On narrow screens the label sits above the value | Users could not tell hazardous from disaster events, and one line of text per item was hard to scan |

### Save or submit dialog

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Option order | Save as draft first and selected | Validate (admin only), Submit for validation, Save as draft. The first option is selected: admin gets Validate, everyone else Submit for validation | At the final step people usually want to send the record on. The most common action comes first |
| Validate | Admin only (role check) | Same rule. A checkbox "Publish to UNDRR instance" sits inside the option. The prototype shows the admin variant | Prototype has no roles. Backend keeps today's role check |
| Validator picker | PrimeReact multi-select with name only, all validators loaded, inside the dialog | The dialog stays short. Choosing "Submit for validation" shows the chosen names and a "Choose validators" button. The button opens a second screen in the same dialog (Back arrow, wider, title "Choose validators") with a full-width search by name, email or organisation, a switch "Only validators in {organisation}" (on by default), rows with initials, name, email and organisation and a tick, recently used first, results capped at 8 with a count line, and the chosen validators as chips. The button "Use 2 validators" returns to the first screen. Submit is disabled until one validator is chosen | The inline list was cramped (3 rows visible) and people were hard to tell apart. See Backend and open question 11 |
| Unselected options | Show all fields | Show the title only | Less noise |
| After saving | Not compared | A confirmation toast with the new event ID: "{name}: {action} done. Event ID {first 5 characters}." | Gives the user the ID to refer to |

## Copy rules

Labels and messages in the Add event flow follow one set of rules, so the developer and the translators do not have to guess.

- **Add** puts something into a list ("Add events", "Add response", "Add files"). **Select** picks from an existing list ("Select hazard type", "Select geographic levels", "Select validators", error "Select a type."). **Save** stores ("Save response", "Save changes", "Save as draft"). Do not use "Choose" or "Apply" for the same job.
- Selection screens (linked events, disaster records, geographic levels, validators) end with **Done**, because the page shows the result.
- Buttons start with a verb. The final dialog button says what will happen: "Validate", "Validate and publish", "Submit for validation", "Save as draft".
- Empty states end with "yet": "No events added yet.", "No records added yet.", "No responses recorded yet."
- The save toast says what happened, in plain words: "{name} was saved as a draft. Event ID 7d043.", "was submitted for validation", "was validated", "was validated and published".
- Sentence case everywhere, UK English in the prototype. The system field "Recording organization" keeps its current spelling (see open question 12).

Changes from the current version in the copy: "Choose validators" became "Select validators"; the save dialog title is "Save or submit this event"; the "Validate" option says "Mark the event as validated now, without sending it to a validator."; the "Publish to UNDRR instance" checkbox says "Also publish to the UNDRR instance"; the confirmation toast no longer says "done".

## Backend

The list needs one change (sorting). The Add event flow needs the changes below. Items marked "Front end only" need no server work. Every statement about the current system was checked in the code, in `PreventionWeb/delta`.

### Needs a backend change

1. **Date order against linked events (business rule, not enforced today).** A disaster event must not start before an event that caused it, and an event it led to must not start before it. The server has no date check for linked events today. Add one on save in the shared create and edit route. Where the dates have different levels of detail (year, month, full date), compare at the coarser level. The prototype does not block, and the intended behaviour is a warning with the conflicting events named, so the user can fix the dates. Whether the server rejects or only warns is for the programme department (open question 4).
2. **Same event as both cause and effect.** The server already rejects cycles: a triggering event that is the event itself or one of its descendants, and a triggered event that is the event itself or one of its ancestors (`disaster_event.cycle_triggering_not_allowed`, `disaster_event.cycle_triggered_not_allowed`, with a "Conflicting events:" list). Cycle checks run against the saved graph. Choosing the same event in both lists in one save was not tested. Add an explicit check on the submitted lists, and show the same message in the front end.
3. **Searching linked events on the server.** Each tab searches its own kind, so it is two queries, one per tab, loaded when the tab opens. `getLinkedHazardousData` and the option queries load all options up front. With many events this is slow and the picker cannot scale. Use a server-side search with a limit and paging. `getLinkableOptionsData` already accepts a `keyword`.
4. **Searching validators on the server.** The current list of validators is loaded in full. The picker needs a search by name, email and organisation, an organisation filter and a limit (8 shown, with a total count). **Data collectors can only send to validators in their own organisation. The server must enforce this and return only those validators for them**, not rely on the switch. Whether data validators and admins may choose validators from other organisations is not confirmed (open question 11). The prototype keeps the switch for everyone.
5. **Recently used validators.** Needs a per-user history of the validators the user submitted to (the last few). If it is too much for the first release, remove the group.
6. **Sorting the list.** See the list section above.

### Front end only

- Step order, Back and Next, Back to review, discard dialog, inline forms, review sorting and grouping, event ID toast.
- Mapping the two groups (Caused by, Led to) and the two tabs (Hazardous events, Disaster events) onto the four existing lists. The data sent is the same.
- Date levels of detail and the optional time. The stored values do not change, only how the user enters them. The time is always a valid HH:MM value. Check how the server stores the time and which time zone it assumes (open question 10). Check that the server accepts year-only and month-only values as today.
- Sector tree and "parent selects all below". The same parent-most selection is stored.
- Short ID: show the first 5 characters of the UUID. Copy keeps the full UUID.

### Rules to keep in mind

- **Causal events do not bring their hazards.** A linked causal event (hazardous or disaster) does not add its hazards to the disaster event. Linked causal events are compound events that caused the disaster event (answer from the developer). Do not inherit or match hazards between linked events, and do not validate that they match.
- **Hazardous events have no name.** They are identified by hazard type, cluster, specific hazard and the UUID (short ID). See open question 1.
- **Disaster events have a name.** The national name is the only required field.
- **Legacy hazardous event field.** The current form posts `hazardousEventId = triggeredHazardousEventTarget[0]?.id`, the first item in the "triggered hazardous events" list, and the same legacy column is shown first in that list. The direction is unclear. Keep the current behaviour until the programme department confirms what the legacy column means (open question 6). Do not move it.
- **Roles.** Draft: everyone. Submit for validation: data collector, data validator and admin. Validate: admin only. The prototype does not enforce roles.
- **Lists load everything today.** Do not copy that into new queries.

### Data from the system

Response types, assessment types, declaration statuses and the sector tree come from the current system (`losses_enums.ts`, `detailTypeTranslation.ts`, migrations for sectors and declaration statuses). The live list in the database was not checked, and later migrations may add values.

### Not backend

- Quick views, hazard filter, organization and status use the same filters the list query reads today (`viewMyRecords`, `pendingMyAction`, `hazardType`, `hazardCluster`, `specificHazard`, `recordingOrganization`, `recordStatus`, `disasterEventName`). The hazard filter picks a type and a cluster, and searches specific hazards.
- Rows per page: the server reads `pageSize` from the address and accepts any number, so 25 needs no change. Not tested in a running system.

## Checks

- Automatic accessibility check (axe-core, WCAG 2.0, 2.1 and 2.2 A and AA rules): no problems found.
- Add event: the four steps, the review, the Save or submit dialog and the validator picker pass the automatic accessibility check (axe-core, no problems found). The prototype is light mode only. Dark mode is not checked.

## Open questions

Questions for the programme department are kept outside this repo. The longer working list, one topic per section, is in `topics-to-explore.md`. Those that change the build:

- How a hazardous event is identified (question 1).
- Whether a disaster event can be linked to a hazardous event that has not happened yet (question 2).
- The disaster records picker (question 3).
- What the server does when the dates do not fit the linked events (question 4).
- Whether one or all validators must approve (question 5).
- Which roles can send to validators in other organisations (question 11).
