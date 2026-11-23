# Disaster events: open questions for the programme department

Questions that came up while designing the Add event form. They need an answer from the programme side, not from design or development. Each question says what we do in the prototype for now.

## 1. How do we identify a hazardous event?

A hazardous event has no name, so a user choosing one to link cannot tell events apart.

For now the prototype shows the hazard (specific hazard), the first five characters of the event ID, the type and cluster, and the date. For example "Heavy rain - ID 7d043 - Hydrological > Flood - 2024-06-12".

To decide:
- Is that enough for a data officer to pick the right event? Which facts do they use in practice (place, date, hazard, the organisation, a national reference number)?
- Should a hazardous event be given an optional name or reference?

## 2. Can a disaster event be linked to a hazardous event that has not happened yet?

For example a forecast or an early warning. The hazardous event is logged, but the disaster event it would cause has not happened.

For now the prototype assumes events that have happened, and does not block future dates. This is parked.

To decide:
- Are forecasted hazards recorded as hazardous events in DELTA?
- If yes, may a disaster event point to one? Should it be marked as "forecast" and be excluded from statistics?
- Should future dates be allowed on a disaster event?

## 3. How should users find disaster records to link?

The records picker was reviewed and is not right yet. It is a placeholder in the prototype.

To decide:
- Which facts identify a disaster record (date, place, sector, the event it belongs to)?
- Can a record belong to more than one event?

## 4. What should happen when the dates do not fit the linked events?

A disaster event should not start before an event that caused it. The server does not check this today.

For now the prototype does not enforce it. Proposed behaviour is a warning naming the events, and server enforcement.

To decide:
- Reject the save, or warn and allow? Are there real cases where the cause is recorded later than the effect (for example a cause identified after the fact)?
- Dates may be only a year or a month. We propose comparing at the coarser level.

## 5. Must one validator approve, or all?

When a user submits a record for validation and chooses several validators, we do not know whether one approval is enough.

To decide:
- One approval or all?
- What does the submitter see while it is pending?

## 6. What does the legacy hazardous event field mean?

The current form sends the first item of "triggered hazardous events" as a single hazardous event on the disaster event, and shows that value first in the list. The direction (cause or effect) is not clear from the code.

To decide:
- Is this field still needed, and which direction does it have?
- Can it be removed once all links use the causal table?

## 7. Should compound events bring their hazards?

Answer from the developer: causal events do not bring their hazards to the disaster event. They are compound events that caused it. We therefore do not match or inherit hazards.

To confirm:
- The programme agrees that a disaster event keeps only its own hazard.
- How are compound events reported (a count, a list)?

## 8. Same event as cause and effect

The server rejects an event that would create a loop with saved links. We do not know what happens if the same event is chosen as both cause and effect in one save.

Proposed: not allowed, with a clear message. Please confirm.

## 9. Who may validate or publish?

The prototype follows today's roles: draft for everyone, submit for validation for data collector, data validator and admin, validate and publish to the UNDRR instance for admin only.

To confirm:
- Is "Publish to UNDRR instance" the right wording and the right place for this choice?

## 10. Which time zone is a recorded time in?

The start and end of an event can have a time. The form does not say which time zone it is in, and the people recording an event may be in a different time zone from the server or from the place of the event.

For now the prototype stores a plain time of day, with no time zone.

To decide:
- Local time at the place of the event, local time of the recording organisation, or UTC?
- Should the form show the time zone next to the time?

## 11. Which validators can each role send to?

Data collectors can only send a record to validators in their own organisation. We do not know the rule for data validators and admins: can they also choose validators from other organisations? This may be a realistic case, for example a national office asking a regional validator.

For now the prototype starts on the user's own organisation and lets them include other organisations with a switch. For data collectors the server must only ever return validators in their organisation.

To decide:
- Can data validators and admins send to validators in other organisations?
- If yes, should that be shown by default, or only after switching it on?

## 12. "organization" or "organisation"?

The system field is "Recording organization" (US spelling), while the prototype text uses UK English ("Only validators in Red Cross Haiti", "Search by name, email or organisation"). A form should use one spelling.

For now the prototype keeps "Recording organization" because it is an existing field name, and writes "organisation" elsewhere.

To decide:
- Which spelling does DELTA use in the interface (UN style is UK English)? Then the field names should follow.

(This one is for the design and development team, not the programme department.)

