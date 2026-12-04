# Bhandup Location Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the four short Bhandup facts with the four-group "grouped register" (By rail, By road, Being built, Within reach), and update the hidden full-page "minutes from" list.

**Architecture:** All copy lives in `bhandup` and `project.minutes` in `src/data/site.ts`; `src/components/LocalityBlock.astro` renders `bhandup.groups`. The block is already used on the home page, the pre-registration project page and the full project page, so no page files change.

**Tech Stack:** Astro 7 static site, TypeScript data module, scoped Astro styles. No test runner: verification is `npm run build`, checks on the built HTML, and screenshots.

**Spec:** `docs/superpowers/specs/2026-12-04-bhandup-location-design.md`

**Branch:** work on `feat/bhandup-location`, created from `main`, not on `main` itself.

## Global Constraints

- Every statement describes Bhandup the suburb. Distances are by road from Bhandup station, never from the plot.
- Never on the site: appreciation or investment language, price or "ticket size" comparisons, "doorstep", "walk to", "minutes from the metro" about the plot, future travel-time promises, "Harbour" for Nahur, "Naval Housing".
- Status tags, verbatim: Metro Line 4 `Thane first · Bhandup to follow`; Goregaon–Mulund Link Road `Tunnelling · target 2028–29`; Eastern Freeway extension `Under construction`.
- Caption, verbatim: `Distances are approximate, by road from Bhandup station. Status of public works as reported in December 2026. Photographs are representative. Facts about the suburb come from public sources and are not a description of the project.`
- House style: square corners, gold rules, Marcellus headings, figures in `var(--font-figures)`, colours only from `global.css` tokens.
- Grid: one column below 40rem, two columns from 40rem, four columns from 64rem.
- The lawyer switch (`showLocalityBeforeRegistration`, `localityApprovedByLawyer`) and `launchBlockers()` stay unchanged.

## Review Focus

1. **A 360px phone.** "Goregaon–Mulund Link Road" and the status tags wrap inside their column with no sideways scroll. Covered by Task 1 Step 6.
2. **A narrow "Within reach" row.** The km figure never breaks onto two lines ("10" above "km"), and it stays right-aligned. Covered by Task 1 Step 6.
3. **The pre-registration project page and the home page.** Both show the new block. Neither shows the old four facts, the tall lake photograph or an empty photo panel. Covered by Task 1 Step 5.
4. **The full project page at `/preview/anant-shraddha/`.** It shows the block plus nine "minutes from" rows, all still marked as placeholders. Covered by Task 2 Step 3.
5. **Forbidden wording.** None of the anti-goal phrases appears in any built page. Covered by Task 1 Step 5.

---

### Task 1: Four-group Bhandup section

**Files:**
- Modify: `src/data/site.ts`: the `bhandup` object (currently `heading`, `intro`, `facts`, `caption`)
- Modify: `src/components/LocalityBlock.astro`: the whole lower part, from `.locality__lower` to the end of the styles
- Delete: `src/assets/stock/bhandup-water.jpg`
- Modify: `src/assets/stock/CREDITS.md`: remove the `bhandup-water.jpg` row and change the `bhandup-lake.jpg` "Where it appears" cell to `Bhandup section`
- Modify: `ASSETS.md`: change the heading `bhandup-lake and bhandup-water` to `bhandup-lake` alone and drop the `bhandup-water` size and "Now" text

**Interfaces:**
- Produces: in `site.ts`, the following shape. `LocalityBlock.astro` is its only consumer.

```ts
type LocalityIcon = 'train' | 'road' | 'metro' | 'pin';
interface LocalityItem { title: string; text?: string; status?: string; km?: string }
interface LocalityGroup { label: string; icon: LocalityIcon; items: LocalityItem[] }
export const bhandup: { eyebrow: string; heading: string; intro: string; groups: LocalityGroup[]; caption: string };
```

- [ ] **Step 1: Measure the "Within reach" distances**

Find each place's coordinates on Nominatim (`https://nominatim.openstreetmap.org/search?format=json&q=...`). Send a generic User-Agent such as `site-builder/1.0` and wait one second between requests. Then get each road distance from OSRM (`https://router.project-osrm.org/route/v1/driving/{lon},{lat};{lon},{lat}?overview=false`) and round `routes[0].distance` to the nearest whole km.
- Origin: `Bhandup railway station, Mumbai`
- Destinations, in this display order:
  - Vikhroli: `Godrej One, Vikhroli`
  - Mulund: `Mulund railway station`
  - Powai: `Hiranandani Gardens, Powai`
  - Thane: `Thane railway station`
  - Airoli: `Mindspace, Airoli`
  - Airport: `Chhatrapati Shivaji Maharaj International Airport Terminal 2`
  - BKC: `Bandra Kurla Complex`

Expected: seven whole numbers. Write them down for Step 2 and the hand-off. If a geocode lands in the wrong place, for example in another city, fix the query before using the result. Do not send any coordinates or address of the project plot.

- [ ] **Step 2: Rewrite `bhandup` in `src/data/site.ts`**

Keep the doc comment above it, and add one line: `Refresh the status tags as the works progress, and the month in the caption with them.` Fix this copy exactly:
- `eyebrow`: `Bhandup, Mumbai`
- `heading`: unchanged, `A forest at its back. The city at its door.`
- `intro`: `Bhandup sits between the hills of Sanjay Gandhi National Park and Thane Creek, on the Central line and between Mumbai’s two eastern arteries. The metro and the roads of the next decade are already being built through it.`
- `groups`:
  1. `By rail`, icon `train`, with items:
     - `Bhandup station` / `Central line, between Kanjurmarg and Nahur.`
     - `Nahur station` / `The next stop north, towards Mulund and Thane.`
     - `Ghatkopar` / `Three stops south. Metro Line 1 to Andheri.`
  2. `By road`, icon `road`, with items:
     - `LBS Marg` / `Kurla to Thane, through the west of the suburb.`
     - `Eastern Express Highway` / `Sion to Thane, along its eastern edge.`
     - `Mulund–Airoli bridge` / `Across the creek to Navi Mumbai.`
  3. `Being built`, icon `metro`, with items (status tags from Global Constraints):
     - `Metro Line 4` / `Wadala to Thane, along LBS Marg.`
     - `Goregaon–Mulund Link Road` / `Twin tunnels under the national park to the western suburbs.`
     - `Eastern Freeway extension` / `Elevated, Ghatkopar to Thane.`
  4. `Within reach`, icon `pin`, with items titled `Vikhroli`, `Mulund`, `Powai`, `Thane`, `Airoli`, `Airport`, `BKC`. Each `km` is the Step 1 figure written as `'N km'`.
- `caption`: verbatim from Global Constraints.
- Remove `facts`.

- [ ] **Step 3: Render the groups in `LocalityBlock.astro`**

The head, the wide `bhandup-lake` figure and the import of `Icon` stay; `Media` stays for the wide picture.
- Add the eyebrow above the `h2` as `<p class="caps">`, coloured `var(--gold-700)`.
- Replace `.locality__lower` (the facts list, the tall `bhandup-water` figure and the caption) with:
  - a `.wrap` holding `ul.locality__groups`, with one `li` per group;
  - the caption below it, as today.
- Each group has:
  - a caps label with its icon (22px). Both are gold-700, with a 1px gold-700 rule beneath.
  - a list of items. Each item is a row with a 1px `var(--line)` bottom border.
- An item with `km` renders as a flex row: the `h3` title on the left, and the km on the right in `var(--font-figures)` weight 500, tabular lining numerals, navy, `white-space: nowrap`.
- Any other item renders as the `h3`, then `text` in ink-soft at `var(--step--1)`, then `status` (if present) as an inline tag:
  - 1px gold-700 border, gold-700 text, Marcellus at 0.72rem;
  - 0.14em tracking, uppercase;
  - padding 0.2rem 0.6rem, square corners.
- Group `li`s reveal with `data-reveal` and `--delay: ${i * 0.08}s`, as the facts do today.
- Grid: as in Global Constraints, with `column-gap: clamp(2rem, 4vw, 3.5rem)` and a row gap of 2.5rem.
- Delete the styles that no longer have markup: `.locality__lower`, `.locality__facts*`, `.locality__tall`, `.locality__image`.

- [ ] **Step 4: Remove the tall photograph**

Delete `src/assets/stock/bhandup-water.jpg` and make the CREDITS.md and ASSETS.md edits listed under Files.
Run: `grep -rn "bhandup-water" src ASSETS.md README.md DESIGN.md PRODUCT.md`
Expected: no output.

- [ ] **Step 5: Build and check the built pages**

Run: `npm run build`
Expected: completes with no errors.

Run: `grep -l "Tunnelling · target 2028–29" dist/index.html dist/anant-shraddha/index.html`
Expected: both files are listed.

Run: `grep -lE "Two arterial roads|bhandup-water" dist/index.html dist/anant-shraddha/index.html`
Expected: no output. The old fact titles and the tall photograph are gone.

Run: `grep -rilE "harbour|naval housing|doorstep|walk to|appreciat|ticket size|investor" dist --include=*.html`
Expected: no output.

- [ ] **Step 6: Look at it**

Run `npm run dev`. Screenshot the `#bhandup` section of `/` at 1440×900 and at 360×780.
Expected:
- At 1440: four columns, as in mock-up 1.
- At 360: one column, with no horizontal scroll (`document.documentElement.scrollWidth <= 360`). "Goregaon–Mulund Link Road" and every status tag sit inside the column. Every km figure is on one line and right-aligned.

- [ ] **Step 7: Commit**

```bash
git add src/data/site.ts src/components/LocalityBlock.astro src/assets/stock/CREDITS.md ASSETS.md docs/superpowers
git rm src/assets/stock/bhandup-water.jpg
git commit -m "feat: expand the Bhandup section into rail, road, being built and within reach"
```

---

### Task 2: Full-page "minutes from" list

**Files:**
- Modify: `src/data/site.ts`: `project.minutes`

**Interfaces:**
- Consumes: nothing new. `ProjectFull.astro` already maps `project.minutes` (`{ place: string; time: string }[]`) into `dl.minutes` under `<LocalityBlock />`.

- [ ] **Step 1: Replace `project.minutes`**

Use these nine rows, in this order, each with `time: todo('00 min')`: `Bhandup station`, `Nahur station`, `LBS Marg`, `Eastern Express Highway`, `Powai`, `Vikhroli`, `Thane`, `Airoli`, `Fortis Hospital, Mulund`. Keep the comment `Measure these from the actual site before publishing.`

- [ ] **Step 2: Build**

Run: `npm run build`
Expected: completes with no errors. The full page is not built for production, and the placeholders count only once it is registered.

- [ ] **Step 3: Look at the preview**

With `npm run dev`, open `/preview/anant-shraddha/` at 1440×900 and screenshot the Location section.
Expected:
- The new four-group block.
- Below it, nine rows in three columns, each time showing `00 min` with the dotted placeholder underline.

- [ ] **Step 4: Commit**

```bash
git add src/data/site.ts
git commit -m "feat: list the brief's places in the full page's minutes-from table"
```
