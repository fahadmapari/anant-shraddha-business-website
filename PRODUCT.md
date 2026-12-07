# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro static site (user accepted the recommendation, 2026-12-03). Compiles to plain HTML; no server. Deploy target not yet chosen.

## Users

Confirmed by the user: people who should "call or fill the form regarding the Anant Shraddha project", plus anyone wanting to know who Aditya Group is.

Inferred, not yet confirmed: home buyers and their families looking in Bhandup and Mumbai's central suburbs, arriving from a hoarding, a broker, a WhatsApp forward or a search, mostly on a phone, asking "who is this developer and can I trust them?".

## Product Purpose

A business website and project showcase for Aditya Group, a real-estate developer. It tells visitors about the company and keeps the upcoming project, Anant Shraddha in Bhandup, Mumbai, in focus. Success is a phone call or a submitted enquiry form about Anant Shraddha.

## Positioning

Aditya Group's partners bring collective real-estate experience across Thane, Kalyan and Mumbai, and the site leads with that experience.

**Do not present Aditya Group as a new company (user, 2026-12-04):** "We don't want highlight that it is a new company." No "new", "young", "first project" or "where it begins" in the copy. This does not license the opposite claim: the earlier projects were delivered by the partners through their earlier firms, and the copy must keep saying so wherever those projects are shown.

## Operating Context

- Anant Shraddha is the firm's only project and it is upcoming. It is residential apartments and a redevelopment.
- A separate portfolio / previous projects page presents the partners' earlier work. It names the earlier firms the projects were delivered under and does not name the partners themselves (user, 2026-12-04: "we dont want to name the partners instead the firm names"). The firm names have not been supplied yet and ship as placeholders.
- The site is deliberately small: few sections, but it must not look empty. "Convey more with less."
- Pictures: free stock photographs stand in until the firm supplies its own (user, 2026-12-04: "Free stock photos"). Prompts for bespoke replacements ship in ASSETS.md.

## Capabilities and Constraints

- Pages: home (company plus project in focus), the Anant Shraddha project, previous projects / portfolio, and a way to enquire and call from everywhere.
- **MahaRERA: not applied yet (user, 2026-12-03).** Until a registration number exists the site treats Anant Shraddha as coming soon: it collects "register your interest" only, and shows no prices, floor plans, unit counts, possession promises or booking language. A pre-registration disclaimer is shown. Slots for the MahaRERA number and QR code are reserved so the full project details can be switched on later.
- The site is hosted on Netlify and the enquiry form is collected by Netlify Forms (form detection and the email notification are set in the Netlify dashboard). The phone number and email are the real ones (user, 2026-12-04); WhatsApp uses the same number until told otherwise.
- Address (user, 2026-12-06): the project stands at Plot No. 8, Friends Colony, CTS No. 1033 of Village Bhandup, B. V. Juvekar Marg, Bhandup (East), Mumbai 400 042, and the same address is Aditya Group's office. The site shows it without the CTS number, which is a land-record reference, not part of a postal address. The plot is in Bhandup East, not West.
- Undecided / not yet supplied: office hours, configurations, storeys, possession date, deploy target, form service.

## Brand Commitments

- Names: "Aditya Group", "Anant Shraddha". The project name ends "-ddha" (user correction, 2026-12-04); the site first carried it as "Shradda", which is wrong and must not come back. The page address is `/anant-shraddha/`, and the old address redirects to it.
- Logo: `logo.png` (640x640 transparent PNG). A circular badge with the wordmark "aditya" in Latin letters hung from a Devanagari-style headline bar, "Group" beneath, and an A-shaped mark made of an amber stroke and a steel-blue wing.
- The user asked for the design to use the logo's colours: deep teal-navy (about #003048), saffron amber (about #F8A800), steel blue (about #307088).
- Visual direction (user, 2026-12-04, third and current): the category standard, played straight. History the same day: the first build "lacks marketing and there is no appeal"; the second (enamel name plates, a marigold toran and flat drawings on a blue wall) "looked drawn, not real" and "didn't feel premium". The user then saw three first-screen mock-ups built on real photographs and chose the classic premium one: navy and gold, photography first, the enquiry form in the first screen. This is a standing preference: familiar, premium and photographic over novel or illustrated.
- Brand copy (builder, 2026-12-04, awaiting the partners): the user allowed all copy to be rewritten and did not want the earlier site's wording carried over. Tagline "Faith finds its address in Bhandup."; अनंत श्रद्धा, anant "without end", shraddha "faith"; "Years of building homes, under one name." (replacing "New on the hoarding. Not new to the work.", which the user rejected the same day for stressing that the company is new); Aditya as the Sanskrit name for the sun; three promises in the partners' name. Kept in `brand` in src/data/site.ts behind an approval switch. Revised 2026-12-07 (user): registration and paperwork promises "feel expected" and became an "As standard" strip; the user then chose, from rendered options, six commitments on a dark photographic block under the line "A home is judged in its tenth monsoon, not on the day of handover." The six still await the partners.
- Quality bar: delegated to the builder ("you select"). Chosen: Lodha, Piramal Realty, Rustomjee. With the category standard now the chosen direction, their craft level is the bar.
- Pre-registration posture (user, 2026-12-03): "name, locality, enquire". Until a MahaRERA number is added, the site says nothing about the homes themselves: no configuration, price, plan, amenity, possession date, render or booking language. The full project page is built but stays switched off until the number is entered. The user was told this needs their lawyer's confirmation. The current build adds the meaning of the name, the company's story and promises, a list of what will be published on registration, and a section about Bhandup the suburb. That section is on so the user can see it, and the launch build stops until a lawyer has approved it or it is switched off.

## Evidence on Hand

- The logo, and free-licence stock photographs (credited in src/assets/stock/CREDITS.md). None shows the project or any building by the firm or its partners.
- Absent, and not to be fabricated: years of experience, number of projects, area delivered, families housed, names or photos of past projects, the names and details of the earlier firms, testimonials, awards, RERA numbers, project renders, plans, prices and contact details. These ship as clearly marked placeholders.

## Product Principles

1. The project is the headline; the company is the reason to believe it.
2. Say only what is true today. A marked placeholder beats an invented claim.
3. One action everywhere: call, or register your interest.
4. Fewer sections, each one doing real work.
5. Stay inside the pre-registration rules until MahaRERA says otherwise.
