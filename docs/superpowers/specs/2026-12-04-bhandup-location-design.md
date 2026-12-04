# Bhandup location section: design

Date: 4 December 2026. Size: a small change.

## Intent

The user supplied a location brief for the Anant Shraddha site (rail, roads, metro and road projects under construction, nearby job hubs, hospitals and malls) and asked how to use it on the website. The aim is to make the location work harder in selling, without breaking the pre-registration rule in PRODUCT.md and without repeating the brief's errors.

## Decisions by the user

- **Plan C (4 December 2026):** suburb-level facts go on the live site now, and plot-specific facts wait for the full project page that switches on at MahaRERA registration.
- **Layout 1, the "grouped register" (4 December 2026):** chosen from three rendered mock-ups. The section keeps today's heading, intro and wide photograph. Below them are four labelled columns: By rail, By road, Being built (each item with a status tag) and Within reach (place names with distances in km). A fine-print caption closes the section.

## Approaches considered

1. **Grouped register:** today's section, filled out. Everything is visible at once, it stays closest to the live site, and it is the longest of the three. **Chosen.**
2. **Distance board with tabs:** a tall photograph beside tabbed lists on navy. This is the category standard and works well on phones, but most of the content sits behind tabs.
3. **Map first:** a Google map of Bhandup beside the distances, with a navy "being built" band. Familiar to buyers, but the map keeps Google's styling and loads heavily on phones.

## Goals

- Replace the four short facts in `LocalityBlock` with the four groups shown in mock-up 1.
- Every statement is about Bhandup the suburb, measured from Bhandup station, never from the plot.
- Projects under construction carry an honest, dated status: "Thane first · Bhandup to follow" for Metro 4, "Tunnelling · target 2028–29" for GMLR and "Under construction" for the Eastern Freeway extension.
- On the full project page, which stays hidden until registration, the "minutes from" list names the places the brief cares about, each still marked as a placeholder to be measured from the plot.

## Non-goals

- No map and no pin on the plot. That is decided at registration, once the plot's side of the railway is confirmed.
- No new section on the home page. The same block is reused where it already appears.

## Anti-goals: never on the site

These are never shown, before registration or after:

- Appreciation or investment language.
- Price or "ticket size" comparisons.
- "At your doorstep", "walk to" or "minutes from the metro" about the plot.
- Future travel-time promises such as "75 minutes down to 25".
- The brief's errors: Nahur on the Harbour line, and Naval Housing as a nearby metro station.

## Constraints

- The section is still behind the existing lawyer switch: `showLocalityBeforeRegistration` and `localityApprovedByLawyer`. The lawyer should see this expanded version.
- Content lives in `bhandup` in `src/data/site.ts`; the layout lives in `src/components/LocalityBlock.astro`. The block appears on the home page, on the pre-registration project page and on the full project page.
- It follows the house style in DESIGN.md: square corners, gold rules, Marcellus headings and Mukta figures.

## Builder's calls, for the user to check

- **The same block everywhere:** the home page gets the full four groups too. It adds roughly one screen of scrolling on a desktop.
- **The tall lake photograph (`bhandup-water`) goes:** layout 1 has only the wide one. The file, its credit row and its ASSETS.md entry are removed.
- **Within reach:** Vikhroli, Mulund, Powai, Thane, Airoli, the airport and BKC, measured by road from Bhandup station on OpenStreetMap routing and rounded to the nearest km. They are listed for the user to check on Google Maps.
- **Status upkeep:** the caption carries "as reported in December 2026", and a comment in `site.ts` says to refresh the statuses as the works progress.
- **Layout on smaller screens:** one column on phones, two from 40rem and four from 64rem.
- **Hospitals and malls stay out of this section,** for example Fortis Mulund, R Mall and Neptune Magnet. Mock-up 1 has no fifth group; they can be added later.
- **Full project page "minutes from" list:** Bhandup station, Nahur station, LBS Marg, Eastern Express Highway, Powai, Vikhroli, Thane, Airoli and Fortis Hospital Mulund. All are still `todo('00 min')`.

## Open, not blocking this change

The plot's pin, as shared in the brief, appears to sit about 600 m east of the railway, which would be Bhandup East rather than Bhandup West. The draft address `Bhandup (West), Mumbai 400078` in `project.facts` must be confirmed before registration.
