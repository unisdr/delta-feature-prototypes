# Topics to explore: Disaster impact

For Anders. One topic at a time. Each has the question, why it matters and a suggested first step.

| # | Topic | Status |
|---|---|---|
| 1 | The other four types of impact | Waiting for requirements |
| 2 | Observe, then compute: can it be tighter? | Ideas in this prototype, test with users |
| 3 | Asset costs and the exchange rate | Open, needs the programme department |
| 4 | Records that only have the physical damage | Prototype assumes yes |
| 5 | The list for five different types of impact | One column set for now |
| 6 | Linking between types of impact | Open |
| 7 | Event totals and double counting | Open |
| 8 | Existing records and migration | Open |
| 9 | Edit and view pages | Not started |
| 10 | Disaster records in the events form | Needs a rename and a rethink |
| 11 | Value column in the list | Decided: not in the list |
| 12 | Event link and organization filter | Decided: organization suggests as you type, the disaster event is the link |
| 13 | Paging when grouped | Open |
| 14 | Row actions in the list | Parked |

## 1. The other four types of impact

Losses, human effects, disruptions and non-economic losses are different. Human effects look like counts by group (deaths, injured, missing, displaced), not units and costs. First step: ask Figma Make for a short brief for each, like the one for damages, and read them one at a time.

## 2. Observe, then compute

Ideas tried here: replacement cost taken from the asset, repair cost as an estimate, a total entered directly instead of unit costs, and no value at all for now. Idea not tried: showing the value inline in each observation instead of a separate step. First step: test with two data collectors whether a separate value step feels natural or like extra work.

## 3. Asset costs and the exchange rate

Replacement costs now live on the assets. If nobody maintains them, every replacement cost has to be typed in. First step: ask who would maintain them and at what level.

## 4. Records with only the physical damage

Needs the validation rules to say what a validator checks when the value is missing, and a way to find records still waiting for a value. The list has no value column. First step: decide whether the list needs a filter for it.

## 5. The list for five types of impact

The columns suit damages and losses. Human effects and disruptions have no value, so the column shows a dash. Each type may need its own columns, for example deaths or days of disruption. First step: wait for the briefs in topic 1.

## 6. Linking between types of impact

The Figma has links from a damage to disruptions and losses. A disruption of a school is caused by damage to the school, so the link is real. First step: ask the business owner how users think about it.

## 7. Event totals and double counting

The event should add up its records. Damages and losses must not overlap, and currencies must be converted. First step: sketch the event view that shows the totals per kind.

## 8. Existing records and migration

One old record holds all types. They have to be split. First step: ask Joel what the split would involve.

## 9. Edit and view pages

Edit reuses the add flow. View needs a design for the five types of impact. First step: after damages is agreed.

## 10. Disaster records in the events form

Step 2 of Add event has a section "Disaster records" with a picker. It needs the new name, and a picker that can filter by type of impact. First step: change it when the name is confirmed.

## 11. Value column in the list

New in this prototype, not asked for by the business owner. It helps data collectors find records still missing a value. It needs a total per record on the server, and a total is hard to compare across currencies. Decided 2026-11-23: the list has no Value column. A "Value not entered yet" filter is an option for later.

## 12. Event link and organization filter

Should the disaster event open the event, as in the Disaster events list? Should the organization filter suggest matches? An open ComboBox failed the automatic accessibility check in an earlier build, so a button with a panel and a search field, like the Hazard filter, is the safer build. First step: decide for this list and Disaster events together.

## 13. Paging when grouped

Grouped, all groups show on one page. With hundreds of records that does not work. Options: page by group (for example 10 events per page), or show the first rows of each group with "Show all". First step: ask Joel how many records a country typically has.

## 14. Row actions in the list

Each row has copy UUID, view, edit and delete. A "More actions" menu for edit and delete was considered and parked: many users see fewer icons anyway because of their role, and a menu adds a click to editing. Revisit only if testing shows the icons are a problem.

## 15. Several types of impact in one flow (agreed direction, after Losses and Human effects)

Raised by a programme colleague: with one type per record, a collector with one field report fills in step 1 several times. Agreed direction: in the Add dialog the user ticks one or more types. Step 1 is filled in once, then one step per ticked type, then one review. On save it becomes one record per type, all with the same basic information.

Validation: each record is validated on its own. One submit notifies the chosen validators about all records in the batch, with one comment. Validators are only notified; any validator can validate any record (they are not restricted to the ones notified). A validator can validate some records and send others back.

Cheaper first step: after saving, offer "Add another type with the same basic information".

## 16. Sector and area defaults (to explore)

Also from the programme colleague: a collector who always works in one sector or area should not have to pick it every time. Idea: "My sector" and "My area" in the user profile, filled in automatically and still changeable, with the note "Filled in from your profile". Needs new profile fields (backend, to be confirmed with Joel).

## 17. Person-level human effects

Some analysis needs every attribute crossed for the same people, for example girls aged 0-14 with a disability below the international poverty line. A form cannot hold that without becoming very large. Explore a spreadsheet import with one row per person or group (sex, age, disability, poverty, the country's own breakdowns), shown afterwards as the same overview table.
