# Suncoast Drivers (https://www.suncoastdrivers.com/)

Note: the main crawl labelled /hire-drivers as "drivers" (it is actually the carrier page). A one-page supplementary crawl of the real driver page /driving-jobs is in `../suncoast-jobs/`. The sitemap was fetched with curl (8 URLs total).

## Snapshot — audience mix (drivers vs carriers), positioning in one line, platform/tech
- Audience: about 75% carriers, 25% drivers. Nav leads with "Hire Drivers", has a persistent orange "REQUEST DRIVERS" button, and only one driver item ("Driving Jobs").
- Positioning: a new, nationwide CDL A/B and non-CDL driver staffing and "workforce solutions" brand (temp, temp-to-hire, direct hire, payroll/HR, compliance).
- Platform: Wix (Studio/Editor X: React, parastorage, wixstatic). Only 8 pages. Very likely launched recently (the site has no blog and no dated content).

## Homepage layout — section order top to bottom; hero headline/subhead (short quote); primary CTAs; visual style (colors, imagery, density)
1. Header: logo, 6 nav links, orange "REQUEST DRIVERS" button
2. Hero: H1 "DRIVERS MOVE BUSINESS. WE KEEP DRIVERS MOVING." over an office photo of a branded recruiter. Sub: nationwide CDL and non-CDL staffing "built around your operation".
3. CTA row below the hero: "REQUEST DRIVERS" (orange solid) + "FIND DRIVING JOBS" (outline)
4. Navy proof strip: Nationwide Driver Staffing · CDL A • CDL B • Non-CDL · Temp-to-Hire Specialists · Safety & Compliance Support
5. Problem section: "AN EMPTY DRIVER SEAT DOESN'T JUST SIT EMPTY." + truck/dock photo → "Explore our solutions"
6. "Our Solutions" 6-item grid (Driver Recruiting, Temp-to-Hire, Safety & DOT Compliance, HR & Onboarding, Payroll & Administration, Workforce Management) → "View all solutions"
7. "For Drivers" split: "YOUR NEXT ROUTE STARTS HERE." → "View driving opportunities"
8. "Why Suncoast" 4 points (Transportation focused, Flexible, People behind the process, Built for compliance)
9. "Our People: Experience behind every driver placement" (text only, no people shown)
10. Closing CTA band: Request Drivers / Contact our team
11. Navy footer (employers vs drivers columns, email, FB/IG)
- Style: navy + bright orange + white. Heavy uppercase Montserrat headlines, generous whitespace, modern B2B SaaS feel. Imagery is clearly AI-generated (logo-branded caps and shirts, golden-hour docks, a "team" line-up). Some body text is justified with visible word gaps.

## Driver funnel — how a driver applies (steps, number and list of form fields, ATS/vendor), job board? card fields? filters? pay shown?
- /driving-jobs: H1 "YOUR NEXT ROUTE STARTS HERE." CTAs: Contact a Recruiter, Join Our Driver Network, Search Jobs, Apply with Suncoast. Feature strip: CDL & Non-CDL, Local & Regional, Flexible Work, Nationwide. 3 cards: Local Routes / Flexible Assignments / Career Opportunities.
- No job board, no job listings, no pay, no requirements, no application form on the site (no external ATS link found; the internal link list contains only the 8 pages). The practical path is the general contact form.
- Contact form (shared by drivers and carriers), 7 fields: First name*, Last name*, Email*, City/State*, Phone, Company name, Message*.
- No phone number anywhere on the site. Email only (info@).
- No mention of OTR, lease-purchase, SAP, CPM or home time.

## Carrier funnel — how a carrier inquires; form fields; services pitched
- "Request Drivers" appears in the header, hero, footer and every page's closing band and goes to /request-drivers (not crawled), plus the same 7-field contact form.
- Services: temporary staffing, temp-to-hire, direct hire, dedicated driver programs, multi-location support, CDL and non-CDL placement, DOT compliance/qualification, HR and onboarding, payroll and administration, workforce scaling. An /industries page exists.
- The pain-led framing is good ("When a driver position goes unfilled… Overtime climbs. Customers feel it."), but there are no numbers, process steps, pricing model or SLA.

## Copy & messaging — tone, top value props, claims and stats used, recurring words/phrases (use the keyword data)
- Tone: confident, punchy B2B headlines; the body is generic and interchangeable ("built around your operation" appears 5 times).
- Quality red flag: the About page contains leaked AI-prompt text in the live copy: "Keep the exact formatting you already created. No new design work."
- Value props: transportation-only focus ("Driver staffing isn't one service among many"), flexibility, compliance, responsiveness, national reach with personal service.
- Claims/stats: none. No years, placements, client count or rating.
- Top words: drivers, driver, staffing, workforce, support, solutions, moving, CDL, recruiting, keep, built. Phrases: "driver staffing", "built around", "workforce support", "request drivers", "staffing recruiting", "workforce solutions".

## SEO — title + meta description quality, H1 use, schema types, sitemap size and page types (location pages? blog? job pages?), keyword themes they target
- Titles and meta descriptions are clean and well-sized on every page ("Suncoast Drivers | Nationwide CDL & Non-CDL Staffing", "Hire CDL & Non-CDL Drivers | Suncoast Drivers", "CDL & Non-CDL Driving Jobs | Suncoast Drivers"). One H1 per page, but the H1s are slogans.
- Schema: only WebSite on the home page; none on inner pages. No Organization, LocalBusiness, JobPosting or FAQ. No og:image.
- Sitemap: 8 URLs (home, hire-drivers, driving-jobs, driver-staffing-solutions, industries, about, contact-us, request-drivers). No blog, no location pages, no job pages.
- Themes: CDL and non-CDL staffing, hire drivers, driver staffing solutions, driving jobs. Very thin topical coverage.

## Trust signals — reviews, awards, years in business, logos, guarantees
- Effectively none: no phone, no address, no team names or photos (the "Our People" section has no people), no reviews, testimonials, client logos, certifications, years or stats. Only Facebook/Instagram icons.
- AI-generated photography with the logo on clothing may read as fake to drivers.

## Design & UX quality — mobile problems, speed (LCP, KB, requests), accessibility red flags (missing alt, tiny tap targets), clutter
- Home: LCP 0.92s but 2,373 KB and 135 requests (Wix bloat). Inner pages 290–500 KB, 130–156 requests, LCP about 1.0–1.2s. CLS excellent (≤0.01).
- Mobile: the best of group B. "Request Drivers" sits in the header, the hero is followed by two big CTAs, the proof strip stacks cleanly, there is no horizontal scroll and only 1 small tap target. The hero headline is small on mobile and overlaps the photo.
- Accessibility: alt text present (0 missing on most pages). Thin grey body text on light backgrounds; justified paragraphs.
- Clutter: low. Consistent section rhythm (eyebrow label → big uppercase H2 → short copy → CTA).

## Tracking & tools — pixels, chat widgets, ATS/form vendors
- No GA, GTM, Meta or other pixels detected (Wix native analytics only, if any). No chat widget.
- "lever" in the ATS check is almost certainly a false positive from Wix code. Forms are Wix native. No ATS.

## Strengths worth matching
- Modern visual system: bold uppercase headlines, navy/orange contrast, eyebrow labels, a consistent CTA pair
- A persistent "Request Drivers" header button and a closing CTA band on every page
- Pain-first carrier framing ("An empty driver seat doesn't just sit empty") and a clear 6-service grid
- Clean titles and meta descriptions, one H1 per page, good CLS, strong mobile layout

## Weaknesses we can beat
- No job board, pay, requirements or real application, so drivers have nothing to act on
- Zero trust: no phone, address, people, reviews or numbers; AI imagery
- Leaked AI-prompt text in live copy; generic copy that could fit any staffing firm
- Thin SEO (8 pages, almost no schema, no blog, location or job pages)
- Heavy Wix page weight (2.4 MB home) and no tracking, so no retargeting

## Scores (1–5) — design, copy clarity, driver funnel, carrier funnel, SEO, trust, mobile & speed (one line each with a 3–8 word reason)
- Design: 4 — modern and consistent, but AI stock imagery
- Copy clarity: 3 — punchy headlines, generic body, leaked prompt
- Driver funnel: 1 — no jobs, no apply, contact form only
- Carrier funnel: 3 — CTAs everywhere, no proof or process
- SEO: 2 — clean metas, but 8 pages, no schema
- Trust: 1 — no phone, people, reviews or stats
- Mobile & speed: 3 — great mobile layout, 2.4MB Wix bloat
