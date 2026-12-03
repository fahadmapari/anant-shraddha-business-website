---
name: Aditya Group
description: A Mumbai developer's site in the logo's navy and amber, with the enquiry always in reach.
colors:
  amber-500: "#f8a800"
  amber-600: "#e09600"
  amber-800: "#8a5b00"
  navy-950: "#031a26"
  navy-900: "#04283b"
  navy-800: "#062f45"
  navy-700: "#0b4160"
  steel-500: "#307088"
  steel-300: "#9db7c4"
  steel-200: "#c5d6de"
  steel-100: "#dce8ed"
  mist: "#f2f6f7"
  white: "#ffffff"
  ink: "#0a2533"
  ink-soft: "#3e5a68"
  danger: "#b3261e"
  danger-on-dark: "#ffb4a9"
typography:
  display:
    fontFamily: "'Aditya Figures', 'Marcellus', 'Times New Roman', serif"
    fontSize: "clamp(2.75rem, 1.2rem + 6.4vw, 6rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "'Aditya Figures', 'Marcellus', 'Times New Roman', serif"
    fontSize: "clamp(2rem, 1.4rem + 2.6vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  title:
    fontFamily: "'Aditya Figures', 'Marcellus', 'Times New Roman', serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1.2vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "'Mukta', 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "'Mukta', 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontFamily: "'Mukta', 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "'Mukta', 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.14em"
  button:
    fontFamily: "'Mukta', 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.12em"
  figures:
    fontFamily: "'Mukta', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 1.4rem + 1.5vw, 2.75rem)"
    fontWeight: 500
    lineHeight: 1.1
    fontFeature: "'lnum', 'tnum'"
  display-hero:
    fontFamily: "'Aditya Figures', 'Marcellus', 'Times New Roman', serif"
    fontSize: "clamp(2.75rem, 1rem + 6.2vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "0"
  display-feature:
    fontFamily: "'Aditya Figures', 'Marcellus', 'Times New Roman', serif"
    fontSize: "clamp(2.5rem, 1.4rem + 4.4vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  item-title:
    fontFamily: "'Aditya Figures', 'Marcellus', 'Times New Roman', serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  contact-detail:
    fontFamily: "'Aditya Figures', 'Marcellus', 'Times New Roman', serif"
    fontSize: "clamp(1.35rem, 1.1rem + 1vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.25
  body-large:
    fontFamily: "'Mukta', 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  note:
    fontFamily: "'Mukta', 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
  tag:
    fontFamily: "'Mukta', 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.14em"
  placeholder-tag:
    fontFamily: "'Mukta', 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.08em"
  figures-large:
    fontFamily: "'Mukta', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 1.4rem + 1.7vw, 3rem)"
    fontWeight: 500
    lineHeight: 1.1
    fontFeature: "'lnum', 'tnum'"
  figures-phone:
    fontFamily: "'Mukta', 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.1
    fontFeature: "'lnum', 'tnum'"
rounded:
  none: "0"
  control: "2px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  section: "clamp(4.5rem, 9vw, 8rem)"
  wrap: "77.5rem"
  measure: "38rem"
  header-h: "4.75rem"
  rule-width: "4.5rem"
  rule-gap: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.amber-500}"
    textColor: "{colors.navy-950}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1.6rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.amber-600}"
    textColor: "{colors.navy-950}"
  button-ghost:
    backgroundColor: "rgba(3, 26, 38, 0.72)"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1.6rem"
    height: "3.25rem"
  button-ghost-hover:
    backgroundColor: "rgba(3, 26, 38, 0.72)"
    textColor: "{colors.amber-500}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0.7rem 0.9rem"
    height: "3rem"
  enquiry-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(1.5rem, 3vw, 2.25rem)"
    width: "24rem"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.5rem 1.15rem"
    height: "2.75rem"
  filter-chip-selected:
    backgroundColor: "{colors.navy-800}"
    textColor: "{colors.white}"
  status-tag:
    backgroundColor: "transparent"
    textColor: "{colors.amber-500}"
    rounded: "{rounded.none}"
    padding: "0.35rem 0.8rem"
  icon-tile:
    backgroundColor: "{colors.navy-800}"
    textColor: "{colors.amber-500}"
    rounded: "{rounded.none}"
    size: "2.75rem"
---

# Design System: Aditya Group

## Overview

**Creative North Star: "The Foundation Stone at Dusk"**

This is the Mumbai developer site that buyers already know how to read, played straight and carried in the colours of the Aditya Group logo. A full-bleed dusk image sits under a navy scrim; the project name is cut into it in an inscription serif; a white enquiry card is already within reach. Where the category uses black and gold, this system uses deep teal-navy and saffron amber. Amber does gold's work and nothing else.

The system is quiet and formal. Dark navy bands alternate with cool white and mist bands. Headings are set in Marcellus at a single weight; reading text is Mukta. Corners are square, rules are hairlines, and almost nothing has a shadow. Motion is slow and happens once: an image settles, an amber rule is drawn, a heading rises out of a mask. Nothing bounces, loops or follows the pointer.

The system is also built to tell the truth while content is missing. Text the client has not supplied yet carries a dotted amber underline, and image slots show authored vector artwork with a "Placeholder art" tag. These marks are part of the system, not decoration, and the production build refuses to finish if the marks are switched off while placeholders remain.

**Key Characteristics:**
- Navy grounds, cool white sections between them, amber only as line, numeral and the one filled action.
- Marcellus for words, Mukta for reading, and Mukta again for every number that carries meaning.
- Square corners (0 on surfaces, 2px on controls), 1px hairlines, one shadow token.
- The enquiry is always reachable: pinned card in a first viewport, closing band on every page, a fixed three-way bar on phones.
- Five kinds of scroll arrival, each tied to a kind of content. Content is visible without scripting.
- Missing content is marked, never invented.

## Colors

The palette is drawn from the logo: three navies for grounds, a steel-blue family for secondary lines and quiet text, and one saffron amber.

### Primary
- **Saffron Amber** (`amber-500`): the brand's single accent on dark grounds. It draws the hairline rule under headings, the line the track-record figures stand on, the 1px top edge of the phone action bar and the 3px top edge of the enquiry card. It colours figures on navy (track-record numbers, the large phone number in the closing band). It fills exactly one kind of thing: the primary action. It is also the focus outline on dark grounds and the text selection colour.
- **Deep Amber** (`amber-600`): amber's working form on light grounds, where `amber-500` is too pale to hold a line. Used for 2px rules on mist and white, row hairlines, the underline of arrow links, the dotted placeholder underline, and the hover state of the filled button.
- **Amber Ink** (`amber-800`): the only amber that is legible as small text on a light ground. Used for small tracked labels on light sections (for example a partner's role).

### Secondary
- **Steel Blue** (`steel-500`): the logo's wing. Input border on hover, scrollbar thumb, and mid-tone fills inside the placeholder artwork and map.
- **Pale Steel** (`steel-300`, `steel-200`, `steel-100`): quiet text on navy (`steel-300`), borders and dividers on light grounds (`steel-200`), and running text on navy (`steel-100`).

### Neutral
- **Night Navy** (`navy-950`): the page ground, the footer and closing band, the phone action bar, and the colour of every scrim. Also the text colour on the amber button.
- **Harbour Navy** (`navy-900`): the header once it turns solid, and the ground behind hero imagery.
- **Logo Navy** (`navy-800`): the standard dark section ground, the selected filter chip, icon tiles, card headings on white, and the focus outline on light grounds.
- **Navy 700** (`navy-700`): used only inside artwork and the map.
- **Mist** (`mist`) and **White** (`white`): the two light section grounds. White is also the enquiry card and all heading text on navy.
- **Ink** (`ink`) and **Soft Ink** (`ink-soft`): body text and secondary text on light grounds.
- **Danger** (`danger`, `danger-on-dark`): form errors only.

### Named Rules
**The Line, Numeral, One Fill Rule.** Amber is linework, figures, and the fill of the single primary action. It is never a section ground, never a card ground, never a gradient. In the build its linework also includes small tracked labels on navy (footer column headings, fact labels), the outlined "Coming soon" tag, and icon strokes on navy tiles; all of these are amber as a line on navy, not amber as a surface.

**The Two Ambers Rule.** `amber-500` belongs to dark grounds, `amber-600` to light ones. A rule under a heading is 1px `amber-500` on navy and 2px `amber-600` on mist or white. Amber text on a light ground uses `amber-800`.

**The Navy Scrim Rule.** Every scrim, wash and shadow is `navy-950` at an opacity (`rgba(3, 26, 38, a)`), never black.

## Typography

**Display Font:** Marcellus, weight 400 only (with Times New Roman, serif). Self-hosted through @fontsource.
**Body Font:** Mukta, weights 400, 500 and 600 (with Segoe UI, system-ui, sans-serif). Self-hosted through @fontsource.
**Figures:** Mukta 500 with lining tabular figures, through the `--font-figures` token.

**Character:** Marcellus reads like lettering cut into a foundation stone: classical capitals, one weight, no italics. Mukta is a plain, warm sans designed for Indian scripts and Latin together, and does all the reading and all the interface text.

### Hierarchy
Each entry below is a named step in the frontmatter. The first group is the token scale in the stylesheet; the second group is sizes the shipped pages set directly in their own styles, recorded here as built.

- **Display** (`display`; 400, `clamp(2.75rem, 1.2rem + 6.4vw, 6rem)`, line-height 1.08, tracking -0.01em): page titles on inner pages and the pre-registration project page, capped at 12 to 14ch.
- **Hero display** (`display-hero`; 400, `clamp(2.75rem, 1rem + 6.2vw, 5.5rem)`, tracking 0): the project name in the home hero, slightly smaller than Display so it shares the first viewport with the enquiry card.
- **Feature display** (`display-feature`; 400, `clamp(2.5rem, 1.4rem + 4.4vw, 4.5rem)`): the project name when it heads a band lower on the page. Its 4.5rem ceiling is also where both first-viewport titles stop on short laptop screens (`(min-width: 60rem) and (max-height: 46rem)`), with a gentler slope (4.4vw to 4.6vw).
- **Headline** (`headline`; 400, `clamp(2rem, 1.4rem + 2.6vw, 3.25rem)`, 1.08): section headings (`h2`).
- **Title** (`title`; 400, `clamp(1.5rem, 1.2rem + 1.2vw, 2rem)`, 1.2): `h3`, and the locality line beneath a project name. Titles inside tiles and commitment rows sit at its 1.5rem floor.
- **Item title** (`item-title`; Marcellus 400, 1.75rem): a heading inside a component rather than over a section: the enquiry card title, mobile menu links, partner names, disclaimer headings. It drops to 1.5rem in the compact card on short laptop screens.
- **Contact detail** (`contact-detail`; Marcellus 400, `clamp(1.35rem, 1.1rem + 1vw, 1.75rem)`, 1.25): the email and address lines on the contact page; phone numbers at this size switch to the figures face.
- **Lede** (`lede`; Mukta 400, 1.25rem, 1.55): the first paragraph under a heading, max width 38rem.
- **Large body** (`body-large`; Mukta 400, 1.125rem): short factual lines that need a little more presence than body: contact address and hours, fact values and amenity rows on the full project page.
- **Body** (`body`; Mukta 400, 1.0625rem, 1.65): running text, max width 38rem.
- **Note** (`note`; Mukta 400, 0.9375rem): secondary lines: the card's project reference and status message, tile detail, the footer's base size, disclaimer notes.
- **Small** (`small`; Mukta 400, 0.875rem): field labels (at weight 600), error messages, legal notes.
- **Label** (`label`; Mukta 600, 0.8125rem, tracking 0.14em, uppercase): small tracked capitals inside components: footer column headings, city captions, fact labels, a partner's role. Captions and consent text use the same size at weight 400 without tracking.
- **Button** (`button`; Mukta 600, 0.875rem, tracking 0.12em, uppercase): buttons, arrow links, navigation (navigation at weight 500), filter chips (tracking 0.1em).
- **Tag** (`tag`; Mukta 600, 0.75rem, tracking 0.14em, uppercase): the outlined "Coming soon" status tag and the dashed setup notes on the full project page.
- **Placeholder tag** (`placeholder-tag`; Mukta 500, 0.6875rem, tracking 0.08em, uppercase): the "Placeholder art" tag on an empty image slot. It exists only while placeholder marks are on and is the smallest text in the system; nothing a visitor needs to read is set this small.
- **Figures** (`figures`; Mukta 500, lining tabular, `clamp(1.9rem, 1.4rem + 1.5vw, 2.75rem)`): the track-record strip in the home hero.
- **Large figures** (`figures-large`; `clamp(1.9rem, 1.4rem + 1.7vw, 3rem)`): the same strip on the past-work page head, where it has more room.
- **Phone figures** (`figures-phone`; `clamp(1.75rem, 3.6vw, 2.5rem)`): the phone number in the closing band. Phone numbers elsewhere are set at 1.25rem (the lede size) or at body size.

**One-offs, recorded so the record matches the build.** `contact-detail` (its 1.35rem floor appears nowhere else) and `placeholder-tag` each serve a single component; a later tidy-up could fold the first into Title or Item title and the second into Tag. One size is deliberately not given a named step: the residence type in the full project page's table is set at 1.375rem in the figures face, once, on a page that is switched off until registration. It sits between Lede (1.25rem) and the Title floor (1.5rem) and should be folded into one of them rather than reused.

### Named Rules
**The Numbers Are Never Marcellus Rule.** Marcellus draws 1 like a capital I and 0 like a capital O, so a phone number set in it cannot be read. Phone numbers, counts, areas and times are set with `--font-figures` (Mukta 500, `font-variant-numeric: lining-nums tabular-nums`). A digit that falls inside a Marcellus heading is caught by "Aditya Figures", a unicode-range face (U+0030 to 0039, Mukta 400, `size-adjust: 109%`) that sits first in `--font-display`.

**The One Weight Rule.** Marcellus has one weight and is never faked bold or italic. Emphasis inside headings comes from size and colour, not weight.

**The Balanced Heading Rule.** Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.

## Layout

Content sits in a centred wrap of `min(100% - 2 * gutter, 77.5rem)` with a fluid gutter of `clamp(1.25rem, 4vw, 3rem)`. Sections are full-bleed colour bands with vertical padding of `clamp(4.5rem, 9vw, 8rem)`; each band declares its ground with one of four classes (dark `navy-800`, deep `navy-950`, light `mist`, white) and the text colours follow from it. Dark and light bands alternate down the page.

Inside a band the usual arrangement is two unequal columns at 60rem and above (5fr / 6fr, 5fr / 7fr, or fluid copy beside a fixed 24rem to 26rem enquiry card), collapsing to a single column below. Grids of tiles go 1, then 2 columns at 40rem, then 3 at 60rem. Column gaps are fluid (`clamp(2.5rem, 5vw, 5rem)` to `clamp(3rem, 7vw, 6.5rem)`); stacked gaps are 2.5rem to 3rem.

A heading block has a fixed order: heading, then the amber rule (4.5rem wide, 1.5rem above and below), then the lede.

Breakpoints: 34rem (hero buttons stack full width below it), 40rem (two-column tile grids), 48rem (phone action bar disappears; footer becomes four columns), 60rem (desktop navigation, two-column bands, pinned enquiry card beside the hero copy), 72rem (header phone number appears).

**The First Viewport Rule.** A first viewport holds the project name, the contact actions and the enquiry card's submit button together. The hero is at least `max(36rem, 100svh)` tall. At `(min-width: 60rem) and (max-height: 46rem)`, the short-laptop case, the title, rule spacing, card padding and field heights all tighten so the button stays in view.

**The Always In Reach Rule.** The header is fixed (4.75rem, 4rem on phones), transparent over imagery and solid `navy-900` after 24px of scroll. Below 48rem a fixed bar (3.75rem plus the safe-area inset) carries Call, WhatsApp and Enquire, and the body reserves its height. Every page except the pre-registration project page ends with the closing enquiry band.

## Elevation & Depth

The system is flat. Depth comes from tonal layering: navy bands against light bands, and photographs under navy scrims. There is one shadow token, used only for an object that floats over imagery or a contrasting ground.

### Shadow Vocabulary
- **Card shadow** (`box-shadow: 0 1.5rem 3.5rem -1.25rem rgba(3, 26, 38, 0.55)`): the enquiry card, and the map panel on the full project page. Nothing else.
- **Field focus ring** (`box-shadow: 0 0 0 3px rgba(248, 168, 0, 0.45)` with a `navy-800` border): text inputs on focus. A state, not an elevation.

### Scrims
Imagery is always full-bleed beneath a scrim built from one or two linear gradients of `rgba(3, 26, 38, a)`: dark at the top (0.8 or more, so the header reads), light through the middle (0.2 to 0.3, so the picture shows), dark again at the bottom (0.9 or more, so figures and the next band meet cleanly). The closing band's scrim is heavier throughout (0.6 to 0.96): it is a navy ground with a trace of light, not a second hero. The short-laptop hero deepens its middle stops (0.46 to 0.56) because the title drops onto the horizon glow.

### Named Rules
**The One Shadow Rule.** Only an object that floats over a picture or a contrasting band gets `--shadow-card`. Tiles, list rows, buttons and sections have no shadow at rest or on hover.

## Shapes

Corners are square. Surfaces, images, cards, tags and icon tiles have no radius; controls (buttons, inputs, filter chips) have 2px, just enough to stop the corner looking sharp on a screen. The only round form is the 3.25rem tick disc on the enquiry success state.

Lines are hairlines: 1px on navy, 2px on light grounds where amber needs the weight. A list row sits under a hairline drawn above it, with its colour and weight set per list (`--hair`, `--hair-weight`). Images are clipped to plain rectangles at fixed ratios (4:3 for project tiles and galleries, 4:5 for the project feature image).

Icons are one family: a 24px grid, 1.5 stroke, round caps and joins, drawn in `currentColor`, shown at 18px inside buttons and 24px to 26px elsewhere.

## Components

Components are restrained and formal: square, tracked, and quiet in every state.

### Buttons
- **Shape:** near-square (2px radius), minimum height 3.25rem, padding 0.85rem by 1.6rem, uppercase label at 0.875rem with 0.12em tracking, optional 18px icon with a 0.65rem gap.
- **Primary:** `amber-500` fill with `navy-950` text. The one filled action in any view: "Request a call back", "Register your interest", "Enquire".
- **Ghost:** 1px border of white at 45%, `navy-950` wash at 72% (`rgba(3, 26, 38, 0.72)`), white text. Ghost buttons sit on photographs, and the wash keeps the label readable over any part of the picture. Used for Call and WhatsApp.
- **Hover / Focus:** primary darkens to `amber-600`; ghost turns its border and text `amber-500`; an arrow icon slides 4px to the right. Transitions are 0.25s (colour) and 0.35s (arrow) on `cubic-bezier(0.16, 1, 0.3, 1)`. Focus is a 2px outline offset 3px: `amber-500` on dark grounds, `navy-800` on light ones.
- **Disabled / sending:** 60% opacity with a progress cursor; the label reads "Sending".
- **Arrow link:** the text alternative to a button. Same uppercase label, no box, a 1px `amber-600` underline rule and an arrow that slides 4px on hover.

### Chips
- **Filter chip:** 2.75rem high, 2px radius, 1px `steel-200` border, transparent ground, `ink` uppercase label. Hover darkens the border to `navy-800`. Selected (`aria-pressed="true"`) fills `navy-800` with white text. Selection is navy, not amber.
- **Status tag:** a square 1px `amber-500` outline with `amber-500` uppercase text at 0.75rem, set beside the locality on navy. Used for "Coming soon".

### Cards / Containers
- **Enquiry card:** the signature object. White ground, square corners, a 3px `amber-500` top edge, the card shadow, padding `clamp(1.5rem, 3vw, 2.25rem)`. Heading in Marcellus at 1.75rem in `navy-800`, a one-line project reference beneath in `ink-soft`. It never animates in: it is present from the first frame.
- **Project tile:** not a card. A 4:3 image on `navy-800`, then a text block under a 2px `amber-600` hairline: name in Marcellus at 1.5rem, place and year at weight 500, a quiet detail line. No border, no shadow, no hover lift.
- **Icon tile:** a 2.75rem square of `navy-800` holding an `amber-500` line icon, used beside contact methods and locality facts.

### Inputs / Fields
- **Style:** white ground, 1px `steel-200` border, 2px radius, minimum height 3rem, label above at 0.875rem weight 600. Optional fields say "optional" in `ink-soft` at weight 400.
- **Hover / Focus:** border turns `steel-500` on hover; on focus the border turns `navy-800` with a 3px amber ring at 45%.
- **Error:** border turns `danger`; a message in `danger` at 0.875rem appears beneath the field and is tied to it with `aria-describedby`. Errors clear as the visitor types.
- **Consent:** a native checkbox with `accent-color: navy-800` beside the consent sentence at 0.8125rem in `ink-soft`.
- **Compact variant:** for a first viewport: name, mobile, consent and the button only. The full variant adds optional email and, where asked for, a message.
- **Success:** the form is replaced by a navy tick disc with an amber tick, "Thank you, [first name]." and a phone number for those who would rather call now.

### Navigation
- **Header:** fixed, transparent over imagery, solid `navy-900` with a faint steel bottom border after 24px of scroll. Logo lockup at the left (2.75rem high, 3.1rem from 60rem). Links are white, uppercase, 0.875rem at weight 500 with 0.12em tracking; a 1px amber underline draws from the left on hover and stays on the current page. At the right: the phone number (from 72rem) and a shorter primary button.
- **Mobile menu:** below 60rem a full-height `navy-950` panel. Links in Marcellus at 1.75rem separated by faint steel hairlines; a primary and a ghost button pinned at the bottom.
- **Phone action bar:** below 48rem, a fixed bottom bar on `navy-950` with a 1px amber top edge and three cells: Call, WhatsApp, and Enquire. Enquire is the amber-filled cell.

### Track-record strip
Four figures on an amber hairline: each figure in Mukta 500 lining tabular numerals in `amber-500`, with a small `steel-100` caption beneath. Two columns on phones, four from 60rem. The figures are present from the first frame; only the hairline is drawn.

### Closing enquiry band
The dusk image again under the heavier scrim: a heading, the amber rule, a lede, the phone number at `clamp(1.75rem, 3.6vw, 2.5rem)` in amber figures, a ghost WhatsApp button, and the full enquiry card on the right.

### Placeholder marks
- **Text:** content still to be supplied is wrapped in `todo()` in the content file and rendered with a 2px dotted `amber-600` underline and a help cursor.
- **Images:** an empty asset slot shows authored vector artwork in the palette (dusk skyline, three city blocks, facade, locality map) with a small dashed-amber "Placeholder art" tag naming the slot.
- **Switch:** both are controlled by one setting, `showPlaceholderMarks`. A production build stops with a list of what is missing if the marks are off while placeholders remain or the form has no destination.

### Scroll arrivals
Content is visible by default. Motion is added only when scripting is available and the visitor has not asked for reduced motion. Each kind of content arrives in its own way, all on `cubic-bezier(0.16, 1, 0.3, 1)`:
- **Title:** the line rises 0.4em out of a clip mask (1.1s).
- **Rule:** the amber hairline is drawn from the left (1.2s, after 0.35s).
- **Image:** the picture is uncovered from the top (1.3s) while it settles from 1.1 scale (2s).
- **Row:** the hairline above the row is drawn (1.1s), then the row's content fades in (0.9s, 0.3s later).
- **Plain:** running text fades in (1s) and does not travel.

Siblings stagger by 0.1s to 0.14s. In a first viewport the image settles from 1.07 scale over 2.8s and the rule is drawn once; the enquiry card and the figures do not animate.

## Do's and Don'ts

### Do:
- **Do** keep amber to linework, numerals and the single filled action. Use `amber-500` on navy, `amber-600` on light grounds, `amber-800` for small amber text on light grounds.
- **Do** set every phone number, count, area and time with `--font-figures` (Mukta 500, lining tabular figures).
- **Do** put a navy scrim (`rgba(3, 26, 38, a)`) between any photograph and any text, and give ghost buttons their 72% navy wash.
- **Do** follow the heading order: heading, amber rule (4.5rem), lede. One rule per heading block.
- **Do** keep an enquiry route visible: the pinned card in a first viewport, the closing band, and the phone action bar below 48rem.
- **Do** keep content visible without scripting and add arrivals only under `prefers-reduced-motion: no-preference`, using the arrival that matches the kind of content.
- **Do** mark anything not yet supplied with `todo()` so it shows the dotted amber underline; use authored placeholder art with its tag for empty image slots.
- **Do** switch project detail on `project.rera.number`: before registration, show only the name, the locality, "Coming soon" and the enquiry form.

### Don't:
- **Don't** use amber as a section, card or band ground, or as a gradient.
- **Don't** set digits in Marcellus, and don't fake a bold or italic Marcellus.
- **Don't** use black for scrims, shadows or grounds; the darkest colour is `navy-950`.
- **Don't** add shadows to tiles, rows, buttons or sections. `--shadow-card` is for an object floating over imagery or a contrasting band.
- **Don't** round corners beyond 2px, and don't round surfaces at all.
- **Don't** animate the enquiry card in, and don't make any arrival loop, bounce or travel far.
- **Don't** show an unverified number, a price, a plan, a unit count or a possession date as if it were real. An unmarked placeholder is a defect.
- **Don't** place more than one filled amber action in a single view.
