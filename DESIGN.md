---
name: Aditya Group
description: Classic premium for a Mumbai residential developer. Navy and gold, photographs first, square corners, the enquiry form in the first screen.
colors:
  night: "#031a26"
  navy: "#062f45"
  navy-700: "#0b4160"
  gold: "#e3b04b"
  gold-300: "#edc778"
  gold-700: "#8a6110"
  white: "#ffffff"
  mist: "#f3f6f8"
  line: "#d3dde3"
  ink: "#0a2533"
  ink-soft: "#40596a"
  steel-100: "#dce8ed"
  steel-300: "#a9c0cb"
  danger: "#b3261e"
  gold-line: "rgba(227, 176, 75, 0.55)"
  hair-dark: "rgba(255, 255, 255, 0.2)"
  field-line: "#7f95a1"
typography:
  name:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "clamp(3rem, -0.5rem + 7.2vw, 6rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "0.01em"
  display:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "clamp(2.5rem, 1.5rem + 4.2vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "0"
  headline:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "clamp(2rem, 1.4rem + 2.6vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "0"
  tagline:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "clamp(1.6rem, 1.3rem + 1.4vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.25
  title:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "clamp(1.35rem, 1.2rem + 0.7vw, 1.65rem)"
    fontWeight: 400
    lineHeight: 1.25
  devanagari:
    fontFamily: "'Rozha One', Marcellus, serif"
    fontSize: "clamp(1.6rem, 1.3rem + 1.4vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "0"
  lede:
    fontFamily: "Mukta, 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Mukta, 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Mukta, 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.35
  fine:
    fontFamily: "Mukta, 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  caps:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.16em"
  button:
    fontFamily: "Marcellus, 'Times New Roman', serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.14em"
  figure:
    fontFamily: "Mukta, 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 1.3rem + 1.4vw, 2.25rem)"
    fontWeight: 500
    lineHeight: 1.1
    fontFeature: "'lnum', 'tnum'"
rounded:
  none: "0"
spacing:
  gutter: "clamp(1.25rem, 5vw, 4.5rem)"
  wrap: "80rem"
  section: "clamp(4.5rem, 9vw, 8.5rem)"
  split-gap: "clamp(3rem, 7vw, 7rem)"
  stack-gap: "3rem"
  header-h: "5.25rem"
  header-h-phone: "4.25rem"
  bar-h-phone: "3.75rem"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.night}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.9rem"
    height: "3.5rem"
  button-gold-hover:
    backgroundColor: "{colors.gold-300}"
    textColor: "{colors.night}"
  button-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.9rem"
    height: "3.5rem"
  button-navy-hover:
    backgroundColor: "{colors.navy-700}"
    textColor: "{colors.white}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.85rem 1.9rem"
    height: "3.5rem"
  button-line-hover:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
  button-line-on-dark:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
  button-line-on-dark-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.night}"
  button-small:
    typography: "{typography.caps}"
    padding: "0.5rem 1.25rem"
    height: "2.75rem"
  more-link:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    typography: "{typography.button}"
    padding: "0.5rem 0"
  enquiry-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(1.5rem, 2.6vw, 2rem)"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.6rem 0.85rem"
    height: "3rem"
  action-bar:
    backgroundColor: "{colors.night}"
    textColor: "{colors.white}"
    typography: "{typography.caps}"
    height: "3.75rem"
  action-bar-main:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.night}"
  media-tag:
    backgroundColor: "rgba(3, 26, 38, 0.82)"
    textColor: "{colors.steel-100}"
    typography: "{typography.fine}"
    padding: "0.3rem 0.6rem"
---

# Design System: Aditya Group

## Overview

**Creative North Star: "The Category Standard, Played Straight"**

This is the premium developer website Mumbai families already recognise, built to the craft level of Lodha, Piramal Realty and Rustomjee. Convention is the commitment here, chosen by the client after two rejected directions and three first-screen mock-ups: familiar, premium and photographic over novel or illustrated. Nothing in the system apologises for being conventional. Its work is to make a new firm look and sound established, and it does that with the materials the category trusts: deep navy, antique gold, real photographs, a classical serif in generous sizes, and an enquiry form that is ready before the visitor has scrolled.

The world is dark and photographic at its edges and plain in its middle. Every page opens on a night-navy band, usually with a photograph under a navy tint, and closes on another; between them sections alternate white and a cool mist. Gold is trim: a short rule under each heading, hairlines that open a strip, tracked capitals, and the main button on dark. Corners are square everywhere. There is one shadow. Structure is carried by hairline rules and wide margins, never by boxes.

The one owned idea is the name and its meaning: अनंत श्रद्धा, set in Rozha One, beside "Anant Shraddha" in Marcellus. Everything else is deliberately quiet so that the name, the photograph and the form are what a visitor remembers. Because the firm has not yet supplied its own numbers and pictures, the system also has an honest way of showing what is missing: dotted and dashed gold marks that can be switched off in one place.

**Key Characteristics:**

- Night navy and antique gold, with white and mist for the reading sections.
- Photographs first, always under a navy tint when words sit on them.
- Square corners, hairline rules, one soft shadow.
- Marcellus for headings and tracked capitals, Rozha One for Devanagari, Mukta for reading text and every number.
- The enquiry form in the first screen; Call, WhatsApp and Enquire fixed to the bottom of a phone.
- Missing content is marked, never invented.
- Motion is an arrival, once: nothing loops, nothing moves on scroll after it has arrived.

## Colors

A two-note palette, navy and gold, held together by cool neutrals that all lean toward the navy's hue.

### Primary

- **Night Navy** (`night`): the dark ground. Hero, page heads, the "about" and "firms" sections, the closing enquiry band, the footer, the solid header, the phone action bar, and the page canvas behind everything. Also the ink on gold buttons, and the colour of every photograph tint.
- **Logo Navy** (`navy`): the brand's own navy, used as ink and fill on light grounds: every heading on white and mist, the navy button, the outlined button's line, the focus outline, checkbox accent, and the backing colour of a picture slot before its image loads.
- **Navy Lift** (`navy-700`): hover state of the navy button, and the scrollbar thumb. Nothing else.

### Secondary

- **Antique Gold** (`gold`): trim on dark grounds. The short rule under headings (on every ground), the Devanagari name, tracked-capital labels on dark, the phone number in the header and band, icons on dark, the fill of the primary button and of the "Enquire" cell in the action bar, text selection.
- **Gold Highlight** (`gold-300`): hover only, for gold buttons and gold phone links.
- **Deep Gold** (`gold-700`): gold that reads as text on white and mist. Tracked-capital labels on light, icons on light, the underline of the section exit link, the pressed filter, hover colour of FAQ questions, the caret, and every placeholder mark on light grounds.

### Tertiary

- **Signal Red** (`danger`): form errors only. Field border, inset line and message text.

### Neutral

- **White** (`white`): default section ground, the form card, headings and ledes on dark.
- **Mist** (`mist`): the alternate light ground.
- **Line** (`line`): hairlines between rows on light grounds.
- **Ink** (`ink`): reading text on light grounds.
- **Soft Ink** (`ink-soft`): secondary text on light grounds, field placeholders, the consent line.
- **Steel 100** (`steel-100`): reading text on dark grounds.
- **Steel 300** (`steel-300`): quiet text on dark grounds, and the line of the outlined button on dark.
- **Gold Hairline** (`gold-line`): the 1px rule that opens a strip or band on dark: above the hero fact strip, under the solid header, above the footer and the action bar, the outer ring of a focused field.
- **Dark Hairline** (`hair-dark`): rows and column dividers on dark grounds.
- **Field Line** (`field-line`): the resting outline of a form field.

### Named Rules

**The Gold Is Trim Rule.** Gold draws lines, sets capitals and fills one button. It is never a ground for a section and never the colour of a paragraph.

**The Two Golds Rule.** `gold` belongs to dark grounds; `gold-700` is the gold for text, icons and lines on white and mist. The only bright gold on a light ground is the 2px rule under a heading, which is a mark, not text.

**The Navy Tint Rule.** Words never sit on a bare photograph. Every photograph that carries text is covered by a gradient of night navy (`rgba(3, 26, 38, a)`), heaviest where the words and the fact strip sit (0.84 to 0.97) and lightest where the picture should be seen (0.12 to 0.5).

**The Gold Button Stays On Dark Rule.** The gold button appears only on night navy. On white and mist the main action is the navy button.

## Typography

**Display Font:** Marcellus 400 (with Times New Roman, serif)
**Devanagari Font:** Rozha One 400 (with Marcellus, serif), applied through `lang="mr"`
**Body and Figure Font:** Mukta 400, 500, 600 (with Segoe UI, system-ui, sans-serif)

All three are self-hosted. Marcellus and Rozha One ship in a single weight, so hierarchy in headings comes from size and colour alone.

**Character:** A Roman inscriptional serif over a warm Indian humanist sans. Marcellus gives the classical, established register the category expects; Mukta keeps long text and phone numbers plain and legible; Rozha One gives the Devanagari name real weight beside the Latin.

### Hierarchy

Every size is a step on one ramp. Steps -2 to 1 are fixed; steps 2 to 5 and the name are fluid.

- **Name** (`typography.name`, step-name, line-height 1.02, +0.01em): "Anant Shraddha" in the first screen only. Six rem is the ceiling. Always on one line: the heading is a size container and the name is capped at 13.2% of its column (`min(step-name, 13.2cqi)`), so it shrinks before it can wrap or reach the enquiry card.
- **Display** (`typography.display`, step 5, line-height 1.06): the page heading on inner pages (max 16ch), and the large Devanagari words in the name gloss and the "Aditya" passage (line-height 1.3).
- **Headline** (`typography.headline`, step 4, line-height 1.12, balanced): every section heading, usually held to 14 to 16ch.
- **Tagline** (`typography.tagline`, step 3, line-height 1.25): the hero line, firm names, links in the phone menu, the Devanagari name above the Latin one.
- **Title** (`typography.title`, step 2, line-height 1.25): item headings, the form title, FAQ questions, the hero fact-strip titles, Marcellus statements inside a list.
- **Lede** (`typography.lede`, step 1, line-height 1.55, max 36rem): one opening paragraph per section.
- **Body** (`typography.body`, step 0, line-height 1.65, max 34rem): reading text. Step 0 lifts from 1.0625rem to 1.125rem from 64rem wide, so a line holds about seventy characters at the measure.
- **Label** (`typography.label`, step -1): field labels (600), error text (500), captions and secondary lines (400).
- **Fine** (`typography.fine`, step -2): consent text, legal lines, notes, placeholder tags.
- **Caps** (`typography.caps`, step -2, +0.16em, uppercase): navigation, small labels, table column heads, footer column heads.
- **Button** (`typography.button`, step -1, +0.14em, uppercase): buttons, the section exit link, the city filter. The small button and the action bar drop to step -2.
- **Figure** (`typography.figure`, Mukta 500, lining tabular numerals): ledger figures, the phone number at display size, travel times. Inline figures inside capitals take +0.04em.

### Named Rules

**The Mukta Figures Rule.** Phone numbers, counts, areas, years and times are always set in Mukta with lining tabular numerals. The zero in Marcellus reads as a capital O, so a figure is never set in it. A number that falls inside a line of Marcellus capitals is wrapped and switched to the figure face.

**The Step Rule.** A font size is always one of the ramp steps. No component declares a size of its own.

**The Capitals Label Things Rule.** Tracked capitals name a control or a datum: a navigation item, a button, a term in a definition list, a column. A section opens with its heading and the gold rule beneath it, with nothing set above the heading.

**The One Weight Rule.** Headings are never bold; Marcellus has one weight and is not synthesised. Emphasis inside reading text comes from Mukta 500 or 600.

## Layout

A single centred column (`wrap`, 80rem) with fluid side margins (`gutter`), and sections separated by generous vertical padding (`section`). Photographs and dark bands break out to the full width of the screen; text never does.

**Section rhythm.** A section is: heading, the short gold rule (4.5rem by 2px, 1.6rem above and below), then a lede or a list. Where a section has both a heading and a lede, from 64rem they sit side by side with the lede aligned to the foot of the heading.

**The split.** The recurring desktop composition is two columns in a 5 to 6 ratio with a wide fluid gap (`split-gap`), text on one side and a photograph or a list on the other, centred on each other. Variants are 4 to 7 (questions) and 7 to 4 (locality facts beside a tall photograph). Where a form is one of the columns it takes a fixed width of about 26rem and the text takes the rest. Below 64rem every split stacks with a 3rem gap.

**Grids.** Tiles and lists run one column on a phone, two from 40rem, three from 64rem.

**Photograph proportions.** A photograph beside text is 4:3 when stacked and turns to a tall 4:5 from 64rem. Tiles stay 4:3. The Bhandup photograph is a full-bleed band (15rem to 34rem high). The commitments photograph fills the top 30rem to 46rem of its dark block and fades into the night ground beneath it.

**Rows, not boxes.** Lists of facts, promises, questions, firms and contact routes are hairline-ruled rows: a 1px line above each row and one closing line beneath the list. Fact strips on dark open with a gold hairline and divide their columns with dark hairlines.

**Grounds.** The sequence alternates: dark photograph, white, night, mist, white, mist, white, dark photograph, footer. Two light sections may follow each other only if one is white and the other mist. One section holds two grounds: the commitments open with their heading on mist and continue as a dark photograph block, so a light strip always separates that block from the night section before it.

**Breakpoints.** 40rem (two columns; fact strip goes three across), 48rem (the phone action bar leaves, the hero buttons return, the footer goes four across), 64rem (desktop: full navigation, the splits, the full-screen hero), 75rem (the phone number joins the header).

**Responsive behaviour of the first screen.** From 64rem the photograph fills the whole screen (at least 100svh), the words sit left, the form card right, and the three-fact strip closes the screen; words and form hang from the same line so nothing shifts when the form shows an error. Below 64rem the photograph sits behind the words only and fades into night navy, and the form and strip follow on the plain dark ground. On laptop screens under 50rem tall the form tightens (smaller padding, 2.6rem fields, 3rem button) so its button stays in view; under 44rem tall the optional email field steps aside in the hero form only.

**Phones.** A fixed bar at the foot of the screen carries Call, WhatsApp and Enquire, and the body reserves its height. Because the bar is always there, the hero's own two buttons are hidden below 48rem. The header shrinks to 4.25rem and the navigation moves into a full-screen night-navy menu.

### Named Rules

**The Form In The First Screen Rule.** The home page and the project page open with a working enquiry form beside the name. Every other page ends with one, or is the contact page.

**The One Action Rule.** Every screen offers the same thing: call, WhatsApp, or leave a number. No page introduces a competing call to action.

## Elevation & Depth

Flat. Depth comes from photographs under navy tints and from the alternation of dark and light grounds. Hairlines do the separating that shadows would do elsewhere.

### Shadow Vocabulary

- **Card lift** (`box-shadow: 0 2.2rem 4rem -2.2rem rgba(3, 26, 38, 0.6)`): a soft, downward, navy-tinted shadow under a white card that sits on a photograph. Used by the enquiry card and by the MahaRERA registration card on the project page.
- **Focus ring** (`box-shadow: inset 0 0 0 1px navy, 0 0 0 3px gold-line`): the focused form field. A ring, not a depth cue.
- **Error line** (`box-shadow: inset 0 0 0 1px danger`): thickens an invalid field's border to 2px.

### Named Rules

**The One Shadow Rule.** There is one depth shadow in the system and it means "the white form card, lifted off whatever it sits on" (a photograph, or the mist ground on Contact). Nothing else is raised: no shadow on buttons, tiles, the header or the action bar.

## Shapes

Square. No element in the system has a rounded corner: buttons, fields, cards, photographs, tags, the action bar and the confirmation tick box are all right-angled, and the system defines no radius scale. The only curves are inside the line icons and the native checkbox.

Lines are 1px, with two exceptions: the gold rule under a heading (2px) and the dotted underline of placeholder text (2px). Solid lines are structure. Dashed and dotted lines are reserved for content that has not been supplied.

Photographs are plain rectangles cropped by their frame, never masked, framed or bordered.

### Named Rules

**The Square Corner Rule.** Radius is zero, everywhere.

**The Dashed Means Missing Rule.** A dashed or dotted gold line always says "this is not real yet". It is never used as decoration.

## Components

Refined and restrained: controls are flat, square and generously sized (at least 2.75rem tall), and they change colour on hover instead of moving.

### Buttons

- **Shape:** square, 1px border in the button's own colour, at least 3.5rem tall, padding 0.85rem by 1.9rem, Marcellus capitals tracked +0.14em. An icon may sit either side with a 0.75rem gap.
- **Gold (primary on dark):** gold fill, night-navy text. Hover lifts to the gold highlight.
- **Navy (primary on light):** navy fill, white text. Hover lifts to navy 700. This is the submit button inside the white form card.
- **Outlined:** transparent with a navy line on light, a steel line and white text on dark. Hover fills solid (navy on light, white with night text on dark).
- **Small:** 2.75rem tall, step -2. Used for "Enquire" in the header, which waits as an outline while the header is clear over a photograph and turns gold once the header is solid.
- **Motion:** colour and border ease over 0.35s; an arrow icon slides 4px to the right on hover. Buttons do not scale, lift or cast a shadow.
- **Disabled / sending:** 70% opacity with a progress cursor; the label changes to the sending text.
- **Focus:** a 2px outline offset 3px, navy on light grounds and gold on dark.

### Section Exit Link

Marcellus capitals over a 1px gold underline (deep gold on light, gold on dark) with an arrow that slides 4px on hover. One per section at most, as the quiet way onward.

### Enquiry Card

The signature component. A square white card with the card-lift shadow: a title (step 2), one line of introduction, Name, Mobile number, optional Email (and an optional Message on Contact), a consent checkbox with fine-print text, a full-width navy button, and a one-line note that this is not a booking.

- **Fields:** white, 1px field-line outline, at least 3rem tall, label above in Mukta 600 at step -1. Hover darkens the outline to navy; focus adds the focus ring.
- **Errors:** validated on submit, not while typing. The field takes a red border and inset line; the message appears beneath in red Mukta 500 and clears as soon as the visitor edits the field. Focus moves to the first invalid field.
- **Sent:** the form is replaced in place by a square gold-outlined tick, "Thank you, <first name>.", a line of what happens next and the phone number. The four pieces rise in turn (0.8s, 0.08s apart).

### Navigation

- **Header:** fixed, always light on dark. Clear over the opening photograph with a soft navy gradient behind it; after 24px of scroll it turns solid night navy with a gold hairline beneath. Logo left, tracked-capital links, the phone number in gold Mukta 500, a small button.
- **Links:** a 1px gold line draws from the left under a link on hover and stays under the current page.
- **Phone menu:** below 64rem a full-screen night-navy sheet under the header: links at step 3 in Marcellus as hairline rows, then a full-width gold button and an outlined call button.
- **Action bar:** phones only. Three cells on night navy under a gold hairline: Call and WhatsApp with icons in tracked capitals, and a wider gold "Enquire" cell.
- **Footer:** night navy, opened by a gold hairline. Logo and a line, then three columns headed in gold tracked capitals, then legal fine print above a dark hairline.

### Page Head

How an inner page opens: a night-navy band with the page title at step 5, the gold rule and one lede in white, aligned to the foot of the band. With a photograph it is at least 24rem tall and tinted; without one (the disclaimer) it collapses to the text.

### Fact Strip and Ledgers

- **Fact strip:** three or four columns across the foot of an opening band, opened by a gold hairline. A Marcellus title (or a gold tracked-capital label) with one line beneath.
- **Record ledger:** the figure first in Mukta 500 at step 3 (gold on dark, navy on light), then what it counts, in hairline rows. Supplied figures sort to the top.
- **Register:** a gold tracked-capital term in a fixed 7.5rem column and its value in Marcellus at step 2.

### Commitments Block

The home page's peak (chosen by the user from rendered options, 2026-12-07). The section heading and one lede sit on mist. Below them one full-bleed night block opens on a tinted photograph carrying a single line at step 5 (max 19ch), then the six commitments as rows: the statement in Marcellus at step 3 in white on the left, its explanation in steel 100 on the right, dark hairlines between rows and a gold hairline above the first. It closes on the "As standard" strip: a gold hairline, a gold tracked-capital label, and three ticked lines in white at step 1. Below 64rem each row stacks and the strip lists downward.

### Picture Slot

Every picture is a named slot that shows the best thing it has: the firm's own picture; else a stock photograph standing in; else a labelled empty panel. The slot's backing is logo navy.

### Placeholders

- **Placeholder text:** a 2px dotted underline (deep gold on light, gold on dark) with a help cursor and a tooltip naming where to replace it.
- **Unsupplied figure:** an empty dashed gold box, 2.25rem tall, where the number would be, with "Not yet supplied" for screen readers and a note that an empty slot is not a zero.
- **Stand-in photograph:** a small tag in a corner of the picture, "Stock photo · <slot name>", on 82% night navy with a dashed gold border.
- **Empty picture slot:** a navy panel with a dashed gold-hairline border, "Photograph to come" in tracked capitals and the slot name beneath.
- **Draft notices:** a dashed deep-gold box at fine-print size (draft legal wording).

All of these are governed by one switch in the content model, and the production build refuses to run with the marks off while placeholders remain.

### Questions

Native disclosure rows between hairlines: the question in Marcellus at step 2, a deep-gold plus that rotates 45 degrees when open, the answer in soft ink at the body measure. The first is open. On desktop the heading column stays fixed beside the list.

### Motion

One easing for everything: `cubic-bezier(0.16, 1, 0.3, 1)`.

- **Opening bands.** The photograph settles from a 1.09 scale over 3s while the words, the form and the strip rise 1.25rem and fade in, staggered 0.09s apart. Inner page heads do the same more briefly (2.8s; 1s rises 0.1s apart). These are plain CSS and play once on load.
- **Arrivals on scroll.** Text rises 1.4rem as it fades in (0.9s fade, 1.1s move). The gold rule draws from the left (1.2s, 0.2s after its heading). A photograph is uncovered from the top (1.3s) while it settles from a 1.08 scale (1.9s). Items in a list follow each other by 0.06 to 0.12s. Each element arrives once and is then left alone.
- **States.** Colour changes take 0.25 to 0.45s. Arrows slide 4px. Nothing bounces or overshoots.

### Named Rules

**The Honest Placeholder Rule.** A placeholder figure is never printed as a number, a stand-in photograph is always tagged, and an empty slot says it is empty. A marked gap beats an invented claim.

**The Visible First Rule.** Content is visible without scripting; scroll arrivals are added only when scripting is present and the visitor has not asked for reduced motion. Under `prefers-reduced-motion` every animation and transition is cut to nothing, smooth scrolling is off, and ambient video does not autoplay.

## Do's and Don'ts

### Do:

- **Do** open every page on a night-navy band, with a tinted photograph where the page has one, and keep the header light on dark.
- **Do** begin a section with its heading and the 4.5rem by 2px gold rule, then one lede.
- **Do** put the gold button on dark grounds and the navy button on light ones.
- **Do** use `gold-700` for any gold text, icon or line on white or mist.
- **Do** set every number in Mukta 500 with lining tabular numerals, including a number inside a Marcellus line.
- **Do** take every font size from the ramp, and hold reading text to 34rem and ledes to 36rem.
- **Do** separate rows with 1px hairlines (`line` on light, `hair-dark` on dark) and open strips on dark with `gold-line`.
- **Do** lay a night-navy gradient over any photograph that carries words.
- **Do** show missing content with the placeholder marks: dotted underline, dashed empty slot, stock tag, labelled empty panel.
- **Do** keep controls at least 2.75rem tall and give every interactive element the 2px focus outline (navy on light, gold on dark).
- **Do** let an element arrive once and then stay still, and leave everything visible without scripting.

### Don't:

- **Don't** round a corner. There is no radius in this system.
- **Don't** add a shadow to anything but a white card sitting on a photograph.
- **Don't** set a figure in Marcellus; its zero reads as a capital O.
- **Don't** use bright `gold` for text on white or mist, or make gold the ground of a section.
- **Don't** put words on a photograph without the navy tint.
- **Don't** box content into cards on a flat ground; use hairline rows and the split.
- **Don't** use a dashed or dotted line as decoration; it means "not supplied yet".
- **Don't** print a placeholder as if it were a real number, name or photograph.
- **Don't** replace photographs with drawn or illustrated artwork. The client rejected a drawn world on 2026-12-04 because it "looked drawn, not real" and "didn't feel premium".
- **Don't** embolden or letter-space headings; Marcellus runs at one weight with zero tracking (the name alone takes +0.01em).
- **Don't** add looping, parallax or scroll-linked motion, or move a button on hover.
- **Don't** introduce a second accent colour. Red is for form errors only.
