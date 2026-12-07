# Aditya Group website

Company website and project showcase for Aditya Group, with the upcoming Anant Shraddha (Bhandup, Mumbai) in focus. Built with [Astro](https://astro.build); it compiles to plain HTML and can be hosted anywhere.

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
| `/` | Home: the name over the city with the enquiry form beside it, what the name means, the company and its promises, Bhandup, a preview of past work, common questions |
| `/anant-shraddha/` | The project. Until a MahaRERA number is entered it shows only the name and what it means, the locality, "coming soon", what will be published on registration, and the enquiry form |
| `/past-work/` | Projects the partners delivered through their earlier firms, and those firms by name (the partners themselves are not named) |
| `/contact/` | Phone, WhatsApp, email, office and the enquiry form |
| `/disclaimer/` | Legal wording (a draft: have a lawyer review it) |

The project page was first published at `/anant-shradda/`, a misspelling. `public/_redirects` tells Netlify to send that old address to `/anant-shraddha/`, so links already shared keep working.

## Change the words

Every piece of content is in **`src/data/site.ts`**: phone numbers, the brand copy, the track-record figures, the earlier firms (`firms`), past projects, project details, the Bhandup facts and the legal lines.

Anything wrapped in `todo('...')` is a placeholder. On the site it has a dotted gold underline. Replace the text and remove the `todo( )` wrapper, and the underline goes away. The phone number, WhatsApp number, email and office address are already the real ones (`contact` at the top of the file); the office hours are still a placeholder. A track-record figure that is still a placeholder shows as an empty outlined slot, so it can never be read as a zero. When everything is filled in, set `showPlaceholderMarks` to `false`.

The brand copy (`brand` in the same file) is everything written in the partners' voice: the tagline "Faith finds its address in Bhandup.", what the two words of the name mean, the passage about the company, the six commitments under "What our name commits us to." (from "No corners cut. Anywhere." to "We come back and put it right."), the line set over their photograph ("A home is judged in its tenth monsoon, not on the day of handover.") and the "As standard" strip that closes them, the questions and answers, and the wording around the form. It speaks for the partners and makes promises in their name, including on build quality, possession dates and putting defects right, so it carries its own switch: set `brand.approvedByPartners` to `true` once they have read and agreed it. Change any line freely first.

As a safety net, `npm run build` stops with a list if `showPlaceholderMarks` is off while any of these is true:

- a placeholder is still on a page;
- a past project still has a stock photograph standing in for the real one;
- stock photographs are still standing in elsewhere and nobody has confirmed they may stay (`stockPhotosApproved`);
- the brand copy is unapproved;
- the Bhandup section is showing before registration and no one has decided whether it may (see below).

So a made-up number, someone else's building or unapproved wording cannot go live by accident. The build cannot see the Netlify dashboard, so it does not check the enquiry form: see the next section but one.

## Pictures

The site is built around photographs. Until Aditya Group supplies its own, free stock photographs stand in: they are in `src/assets/stock/`, with the photographers credited in `src/assets/stock/CREDITS.md`. While `showPlaceholderMarks` is on, each one carries a small "Stock photo" tag naming its slot.

To replace a picture, save your own file in `src/assets/media/` using the slot name (for example `hero-city.jpg`). The site then uses yours. **`ASSETS.md`** lists every slot, the size to supply, and a prompt for generating a bespoke picture with an image model if you prefer that to a photograph. No code changes are needed.

The six past-project slots (`past-01` to `past-06`) must be real photographs of the real buildings before launch; the build will not finish without them.

## The enquiry form

The site is hosted on Netlify, and [Netlify Forms](https://docs.netlify.com/manage/forms/setup/) collects the enquiries. There is no key to paste and no outside service. Two things are set once, in the Netlify dashboard for this site:

1. **Forms, then "Enable form detection".** Netlify looks for the form each time it deploys the site, so deploy once more after switching this on.
2. **Forms, then "Submission notifications", then "Add notification".** Choose email and enter the address that should receive enquiries. An address that is not a member of the Netlify team has to confirm once before the emails start.

Then send one test enquiry from the live site and check that it arrives. The build cannot check these two settings for you.

What to expect:

- Every enquiry is listed in the dashboard under Forms, in a form called `enquiry` (the name is `form.name` in `src/data/site.ts`). The forms on the first screen, at the foot of each page and on Contact all go into that one list.
- Each email has the subject "New enquiry: Anant Shraddha, Bhandup" and carries the name, mobile number, email, message, consent, and the page the enquiry was sent from.
- The form only delivers from the site as deployed on Netlify. In `npm run dev` it pretends to succeed so the thank-you state can be seen.

## The Bhandup section

The home page and the Anant Shraddha page include a section about Bhandup the suburb: its station, roads, the hills and lakes nearby, and what is being built. It describes the suburb, not the project, but shown beside a project that is not yet registered it can read as advertising. It is switched on so that you can see it. Ask your lawyer, then in `src/data/site.ts`:

- if it may stay before registration, set `localityApprovedByLawyer` to `true`;
- if not, set `showLocalityBeforeRegistration` to `false`. It returns by itself once the project is registered.

## Switch on the full project page

Anant Shraddha is not yet registered with MahaRERA, so the site shows only its name and what the name means, its locality and "coming soon", and collects interest. It says nothing about the homes themselves. This is deliberate.

Once the project is registered:

1. Enter the number in `project.rera.number` in `src/data/site.ts`.
2. Save the MahaRERA QR code as `src/assets/media/rera-qr.png`.
3. Fill in the project details just below it in the same file, and supply the project pictures listed in `ASSETS.md`.

The project page then shows the full version, with the registration number, MahaRERA's web address and the QR code at the top right, and the footer and disclaimer change to the registered wording. To prepare that page beforehand, run `npm run dev` and open `/preview/anant-shraddha/`. That preview address does not exist on the live site.

## Before going live

- Replace every placeholder and supply the past-project photographs, then turn `showPlaceholderMarks` off. The build tells you if anything is still open.
- Switch on form detection and the email notification in Netlify, and send a test enquiry from the live site (see "The enquiry form" above).
- Set `site` in `astro.config.mjs` to the live web address.
- Have the partners read the brand copy and the six commitments, then set `brand.approvedByPartners` to `true`.
- Have a lawyer confirm the pre-registration pages as a whole and the disclaimer page, and decide the Bhandup section (above). The line at the top of the Anant Shraddha page (`project.teaser`) gives only the name, the company and the locality. An earlier version added "a residential redevelopment"; put that back only if the lawyer agrees it can be said before registration.
- Decide which stock photographs to keep, then set `stockPhotosApproved` to `true`. They are free to use commercially, but none of them shows Anant Shraddha or any Aditya Group building, and the disclaimer says so. Look hardest at the skyline behind the name on the first screen: it is a general view of the city, and no tower in it is the project.
- Check the six "Within reach" distances in the Bhandup section (`bhandup` in `src/data/site.ts`) on Google Maps, by road from Bhandup station, and refresh the three "Being built" status tags and the month in the caption to match the latest news on the works.
