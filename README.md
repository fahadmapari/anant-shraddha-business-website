# Aditya Group website

Company website and project showcase for Aditya Group, with the upcoming Anant Shradda (Bhandup, Mumbai) in focus. Built with [Astro](https://astro.build); it compiles to plain HTML and can be hosted anywhere.

## Run it

```
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the finished site to dist/
npm run preview    # serves dist/ locally to check the build
```

Needs Node 22.12 or newer. Astro is pinned to 7.3.x because newer releases need Node 22.23.4 or later; after upgrading Node, run `npx @astrojs/upgrade`.

## Pages

| Address | What it is |
|---|---|
| `/` | Home: the project, the company, a preview of past work |
| `/anant-shradda/` | The project. Until a MahaRERA number is entered it shows only the name, the locality, "coming soon" and the enquiry form |
| `/past-work/` | Projects the partners delivered through their earlier firms, and the partners |
| `/contact/` | Phone, WhatsApp, email, office and the enquiry form |
| `/disclaimer/` | Legal wording (a draft: have a lawyer review it) |

## Change the words

Every piece of content is in **`src/data/site.ts`**: phone numbers, the track-record figures, partners, past projects, project details and legal lines.

Anything wrapped in `todo('...')` is a placeholder. On the site it has a dotted amber underline. Replace the text and remove the `todo( )` wrapper, and the underline goes away. When everything is filled in, set `showPlaceholderMarks` to `false`.

The Call and WhatsApp links are placeholders too (`phoneDigits` and `whatsappDigits`), and so are the three "how we work" commitments on the home page: they are promises made in the partners' name, so keep the wrapper until the partners have agreed the wording.

As a safety net, `npm run build` stops with a list if `showPlaceholderMarks` is off while a placeholder is still on a page, or while the enquiry form has no access key. A made-up number cannot go live by accident.

## Add pictures and 3D

Save files in `src/assets/media/` using the slot names listed in **`ASSETS.md`**, which also has the prompts for generating them. No code changes needed.

## Connect the enquiry form

The form posts to [Web3Forms](https://web3forms.com) by default. Create a free access key there using the email address that should receive enquiries, and paste it into `form.accessKey` in `src/data/site.ts`. Until then the form shows a "not connected" note, and in `npm run dev` it pretends to succeed so the thank-you state can be seen.

Any service that accepts a JSON POST works: change `form.endpoint`.

## Switch on the full project page

Anant Shradda is not yet registered with MahaRERA, so the site shows only its name, its locality and "coming soon", and collects interest. This is deliberate. The map of Bhandup and the connectivity facts are part of the full page and stay off until then as well.

Once the project is registered:

1. Enter the number in `project.rera.number` in `src/data/site.ts`.
2. Save the MahaRERA QR code as `src/assets/media/rera-qr.png`.
3. Fill in the project details just below it in the same file.

The project page then shows the full version, with the registration number, MahaRERA's web address and the QR code at the top right, and the footer and disclaimer change to the registered wording. To prepare that page beforehand, run `npm run dev` and open `/preview/anant-shradda/`. That preview address does not exist on the live site.

## Before going live

- Replace every placeholder and connect the enquiry form, then turn `showPlaceholderMarks` off. The build tells you if anything is still open.
- Set `site` in `astro.config.mjs` to the live web address.
- Have a lawyer confirm the pre-registration wording and the disclaimer page.
- Confirm the three "how we work" commitments on the home page with the partners (`about.commitments`), then remove their `todo( )` wrappers.
- Check the Bhandup distances against the actual site.
