# Disaster events: topics to explore later

For Anders. One topic per section, so you can pick one, take it to the right person and come back. Each topic has the same parts: what it is, what the prototype does now, what to explore, who to ask, and the next step.

The questions for the programme department, in plain language, are in `open-questions.md`. Rules and backend work for the developer are in `README.md`. This file is the working list behind both.

## Index

| # | Topic | Status | Ask |
|---|---|---|---|
| 1 | How a hazardous event is identified | Open, parked | Programme department |
| 2 | Linking to events that have not happened yet (forecasts, future dates) | Open, parked | Programme department |
| 3 | Linking events whose hazards do not match (compound events) | Partly answered | Programme department, Joel |
| 4 | Date order between linked events | Rule agreed, enforcement open | Programme department, Joel |
| 5 | Same event as cause and effect | Rule agreed, server check to test | Joel |
| 6 | Disaster records picker | Open, parked | Design, then programme department |
| 7 | Validation: who approves, and who can be chosen | Open | Programme department |
| 8 | The legacy hazardous event field | Unclear | Joel |
| 9 | Time and time zone | Open | Programme department |
| 10 | Date and time field polish | Suggested, not applied | Design |
| 11 | Edit event and view event | Not started | Design |
| 12 | Spelling: organization or organisation | Open | Design and development |
| 13 | Checks against the live system | To do | Joel |
| 14 | Housekeeping outside this feature | To do | Various |

---

## 1. How a hazardous event is identified

**What it is:** A hazardous event has no name. It is identified by its hazard type, cluster, specific hazard and its UUID. In pickers and lists a user has to tell several events apart.

**Prototype now:** Shows the specific hazard, the first 5 characters of the event ID, type and cluster, and the date. For example "Ground shaking - ID 7d043 - Geological > Earthquake - 14 Aug 2021".

**To explore:**
- Is that enough in practice? What do data officers actually use to recognise an event (place, date, organisation, a national reference number)?
- Should a hazardous event get an optional name or reference?
- Should the picker show the place (geographic level) too?

**Ask:** Programme department.
**Next step:** Show them the picker rows and ask what they would look for.

## 2. Linking to events that have not happened yet

**What it is:** Can a disaster event be linked to a hazardous event that has not happened yet, such as a forecast or early warning? Related: should future dates be allowed at all?

**Prototype now:** Assumes events that have happened. Does not block future dates. Parked.

**To explore:**
- Are forecasted hazards recorded as hazardous events in DELTA?
- If yes, may a disaster event point to one? Should it be marked as a forecast and stay out of statistics?
- Should the date rule (topic 4) treat forecasts differently?

**Ask:** Programme department.
**Next step:** Ask if forecasts exist in the system today. If not, close the topic and block future dates.

## 3. Linking events whose hazards do not match

**What it is:** Whether a disaster event can be linked to another disaster event or hazardous event whose hazard does not match its own (for example a flood linked to an earthquake).

**Answer so far (Joel):** Linked causal events do not bring their hazards to the disaster event. They are compound events that caused it. So there is no hazard inheritance and no hazard matching.

**Prototype now:** No hazard check at all. Any event can be linked.

**To explore:**
- Does the programme agree that a disaster event keeps only its own hazard?
- How should compound events be reported or counted (a count, a list)?
- Is any mismatch a mistake worth warning about, or always valid?

**Ask:** Programme department, to confirm Joel's answer.
**Next step:** Confirm, then record it as a rule in the README (already there).

## 4. Date order between linked events

**What it is:** A disaster event should not start before an event that caused it, and an event it led to should not start before it. Otherwise the system fills with data that cannot be true.

**Prototype now:** Not enforced. Only start and end of the same event are checked, and only when both have the same level of detail.

**Backend:** No date check against linked events exists today. Compare at the coarser level (year, month, day).

**To explore:**
- Reject the save, or warn and allow?
- Are there real cases where a cause is recorded later than the effect?
- How to show the problem: name the events and let the user fix the dates.

**Ask:** Programme department (reject or warn), Joel (where the check goes).
**Next step:** Get the decision, then design the warning.

## 5. Same event as cause and effect

**What it is:** The server rejects loops against saved links (an event cannot be caused by itself or its descendants). Choosing the same event in both lists in one save is not tested.

**To explore:** Test it in the live system. Add an explicit check on the submitted lists, and show the same message in the form.

**Ask:** Joel.
**Next step:** Ask Joel to test one save with the same event in both lists.

## 6. Disaster records picker

**What it is:** The picker for linking impact records to a disaster event. It was reviewed and is not right yet. It is a placeholder.

**To explore:**
- Which facts identify a record (date, place, sector, the event it belongs to)?
- Can a record belong to more than one event?
- The linked events picker now uses tabs and search. Can records follow the same pattern?

**Ask:** Design first, then the programme department.
**Next step:** Sketch the picker using the events picker as the base.

## 7. Validation: who approves, and who can be chosen

**What it is:** Several questions about the Submit for validation option.

**To explore:**
- Does one validator approving finish it, or must all approve?
- Data collectors can only send to validators in their own organisation. Can data validators and admins choose validators in other organisations? (A realistic case: a national office asking a regional validator.)
- What does the submitter see while it is pending?
- Is "Publish to UNDRR instance" the right wording and place?

**Prototype now:** Second screen "Select validators". Search by name, email or organisation, a switch "Only validators in {organisation}" on by default, recently used first, 8 results, chips. Admin variant shown.

**Backend:** The server must enforce the organisation rule for data collectors. Server-side search, recently used history.

**Ask:** Programme department.
**Next step:** Put the role question to them, then decide whether the switch stays.

## 8. The legacy hazardous event field

**What it is:** The current form sends the first item in "triggered hazardous events" as a single `hazardousEventId`, and the same value appears first in that list. Which direction it means is unclear from the code.

**Prototype now:** Left alone. The README says to keep the current behaviour.

**To explore:** Is the field still needed? Can it go once all links use the causal table?

**Ask:** Joel.

## 9. Time and time zone

**What it is:** A recorded time has no time zone. The people recording may be elsewhere from the place of the event.

**Prototype now:** A plain time of day in a segmented 24-hour field.

**To explore:** Local time at the place of the event, local time of the recording organisation, or UTC? Show the zone next to the time?

**Ask:** Programme department. Then Joel for how it is stored.

## 10. Date and time field polish

**Suggested, not applied:**
- A half-typed time (hours only) is silently dropped. Show "Enter the minutes."
- The date field is segmented, but the month and year levels use a dropdown and a text field. Segments for all three levels would be more consistent.

**Next step:** Decide and apply together.

## 11. Edit event and view event

**What it is:** Not built. Edit should reuse the Add event form with the same changes. View needs its own design.

**Next step:** Design view event; decide whether the review step doubles as the view page.

## 12. Spelling: organization or organisation

**What it is:** The field is "Recording organization", the rest of the prototype uses "organisation".

**To explore:** Which spelling does DELTA use in the interface (UN style is UK English)? Field names should follow.

**Ask:** Design and development.

## 13. Checks against the live system

Things stated in the docs but not tested against a running system:
- The live sector list in the database (later migrations might add sectors).
- That the server accepts year-only and month-only dates.
- How the time is stored, and which time zone it assumes.
- That `pageSize` of 25 works in the list.
- The picker queries load all options up front. Check how slow this is with real data.

**Ask:** Joel.

## 14. Housekeeping outside this feature

- Ticket for Joel: drafted, not created. Create it in `PreventionWeb/delta` when ready.
- The design system pull request (unisdr/delta-design, branch toast-colour-and-dialog-dismiss) is waiting for your review.
- Update the guardrails deck and the delta-design skill once, together, when decisions are settled. Do not republish piecemeal.
- The other five list pages already have Add in the page header, so Disaster events now matches them.
- Dark mode is not checked in the prototype.
