# Main menu

The agreed main menu (top nav) for DELTA, built with the DELTA design system. This page is the reference for the menu; the other prototypes may still show an older version of it.

Live preview: https://unisdr.github.io/delta-feature-prototypes/features/main-menu/

The page behind the menu is the design system example. Settings items that have a built screen open it. The dark "View" bar at the bottom is for the prototype only.

## Menu items

- Data: Hazardous events, Disaster events, Disaster impact
- Analysis: Sectors, Hazards, Disaster events
- About: About the system, Technical specifications, Partners, Methodologies, Support, FAQ
- Settings (admins only): System settings, Access management, Organization management, Geographic levels, Sectors, API keys, Assets, Baseline data, Human effects breakdowns
- Avatar menu: Profile, Change password, TOTP (2FA), then a divider and Sign out

## Changes from the current version

Compared with the current menu in DELTA (`app/components/RegularMenuBar.tsx`, dev branch).

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Component | PrimeReact Menubar | React Aria MenuTrigger and Menu | Design system stack |
| Bar | White bar | 48px on the page colour, subtle bottom border | DESIGN.md, Top nav |
| Section labels | Uppercase (DATA, ANALYSIS, ABOUT, SETTINGS) | Sentence case, quiet pill buttons; the current section is highlighted | Sentence case everywhere |
| Menu items | Label plus a description line on some items ("Monitor hazardous situations") | Label only | DESIGN.md: dropdown items are label only |
| Data | Disaster records | Disaster impact | New name (to be confirmed with the business) |
| Settings | No Baseline data | Baseline data after Assets | New page |
| Settings | Human effects ("Manage disaggregations") | Human effects breakdowns, last | It is where admins set up the country's own breakdowns; the data itself is entered in Disaster impact |
| Phones | Not compared | Below 768px: menu button, full-height menu, groups with titles and dividers | DESIGN.md, Top nav |

## Backend

- None. Settings stays admins only, as today.

## Checks

- Settings menu opens with the nine items in order; no errors on the page at 1440 and 375 pixels.
- The page also shows the footer (see features/footer).
