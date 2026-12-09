---
feature: disaster-events
status: prototype
owner: design
---

## Design decisions

- Quick views are two toggles that can be combined, as today. Neither on shows all events.
- The two quick views sit on their own row above, because they are actions for the user and not properties of an event. Search, Status, Hazard and Organization sit in one row. Add event is in the page header, top right, like the other list pages. Only Hazard opens a panel. Active filters show as chips.
- The hazard filter is a type list, a cluster list and a search field for the specific hazard, in one panel.
- Delete opens a dialog over the list and names the event.
- Add event is a four-step form: Basic information (required), Linked records and events (optional), Additional details (optional), Review (required). Only the national name is required, as today.
- Linking is described as cause and effect ("Caused by", "Led to"). One "Add events" button per group opens a dialog with a tab for each kind (Hazardous events, Disaster events), with a count on each tab. It maps onto the four existing lists, so the data does not change. Tabs were chosen over an Add menu (one step fewer, selections visible across kinds) and over one mixed list (the two kinds have different rows and filters).
- Step 3 forms (response, assessment, declaration) open inline as cards, not in dialogs. Sectors are an inline searchable tree. Choosing a parent chooses everything below it.
- The review groups linked items by kind and sorts them by date, most recent first, so users can tell a hazardous event from a disaster event.
- Final dialog: the most common action is first and selected (Validate for admin, otherwise Submit for validation). Save as draft is last. The validator picker is built for many validators and lives on a second screen in the dialog ("Choose validators"): search, organisation switch on by default, rows with initials, recently used first, 8 results, chips. Rows, not an avatar grid, because validators are told apart by long names, emails and organisations that would be cut off in a grid.
- Dates have a level of detail (full date, month and year, year) because old events often lack a day. Written yyyy-mm-dd. The time is a segmented 24-hour field (digits only), not free text, so the stored value is always a valid time.
- Where the current system is weak we did not copy it. Where we copied it (response, assessment and declaration types, sectors) the values come from the code.

## Interaction decisions

- Dialogs follow the pattern in DESIGN.md v0.7.2 and do not close on outside click.
- Rows do not react to click. The event name and the action buttons do.
- Add event: the stepper is an indicator. People move with Back and Next. On the review, Edit returns to that step and shows "Back to review".
- Back, Next and Save as draft are blocked while an inline form in step 3 is open, with a message. Errors show under the field and the first invalid field gets focus.
- Cancel asks "Discard this event?" with Keep editing, Save as draft and Discard and exit. Dialogs do not close on outside click.
- Choosing a validator is required before Submit for validation.

## Business rules

- Do not add inconsistent data. A disaster event should not start before an event that caused it, and an event it led to should not start before it. Compare at the coarser level of detail. Not enforced in the prototype and not checked by the server today. Intended behaviour: a warning naming the events, with server enforcement.
- The same event cannot be both a cause and an effect of the event. The server rejects cycles today against saved links.
- Linked causal events do not bring their hazards to the disaster event. They are compound events that caused it (answer from the developer). No hazard matching between linked events.
- Hazardous events have no name. They are identified by hazard and a short ID.

## Open questions

Written for the programme department (kept outside this repo). In short:

- How is a hazardous event identified in pickers and lists?
- Can a disaster event be linked to a hazardous event that has not happened yet (forecast)?
- What should the disaster records picker look like?
- Should the server reject or warn when dates do not fit the linked events?
- Does one validator approve, or all of them?
- What does the legacy hazardous event field mean?
- Should future dates be allowed?

- Event start date filter: left out because the current fields do nothing. Adding a working one needs the server to filter on date.

## Changelog

- 2026-11-19: First version of the list. Compared with the current code.
- 2026-11-19: Hazard filter is type list, cluster list and a search for the specific hazard.
- 2026-11-20: Add event flow built (four steps, review, Save or submit dialog with validator picker). Deviations and backend needs documented in README. Open questions collected in open-questions.md.
- 2026-11-20: Step 2 Add menu replaced by one "Add events" button with a tabbed picker (Hazardous events, Disaster events).
- 2026-11-22: Add event is in the page header, top right, like the other list pages. Linked events are sorted by date, most recent first, in step 2 as well as the review.
- 2026-11-21: Review step: linked events and records are bordered rows (name, then details), grouped with counts. Labels stack above values on narrow screens.
- 2026-11-21: Time in step 1 is a segmented 24-hour field instead of free text.
- 2026-11-22: Validator picker moved to a second screen in the Save or submit dialog. Dialog widths fixed on phones. Open question 11 added (which validators each role can send to).
- 2026-11-22: Copy overhaul across the Add event flow: Select, not Choose; Done on selection screens; clearer save dialog and toast. Rules are in README under Copy rules. Open question 12 added (organization or organisation).
- 2026-11-22: Added topics-to-explore.md, one section per open topic, for follow-up one at a time.
