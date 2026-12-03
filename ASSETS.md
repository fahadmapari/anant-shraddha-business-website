# Assets to generate for the Aditya Group website

The site ships with placeholder artwork in every image slot. Each slot has a name. To replace a placeholder, save your file in `src/assets/media/` using the slot name as the file name, then refresh the page. Nothing in the code needs to change.

| You save | The site shows |
|---|---|
| `<slot>.jpg`, `.png`, `.webp` or `.avif` | a still image, resized and compressed automatically |
| `<slot>.mp4` or `.webm` | a silent, looping video (add an image with the same name as its poster) |
| `<slot>.glb` | an interactive 3D model that rotates slowly and can be dragged |

If a slot has more than one file, the 3D model wins, then the video, then the image.

## Rules for every asset

- **Palette.** Deep teal-navy `#062F45`, saffron amber `#F8A800`, steel blue `#307088`, pale blue-grey `#DCE8ED`, white. Amber is the accent, never the whole picture.
- **No text, logos, watermarks or signage** inside any image. The site sets all words itself.
- **No people's faces and no recognisable real buildings or brands.**
- **Until Anant Shradda has a MahaRERA number, no asset may show the proposed building.** No tower render, no elevation, no floor plan, no amenity view. The slots in the first two sections below are deliberately about the city and the company, not the project.
- Generated pictures of Bhandup are illustrations, not photographs. The footer already says images are for representation only.

---

## 1. Needed now

### `hero-dusk` — the background of the home page, the Anant Shradda page and the closing enquiry band

- **Type:** image. Optionally also a video.
- **Size:** 2880 x 1620 px (16:9), JPG or WebP.
- **How it is used:** full screen, under a dark navy tint, on the home page and the Anant Shradda page. The headline sits in the left two-thirds, the enquiry form covers the right third, and a row of figures covers the bottom 15%. On phones only the middle third of the picture is visible. The same picture, tinted much darker, also sits behind the enquiry band that closes each page.
- **So:** let the buildings rise well up the frame in the left and centre, to about two-thirds of its height, as dark silhouettes. The white headline should sit against architecture, not against empty sky. Keep the brightest part of the sky low and slightly left of centre, and put nothing important in the right third or along the bottom edge.

**Image prompt**

> Wide cinematic photograph of a Mumbai suburban skyline at dusk, seen from a slightly elevated viewpoint close to the buildings. A dense cluster of residential towers of different heights rises through the left and centre of the frame, the tallest reaching about two-thirds of the way up, all as dark teal-navy silhouettes with scattered warm window lights just coming on. Lower mid-rise blocks and a line of forested hills fill the gaps and the right-hand side. The sun has just set slightly left of centre, leaving a band of saffron-amber glow low on the horizon between the buildings, fading upward into steel blue and then deep teal-navy at the top of the frame. Clear, calm sky above the towers with a few thin clouds. No single building stands out as the subject. Moody, quiet, premium real-estate photography. Colour palette limited to deep teal-navy, steel blue and saffron amber. Long lens, sharp detail, no lens flare. No text, no logos, no watermark, no people, no recognisable landmark buildings. 16:9.

**Video prompt (optional, save as `hero-dusk.mp4`)**

> The same scene as a locked-off shot: Mumbai suburban skyline at dusk, deep teal-navy sky with a saffron-amber band on the horizon. Very slow, subtle motion only: thin clouds drifting, window lights coming on one by one, faint heat haze. No camera movement, no cuts. Seamless 10-second loop, 1920 x 1080, no audio, no text.

Keep the video under 4 MB. Save a still frame as `hero-dusk.jpg` too: it shows while the video loads, and the closing enquiry band always uses the still.

### `three-cities` — the 3D element beside "A new name. Experienced hands."

- **Type:** best as a 3D model (`.glb`). An image or a turntable video also works.
- **How it is used:** on a pale blue-grey background (`#F2F6F7`), in a wide box about three times as wide as it is tall. The words Thane, Kalyan and Mumbai are printed underneath by the site, left to right, so the three groups must be evenly spaced in a row in that order.

**3D model prompt (for a text-to-3D tool)**

> A stylised architectural scale model: three separate square plinths in a row, evenly spaced, each carrying a small cluster of four to six simple apartment buildings as clean rectangular blocks, like a matte clay or card architect's model. Left plinth: mid-rise blocks. Middle plinth: lower, broader blocks. Right plinth: the tallest blocks. Colours are flat and matte: deep teal-navy, steel blue, pale blue-grey and white. Exactly one building is saffron amber: the tallest tower on the right-hand plinth. No windows, no textures, no text, no trees, no people, no vehicles. Low-poly, clean edges.

Export as GLB with colours baked in, under 5 MB, under 150,000 triangles, centred on the origin, Y axis up. Save as `three-cities.glb`.

**Image prompt (if you prefer a still; save as `three-cities.png`)**

> Isometric 3D render of an architect's scale model: three separate square plinths in a row, evenly spaced, each carrying a small cluster of simple rectangular apartment blocks in matte clay. Left plinth mid-rise, middle plinth lower and broader, right plinth tallest. Flat matte colours only: deep teal-navy, steel blue, pale blue-grey and white, with exactly one saffron-amber tower, the tallest, on the right-hand plinth. Soft studio light from the upper left, soft contact shadows directly under each plinth, transparent background. No text, no labels, no windows, no people, no vehicles. 2400 x 800 px.

The background must be transparent (PNG). If your tool cannot do that, ask for a flat `#F2F6F7` background instead.

**Turntable video (optional):** render the 3D model rotating slowly once in 12 seconds on a flat `#F2F6F7` background, 1600 x 540, seamless loop, no shadows on the backdrop. Save as `three-cities.mp4`.

### `anant-shradda-teaser` — the picture beside "Anant Shradda, Bhandup, Coming soon" on the home page

- **Type:** image, portrait.
- **Size:** 1600 x 2000 px (4:5), JPG or WebP.
- **Important:** this must be a picture of the neighbourhood, not of the project.

**Image prompt**

> Portrait-format photograph of a quiet, leafy residential street in a Mumbai suburb at golden hour. Mature rain trees and gulmohar line the road, low compound walls, a few mid-rise apartment buildings partly hidden by the trees, and forested hills visible in the far distance. Warm low sunlight from the left, long soft shadows, a slightly hazy sky that goes from pale amber near the horizon to steel blue above. Calm, lived-in, premium real-estate photography, natural colours leaning to teal-navy shadows and amber highlights. No text, no signboards, no logos, no faces, no single building as the hero of the shot. 4:5.

### `og-image` — the preview picture when the site is shared on WhatsApp

- **Type:** image, 1200 x 630 px, JPG or PNG.
- This one contains words, so it is better made in a design tool than by an image model: the reversed logo from `public/brand/lockup-on-dark.png` centred on flat `#062F45`, a short amber line beneath it, and "Anant Shradda, Bhandup. Coming soon." in white. It only takes effect once the live web address is set in `astro.config.mjs`.

---

## 2. Real photographs, not generated

### `past-01` to `past-06` — the partners' earlier projects

Use real photographs of the real buildings. A generated picture of a named, existing building would mislead visitors.

- Landscape 4:3, at least 1600 x 1200 px, JPG.
- Daylight or early evening, the whole building in frame, vertical lines straight.
- The file name must match the `image` value for that project in `src/data/site.ts`. Add more projects there and continue the numbering (`past-07`, and so on).

---

## 3. Only after MahaRERA registration

These slots are on the full project page, which stays switched off until the registration number is entered in `src/data/site.ts`. You can preview that page while running the site locally at `/preview/anant-shradda/`.

Everything here represents what buyers are being sold, so it should come from the project architect's drawings and 3D model, not from an image model's imagination. The prompts below are briefs for the rendering studio.

### `rera-qr`

The QR code downloaded from the project's MahaRERA page, saved as `rera-qr.png`. It appears beside the registration number at the top right of the project page.

### `anant-shradda-hero` — project page background

2880 x 1620 px. Brief: the building at dusk from street level across the road, three-quarter view, the full height in frame with sky above, warm light in some windows, real neighbouring buildings shown faithfully, deep teal-navy sky with an amber horizon to match the home page. Keep the top-right corner quiet: the MahaRERA plate sits there.

### `anant-shradda-model` — the 3D building

A `.glb` exported from the architect's model (SketchUp, Revit or Rhino can all export it), simplified to under 8 MB, with the neighbouring plots as plain grey blocks. Visitors can drag to rotate it. A still render, 1600 x 1200 px, works in the same slot.

### `anant-shradda-gallery-01` to `-03`

1600 x 1200 px each (4:3). Suggested set: the entrance lobby, a typical living room with its view, and the terrace or main amenity. Add more by adding rows to `gallery` in `src/data/site.ts`.

---

## Also worth supplying

- **The logo as a vector file** (SVG, AI or PDF). The header currently uses a crop of `logo.png`, which is sharp on screens but cannot be enlarged for print.
