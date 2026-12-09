# Footer

The site footer for DELTA, built with the DELTA design system. Scroll to the bottom of the page to see it; it is also on the log-in page (use the dark "View" bar, Log in). The dark "View" bar is for the prototype only.

Live preview: https://unisdr.github.io/delta-feature-prototypes/features/footer/

## Changes from the current version

Compared with the current footer in DELTA (`app/frontend/footer/footer.tsx`, dev branch).

| Area | Current | Prototype | Reason |
|---|---|---|---|
| Look | Grey block, old styles (`dts-footer`), bold links | Page colour, subtle top border, 12px secondary text, links underline on hover | Design system; matches the top nav |
| Row 1 links | General, Technical specifications, Partners, Methodologies, Support | About the system, Support, FAQ | The About menu already has all six pages; the footer keeps the ones people look for at the bottom of a page |
| Link names | "General" for About the system | "About the system" | Same name as in the menu |
| Privacy policy and Terms and conditions | Open in a new tab without saying so; each shown only when set in System settings | Same rule, with an external-link icon and "opens in a new tab" for screen readers | People know they leave the page (WCAG 3.2.5 advice) |
| Version | Not shown | "Version 1.0.0" at the end of row 2 (example number) | Helps when someone reports a problem. **Backend change** |
| Tagline | Shown | Kept, in row 2 | Unchanged |
| Phones | Not compared | Rows stack and wrap | Fits small screens |
| Log-in page | Not compared | Footer shown | Privacy policy and terms reachable before signing in |

## Backend

- The version number of the running DELTA build, available to the page (for example from package.json or a build variable).
- Privacy policy and Terms and conditions links: unchanged, from System settings.

## Checks

- axe-core: no violations in the footer at 1440 and 375 pixels.
