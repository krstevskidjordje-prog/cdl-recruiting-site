# Road Warrior Staffing (https://roadwarriorstaffing.com/)

## Snapshot — audience mix (drivers vs carriers), positioning in one line, platform/tech
- Audience mix: about 50/50. The CTA pair "View Jobs" / "Hire Talent" repeats in every section. Employer content is diluted by the corporate-recruiting division, Road Warrior Professionals (RWP).
- Positioning: a nationwide trucking and logistics staffing firm (LA-founded 2019, trucking-focused since 2021). It covers CDL A/B/C, non-CDL, warehouse, dispatch, and executive search through RWP.
- Platform:
  - WordPress + Elementor
  - Rank Math-style sitemap (`post-type-*-sitemap`)
  - WP Defender
  - Forminator forms
  - GoHighLevel/LeadConnector (`link.msgsndr.com`) for SMS/CRM
  - Google Maps job map
  - site credit "Powered by Hometown Logistics"

## Homepage layout — section order top to bottom; hero headline/subhead (short quote); primary CTAs; visual style (colors, imagery, density)
1. Black header with dual logos (Road Warrior Staffing | RW Professionals); nav: Staffing Solutions ▾, RWP, Resources ▾, Blog, Request VOE, Contact; buttons "View Jobs" (red) and "Hire Talent" (outline).
2. Hero: dark photo of a warrior on horseback. H1 with a typing animation, "Your Logistics Staffing Partner And More|", which cycles to "For Non-CDL|" etc. The subhead is about connecting job seekers and employers. CTAs: View Jobs / Hire Talent. Below sits a category ticker (CDL • Non-CDL • Warehousing • Logistics • Supply Chain • Corporate…).
3. "What We Staff": two cards listing CDL A/B/C positions (flatbed, heavy haul, linehaul, LTL, OTR, reefer, yard hostler…) and non-CDL positions.
4. RWP division block (black and gold) for corporate and leadership roles.
5. "Why Partner With Road Warrior Staffing?": stats (70+ yrs staffing expertise, 50 yrs transportation, Nationwide) plus a Google reviews carousel (4.9 ★, 176 reviews).
6. "Ready to Hit the Road or Build Your Team?" CTA band.
7. Lead magnet: "Does Your Pay Scale Stack Up to the Market Average?", a free driver salary survey.
8. Black footer.

- Visual style: black / off-white / red, with gold for RWP. Bold modern sans, a good card system and generous spacing. It is the most polished of group C, but the warrior hero image is off-topic for truck drivers. The page is moderate length (5,300 px).

## Driver funnel — how a driver applies (steps, number and list of form fields, ATS/vendor), job board? card fields? filters? pay shown?
- **A real on-site job board** at `/jobs/` with 130 live jobs, a list on the left and a Google Map with pins on the right.
- 11 filters: City, State, Zip, Position Type, Employment, License Class, Experience, Equipment Type, Transmission, Endorsements (Hazmat), radius (25–1,250 mi).
- Job card fields: category pill (CDL Driver / Non-CDL / Customer Service / Office), pay in red at top right (hourly, weekly, CPM or % of load), the title stuffed with location and pay ("CDL-A OTR Reefer … | $1,500–$2,000+/Week | $10,000 Sign-On Bonus"), and the city.
- **Pay is shown on every card.** Job detail pages live at `/blog/jobs/<slug>/`. The apply step was not reached (no ATS detected on the page). Applications probably run through the job post's form or GoHighLevel. Indeed is referenced on the homepage.
- Driver extras: "Request VOE" (verification of employment) in the main nav, and dispatch hours plus a 24/7 on-call line with a "response within one hour".
- No owner-operator lease-purchase or SAP content. A few owner-operator jobs appear (e.g. "$1,600+/Week" flex OO).

## Carrier funnel — how a carrier inquires; form fields; services pitched
- "Hire Talent" goes to the Staffing Solutions pages. The extractor landed on `/employers/`, which is the **RWP corporate-recruiting page** (executives, HR, finance), not the CDL employer page. The CDL carrier pages are `/cdl-staffing-agency/`, `/positions-we-staff/`, and `/employers/dallas-fort-worth/` and `/southern-california/`.
- The contact form (Forminator, the same on every page) has 8 fields: First Name, Last Name, Email, Phone, How did you hear about us (select), Subject (General Question / I Need Help Staffing / Talk To A Recruiter), How Can We Help (textarea), SMS consent checkbox. It does not qualify the lead (no trucks, lanes or driver type).
- The contact page has "I'm a Driver" / "I'm an Employer" buttons, "Schedule A Call", and a phone extension menu (1 Recruiting, 2 Accounting & Payroll, 3 Safety & Compliance, 4 Sales).
- Services pitched:
  - temp, temp-to-hire and direct hire
  - compliance programs as separate pages: Drug & Alcohol Testing, Physical Exams, Pull Notice Program, Screening Process, Training Program, Incident/Accident Programs, Dispatch Hours & Disaster Plan
  - the free pay-scale survey
  - a blog article on staffing agency cost

## Copy & messaging — tone, top value props, claims and stats used, recurring words/phrases (use the keyword data)
- Tone: confident, plain and employer-leaning. Job titles are written for scanning (pay, home time, bonus up front).
- Value props: one partner for drivers through executives, nationwide reach, experience, fast hiring, and compliance programs.
- Claims and stats:
  - "70+ years of staffing expertise"
  - "50 years of transportation experience"
  - "Nationwide"
  - 4.9 ★ from 176 Google reviews
  - "response within one hour" after hours
- Top home words are dominated by review text ("ramona" 24, "great" 14, "helpful" 10), so reviews name specific recruiters, which is strong.
- Key phrases: "road warrior" (14), "hire talent", "view jobs", "hiring process", "staffing solutions", "top talent quickly".
- On the jobs page: "cdl driver" (115), "weekly pay", "home daily", "home weekly", "owner operator", "cpm".
- Blog phrases: "cdl staffing" (53), "staffing agency" (48), "dependable cdl", "qualified cdl", "need reliable".

## SEO — title + meta description quality, H1 use, schema types, sitemap size and page types (location pages? blog? job pages?), keyword themes they target
- Titles are good on the main pages ("Trucking & Logistics Staffing Agency | Road Warrior Staffing"). The `/jobs/` title is weak ("Jobs - Road Warrior Staffing"), and its meta description is a UI instruction ("Use the filters below…").
- H1: the homepage H1 includes the typing-cursor character ("And More|"), so the indexed H1 is garbled. Other pages have single sensible H1s.
- Schema is basic: WebSite, WebPage, Organization, BreadcrumbList, SearchAction, AboutPage, ContactPage. No LocalBusiness or EmploymentAgency, and no FAQPage. JobPosting on the job pages is unverified (not visited).
- Sitemap (index of 5):
  - 25 pages
  - 82 blog posts
  - **130 job posts** (`/blog/jobs/<slug>/`)
  - 1 RWP job (`/rwp-jobs/<slug>/`)
  - categories
- **Local-SEO program:** about 62 of the 82 blog posts are location landing pages, published as blog posts under `/blog/`. Patterns:
  - `/blog/cdl-staffing-agency-<city>/` (phoenix, mesa, tempe, yuma, sedona, anaheim, fresno, oakland, long-beach…)
  - `/blog/cdl-staffing-agency-in-<city|state>/` (new-jersey, pennsylvania, memphis, trenton, los-angeles…)
  - variants such as `/blog/best-cdl-staffing-agency-in-illinois/`, `/blog/top-cdl-staffing-agency-in-camden/`, and a typo slug `/blog/best-cdl-staffing-agecy-in-texas/`
  - newer, deeper pages: `/blog/cdl-staffing-agency-columbus-oh/`, `-savannah-ga/`, `-carson-ca/`, each paired with a "How to hire CDL drivers in <city>" guide
- Location clusters: Arizona (~17 cities), California (~15), New Jersey (~10), plus state-level pages (TX, GA, PA, IL, OH, CO, HI, FL).
- Hub pages: `/cdl-staffing-locations/`, `/cdl-staffing-agency/`, `/cdl-staffing-agency-texas/`, `/cdl-staffing-agency-california/`, `/rwp-service-areas/`.
- Location pages were published in batches (20 posts dated Oct 2025, 20 in Nov 2026, 11 in May 2025). Older titles are templated ("CDL Staffing Agency Gilbert – Your Reliable Partner for Skilled Drivers"), which suggests thin, programmatic copy. The 2026 posts are longer, data-led guides (Port of Savannah TEU stats, Columbus interstates).
- Other content: bottom-funnel employer posts ("How Much Does a CDL Staffing Agency Cost?", "CDL Staffing Agency vs. In-House", "What Is a CDL Staffing Agency"), a **competitor comparison post** ("Road Warrior vs. TransForce vs. Staffmark"), and hazmat and flatbed hiring guides.
- Keyword themes: "cdl staffing agency + city/state", "logistics staffing", "hire CDL drivers in <city>", "temp-to-hire CDL", and agency cost/comparison.

## Trust signals — reviews, awards, years in business, logos, guarantees
- Google reviews widget: 4.9 ★ from 176 reviews, with named reviewers and named recruiters (Ramona, Arianee, Cristian). Includes Spanish-language reviews.
- Experience stats (70+/50 years combined), a founding timeline (2019 LA, 2021 trucking pivot), and named founders (David and Karen Rosen).
- Compliance program pages (drug testing, pull notice, physicals) signal operational maturity to carriers.
- Published dispatch hours plus a 24/7 on-call promise of 1-hour response. A VOE request process.
- No client logos, awards or placement guarantee seen.

## Design & UX quality — mobile problems, speed (LCP, KB, requests), accessibility red flags (missing alt, tiny tap targets), clutter
- Homepage is heavy: **4.3 MB, 104 requests, LCP 3.05 s**. The blog index is 5.8 MB. Other pages are 0.1–0.65 MB with LCP 0.8–2.7 s.
- Mobile is good overall: a **sticky bottom bar with "Services" and "Call Us"** and full-width stacked CTAs, with no horizontal scroll. However, 28 tap targets are under 40 px in the first screen (ticker and nav items), and the typed H1 is cut off ("For Non-CDL|").
- Accessibility: 312 of 322 images on `/jobs/` lack alt text (map pin icons), and 34 of 60 on the blog index. Map pins show broken-image icons in the capture.
- The job list scrolls inside a fixed-height panel beside the map, so it shows only about 5 cards at once on desktop.
- Clutter: the nav mixes pipes and dropdowns ("| Blog | Request VOE |"), and running two brands in one header dilutes the driver message.

## Tracking & tools — pixels, chat widgets, ATS/form vendors
- Google Tag (GTM), Cloudflare Insights, WPMU DEV analytics. No Meta, TikTok or LinkedIn pixel detected.
- Chat: Crisp flagged by the detector (not visually confirmed).
- CRM/SMS: GoHighLevel/LeadConnector (msgsndr). Forms are Forminator with TCPA-style SMS consent text. Indeed is referenced on the homepage. HubSpot markers appear on the contact page.
- Google Maps JS for the job map.

## Strengths worth matching
- A **real job board with pay on every card** plus rich filters (license class, equipment, transmission, endorsements, radius) and a map.
- Job titles that front-load pay, home time and bonus. Drivers scan for exactly that.
- Google reviews with a count (4.9 / 176) and named recruiters, which humanizes the service.
- Mobile sticky "Call Us" bar and stacked full-width CTAs.
- Two-door CTA pairing (View Jobs / Hire Talent) repeated after every section. "I'm a Driver / I'm an Employer" on the contact page.
- A local-SEO program at scale (~62 city/state pages) plus bottom-funnel employer content (cost, vs in-house, competitor comparison).
- A carrier lead magnet (free pay-scale survey) and visible compliance program pages.

## Weaknesses we can beat
- Brand imagery (warrior on horseback) and a split brand (RWP corporate recruiting) blur the CDL driver message.
- The homepage H1 is garbled by the typing animation, and the job board's title and meta are weak.
- Location pages sit under `/blog/` with templated titles, one typo slug and batch publishing. That looks thin and not like a proper `/locations/` hub with unique local data.
- The carrier form does not qualify (no fleet size, lanes, driver type or start date), and the CDL employer page is hard to find (the "employers" URL is the corporate division).
- Heavy homepage (4.3 MB, LCP 3 s), and 312 missing alt attributes on the job board.
- No lease-purchase, owner-operator program or SAP-friendly content. No driver success stories beyond review snippets.
- Schema is thin (no FAQPage, EmploymentAgency or LocalBusiness on location pages).

## Scores (1–5)
- Design: 4 — polished cards, consistent CTAs, off-topic hero
- Copy clarity: 3 — clear CTAs, diluted by corporate division
- Driver funnel: 4 — 130 jobs, filters, map, pay shown
- Carrier funnel: 3 — generic form, CDL employer page buried
- SEO: 4 — 62 location pages, cost/comparison content
- Trust: 4 — 4.9★ from 176 Google reviews
- Mobile & speed: 3 — sticky call bar, but 4.3 MB home
