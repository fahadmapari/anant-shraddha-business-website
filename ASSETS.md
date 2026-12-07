# Pictures for the Aditya Group website

The site is built around photographs. Every picture space ("slot") has a name. Right now each slot is filled by a free stock photograph from `src/assets/stock/`, credited in `src/assets/stock/CREDITS.md`. To replace one, save your own file in `src/assets/media/` using the slot name as the file name, then refresh the page. Nothing in the code needs to change, and the stock file can stay where it is.

| You save in `src/assets/media/` | The site shows |
|---|---|
| `<slot>.jpg`, `.png`, `.webp` or `.avif` | your picture, resized and compressed automatically |
| `<slot>.mp4` or `.webm` | a silent, looping video (add an image with the same name as its poster) |
| `<slot>.glb` | an interactive 3D model that rotates slowly and can be dragged |

While `showPlaceholderMarks` is on, a stock picture carries a small "Stock photo" tag with its slot name, so you can see what is yours and what is not.

## Rules for every picture

- **Photographs, or pictures that pass for photographs.** No illustrations, no flat graphics. The site is navy and gold: deep blue shadows and warm, low light sit best.
- **No text, logos, watermarks or signage** inside any picture. The site sets all words itself.
- **No recognisable buildings by other developers, and no faces.** Hands, silhouettes and distant skylines are fine.
- **No religious symbols.** Lamps, marigolds and rangoli are welcome; deities and sacred signs are not, so that every family sees its own home.
- **Until Anant Shraddha has a MahaRERA number, no picture may show the proposed building,** inside or out: no tower render, elevation, floor plan, interior, amenity or view from a window.
- The first screen and the enquiry band put white words over the left half of the picture under a navy tint. Keep the left half calm and the interest on the right.

---

## 1. On the site today

These slots are filled with stock photographs. They can stay, but a picture made for Aditya Group will always be stronger. Each has a prompt for an image model.

### `hero-city` — the first screen

- **Where:** behind the name on the home page and the Anant Shraddha page, and in the share picture.
- **Size:** 2880 x 1620 px (16:9), JPG.
- **Now:** a city skyline at first light, by Harsadh Vikhaas Rajesh Kumar.

> Wide photograph of a Mumbai suburban skyline at first light, taken from a rooftop with a long lens. Dozens of residential towers of different heights fill the lower two-thirds of the frame, their east faces catching warm amber sun while the streets below are still in blue shadow. No single building stands out. The sky is a deep, clean blue-grey with a faint warm band at the horizon. Trees and low roofs between the towers. The left half of the frame is darker and calmer than the right. Natural colour, sharp detail, slight morning haze, no lens flare. No text, no logos, no people, no recognisable landmark. 16:9.

### `name-lamps` — beside "A name that is also a promise."

- **Size:** 1600 x 2000 px (4:5), subject in the centre (phones crop it to 4:3).
- **Now:** floating candles and marigolds in a brass bowl, by Suhas Hanjar.

> Close photograph, from above and slightly to one side, of a wide brass urli filled with water at dusk. Small lit oil lamps and whole marigold flowers float on the water; their flames reflect in it. The rim of the brass bowl glows warm; everything beyond it falls into deep shadow. Shallow depth of field, rich orange and gold against near-black. No hands, no text, no religious symbols. 4:5.

### `people-hands` — beside "Years of building homes, under one name."

- **Size:** 2000 x 1333 px (3:2).
- **Now:** a hand drawing a plan beside a scale rule, by Daniel McCullough.

> Close photograph of an older man's hands at a wooden desk, drawing on a large sheet of architectural drawings with a pencil, a triangular scale rule and a rolled drawing beside him. Shirt sleeves rolled, a plain watch, no face in frame. Soft window light from the left, deep blue shadow on the right. The drawings are out of focus enough that no plan can be read. Calm, exact, lived-in. No text, no logos. 3:2.

### `people-site` — behind the commitments, under "What our name commits us to."

- **Size:** 2400 x 1600 px (3:2). It runs edge to edge under a navy tint, cropped wide on a desktop and tall on a phone, so keep the people in the centre. A line of white text sits over its lower left.
- **Now:** builders on a scaffold at dusk, by Abhishek Kirloskar.

> Photograph of a building under construction in an Indian city at dusk, seen from a neighbouring roof. Five or six workers and an engineer in helmets stand talking on an open floor slab, in silhouette against a soft pink-amber sky, with steel bars and scaffolding rising behind them. No faces can be made out. Quiet, dignified, end of the working day. No text, no logos, no hoardings. 3:2.

### `bhandup-lake` — the Bhandup section

- **Size:** 2400 x 1500 px (16:10).
- **Now:** an aerial view of a lake and hills beside the city, by Zoshua Colah.
- **Best replaced with real photographs** of the hills, lakes and streets around Bhandup, taken for Aditya Group. A generated picture of a named place is a poor substitute; if you do generate, keep it general:

> Aerial photograph, early morning, of the green eastern edge of a large Indian city: a broad lake in the middle distance, forested hills rising behind it in blue haze, and a spread of mid-rise and high-rise homes in the foreground with a road curving between them. Clear blue sky, soft low sun from the right. No recognisable landmark, no text. 16:10.

### `enquire-keys` — behind the enquiry band at the foot of every page

- **Size:** 2400 x 1600 px (3:2). Words and the form cover both sides; the interest should sit just left of centre.
- **Now:** a hand holding keys by an open door, by Jakub Żerdzicki.

> Photograph of a hand holding a small bunch of house keys in a doorway, about to unlock a dark teak front door. Warm light spills from inside through the gap in the door on the right; the left of the frame is deep blue shadow. A brass handle catches the light. Shallow depth of field, no face, no text, no nameplate lettering. 3:2.

### `head-past` and `first-light` — the tops of the Past Work and Contact pages

- **Size:** 2400 x 1350 px (16:9) each.
- **Now:** cranes against a low sun, by Gena Okami; sunrise over hills, by Manu Kumar.

> `head-past`: Photograph of two tower cranes and a half-built residential tower in silhouette against a large, low, deep-amber sun and a dusty orange sky. Dark, simple, graphic. No text, no logos. 16:9.

> `first-light`: Photograph of sunrise over layered, forested hills at the edge of an Indian city. A pale amber sky above, ridges in blue haze below, the nearest one almost a silhouette. No buildings, no people, no text. 16:9.

### `og-image` — the picture shown when the site is shared

Already made: `src/assets/media/og-image.png`, a screenshot of the site's own artboard. To remake it after changing the tagline or the first-screen picture, run `npm run dev`, open `/preview/share/og/` in a window 1200 x 630 and take a screenshot. It only takes effect once the live web address is set in `astro.config.mjs`.

---

## 2. Must be real photographs before launch

### `past-01` to `past-06` — the partners' earlier projects

The stock pictures in these slots are only there so the page does not look empty. They show light on walls and stairs, not buildings, and they must not go live: `npm run build` refuses to finish until each slot has a real photograph in `src/assets/media/`.

- Landscape 4:3, at least 1600 x 1200 px, JPG.
- Daylight or early evening, the whole building in frame, vertical lines straight.
- The file name must match the `image` value for that project in `src/data/site.ts`. Add more projects there and continue the numbering (`past-07`, and so on).

Do not generate these. A made-up picture of a named, existing building would mislead visitors.

---

## 3. Only after MahaRERA registration

These slots are on the full project page, which stays switched off until the registration number is entered in `src/data/site.ts`. You can preview that page while running the site locally at `/preview/anant-shraddha/`; empty slots show a labelled panel.

Everything here represents what buyers are being sold, so it should come from the project architect's drawings and 3D model, not from an image model's imagination.

| Slot | What to supply |
|---|---|
| `rera-qr` | The QR code downloaded from the project's MahaRERA page, as `rera-qr.png`. It appears beside the registration number at the top right. |
| `anant-shraddha-hero` | 2880 x 1620 px. The building in early-morning light, three-quarter view from across the road, real neighbours shown faithfully. Keep the top-right corner quiet: the MahaRERA card sits there. |
| `anant-shraddha-model` | A `.glb` exported from the architect's model (under 8 MB), which visitors can rotate, or a still render 1600 x 1200 px. |
| `anant-shraddha-gallery-01` to `-03` | 1600 x 1200 px each. Suggested: the entrance lobby, a typical living room with its view, and the main amenity. Add more by adding rows to `gallery` in `src/data/site.ts`. |

---

## Also worth supplying

- **The logo as a vector file** (SVG, AI or PDF). The site uses two PNG crops of `logo.png`, one for dark grounds and one for light, which are sharp on screens but cannot be enlarged for print or a hoarding.
- **A film.** A silent 10-second loop for `hero-city` (save as `hero-city.mp4`, under 4 MB, with a still as `hero-city.jpg`) would lift the first screen further: the same skyline, locked off, as the light arrives.
