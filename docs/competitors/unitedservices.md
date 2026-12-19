# United Services Recruiting (https://www.us-unitedservices.com/)

Crawl note: 3 pages captured (home, /apply, /for-companies). The site has no about, FAQ, testimonial or blog pages. First run picked the homepage twice (the "For Drivers" nav link points to /index.html), so it was re-run once from /index.html to reach /apply. The home desktop screenshot only captured the first 900px (the page is about 10,000px tall), so the lower home sections are judged from the extracted text plus the mobile shot. Live data widgets (offer board, driver board) did not load in our crawl because third-party script hosts (jsdelivr, unpkg) were blocked. Treat their empty or error states with care: real visitors may see them filled.

## Snapshot — audience mix (drivers vs carriers), positioning in one line, platform/tech
- Mix: about 70% drivers and 30% carriers. The homepage is driver-first ("01 / FOR DRIVERS"). Carriers get one CTA band on home plus a full /for-companies page.
- Positioning: "We find the job. You drive." A recruiter-matched, live-openings board for every equipment type, explicitly SAP-friendly and open to drivers with no experience.
- Platform: a hand-built static site (.html routes, no CMS detected) with a vanilla-JS widget layer (matcher, boards). Modern "agency/SaaS" look with a custom cursor follower. Part of a "United Services family" (ELD, accounting, fleet, recruiting). Dallas, TX address; 440 (Ohio) phone; Telegram as a contact channel.

## Homepage layout — section order top to bottom; hero headline/subhead (short quote); primary CTAs; visual style (colors, imagery, density)
1. Hero (dark): eyebrow "01 / FOR DRIVERS", H1 "We find the job. You drive." Subhead: "match reliable CDL drivers with top US carriers…hiring right now". CTAs: **Find my job** (white pill) and **How it works** (ghost). Stat row: 48 states / 7 equipment types / SAP & no-experience welcome. On mobile the top of the hero is a line-art US map with city dots (Seattle, Denver, Chicago…), plus a city-name marquee.
2. "Every rig. Every route.": equipment and route chips (Dry Van, Flatbed, Reefer, Step Deck, OTR, Regional, Local, SAP-cleared).
3. "Find a job for you. In 30 seconds." Teaser with an **Open the matcher** CTA ("No résumé. No login.").
4. **The Matcher**: "Do we have a job for someone like you?" (details under Driver funnel).
5. Why choose us: 4 numbered cards (real offers, SAP/no-exp welcome, all equipment, we handle paperwork).
6. "Lanes for every rig.": equipment line-art cards (Dry Van "53' · no-touch", Flatbed "tarp pay", Reefer "temp-controlled", Power Only "bring the tractor", Tanker "liquid bulk", Car Hauler). The text is duplicated in the DOM, so these run as an infinite marquee. A route marquee follows (OTR, Regional "home weekly", Local "home daily", Dedicated "same lanes").
7. Live openings: "A few of the offers on the board today" (sample cards filtered by equipment, route, pay and experience). In our crawl this fell back to "call us…(440) 296-8338".
8. Partner companies (logo strip).
9. How it works, three steps (Apply in 3 min → We match you → Start driving) with a 30s/60s/90s form timeline. This section is very tall (~2,500px).
10. Final CTA "Your next mile starts here." plus a 4-column footer with SEO links to job-type pages.
- Visual style: monochrome black and white with near-black hero sections, a bold geometric sans display face (Plus Jakarta-like), a monospace letter-spaced eyebrow ("01 / …"), pill buttons, a floating rounded nav bar, and a faint grid background. No photography; it uses line art (map, equipment) and a 3D chrome "U" logo. Density is low (lots of whitespace) and it feels premium. The weakness is that the page is long (10k px) with repeated content (equipment listed 4+ times).

## Driver funnel — how a driver applies (steps, number and list of form fields, ATS/vendor), job board? card fields? filters? pay shown?
- Entry points: Apply (nav), Find my job, Open the matcher, Apply now, footer job-type links, and the /offers page (on the board, not crawled).
- **Matcher interaction**: a set of toggle chips written as first-person statements: "I'm an SAP driver", "I have no experience", "I'm CDL-A", "I want flatbed loads", "I run reefer", "I run dry van", "I'm an owner-operator", "I need OTR", "I want Regional", "I want Local / home daily". The driver picks one or more (multi-select), and a live counter updates: "we'll show — instantly — how many live openings match", then the matching offers. No login and no résumé. It turns the job search into self-identification and gives instant proof that jobs exist. It is the strongest driver hook in this group.
- **/apply**: a 3-step wizard with progress dots (Contact → Experience → Details) and the line "No résumé required to start". About 8 visible fields plus a honeypot:
  1. Full name*, Phone*, Email*
  2. CDL class* (select), Years of experience* (select), equipment experience (multi-select per the copy)
  3. Current location / preferred states*, résumé upload (optional), Notes (optional)
  - Fields are marked * but are not HTML-required (JS validation). A "website" honeypot handles spam. No ATS vendor detected; the form posts to their own backend. Alternative channels under the form: Telegram, phone, email.
- Job board: yes (/offers plus the homepage sample). Cards are filtered by equipment, route, pay and experience. Pay is shown on cards per the copy, but the cards did not render for us, so this is unverified.

## Carrier funnel — how a carrier inquires; form fields; services pitched
- /for-companies: H1 "Hire pre-vetted, ready-to-drive talent." CTAs: View available drivers, Partner with us, Request drivers (in the nav).
- **"The board, live."**: an anonymized driver board with chip filters (Equipment: 7 types; Experience: none, 1–4, 5+ yrs; Clearance: SAP-cleared or clean record), a big "0 DRIVERS MATCHING" counter and an "Updated continuously" badge. In our crawl it showed "Couldn't load the driver board". This is a risky state to show buyers.
- Request form (7 fields plus honeypot): Company*, Your name*, Work email*, Phone, Equipment needed (select incl. "Mixed fleet"), How many drivers (1–5 / 6–15 / 16–50 / 50+), Lanes & notes. The promise is "a recruiter will reach out within one business day".
- Pitch: vetted before intro (license class, MVR, experience, clearance), placement in days ("average time to a signed driver is under a week"), drivers who stay (lifestyle-fit matching), and **no fee until a driver starts**.

## Copy & messaging — tone, top value props, claims and stats used, recurring words/phrases (use the keyword data)
- Tone: short, confident, startup-style ("Real offers. Not dead-end listings."). Second person, with lots of two-beat headlines.
- Value props: live, real openings (vs recycled ads), SAP and no-experience welcome, every equipment type and route, a recruiter instead of a job board, no résumé, a 3-minute apply.
- Claims and stats: 48 states, 7 equipment types, 640+ live openings, 120+ carrier partners, under 1 week to a signed driver, 1-business-day response, no fee until start. None are sourced or proven with reviews.
- Top words: drivers, equipment, dry van, flatbed, reefer, match, OTR, regional, live openings, home daily. Top phrases: "dry van" (9), "live openings" (6), "flatbed reefer", "step deck", "car hauler", "drivers welcome", "home daily".

## SEO — title + meta description quality, H1 use, schema types, sitemap size and page types (location pages? blog? job pages?), keyword themes they target
- Titles are strong and keyword-led ("CDL Driver Jobs & Truck Driver Recruiting | United Services"; "Apply for CDL Driver Jobs | …"; "CDL Driver Staffing for Carriers | …"). Meta descriptions are well written, about 150–180 chars, and include SAP and no-experience.
- One H1 per page; canonicals are set; robots allow large previews. Each page has its own OG tags (title, description, image).
- Schema: EmploymentAgency, WebSite and FAQPage on home (FAQ content seems to exist only in schema or a collapsed section, which risks a mismatch). No JobPosting schema despite the job board.
- Sitemap: 17 URLs. Programmatic landing pages by job type (SAP-friendly, no-experience, OTR, regional, dry van, flatbed, reefer) and 5 state pages (TX, OH, PA, IL, GA). There is no blog and no individual job pages.
- Keyword themes: "CDL driver jobs", "SAP friendly trucking jobs", "no experience CDL jobs", "[equipment] driver jobs", "CDL jobs [state]". This is the closest match to Mile Wise's target terms.

## Trust signals — reviews, awards, years in business, logos, guarantees
- Partner company logo strip, a "no fee until a driver starts" guarantee (for carriers), a phone number, an email and a Dallas address.
- Missing: testimonials, reviews, star ratings, years in business, team photos, licensing, case studies. "United Services family" is mentioned but not explained. A Telegram-first contact channel can read as offshore to US drivers.

## Design & UX quality — mobile problems, speed (LCP, KB, requests), accessibility red flags (missing alt, tiny tap targets), clutter
- Speed: home LCP 2.06s, 269KB, 23 requests; apply 12KB with LCP 0.63s; carriers LCP 1.85s. Light and fast. CLS 0.
- Mobile: no horizontal scroll, 0 tap targets under 40px, sticky pill nav with Apply always visible. Good. The mobile hero leads with the map, which pushes the headline about 400px down.
- Accessibility: 1 missing alt on each page; the monospace letter-spaced eyebrows are tiny and low-contrast; the custom cursor follower is a gimmick.
- Robustness: the live boards depend on CDN scripts and an API. When they fail, the page shows "0 drivers matching" and "Couldn't load…", which hurts trust. The homepage is very long and repeats equipment lists 4+ times. The desktop hero has a large empty right half in our capture.

## Tracking & tools — pixels, chat widgets, ATS/form vendors
- Google Tag (GTM), Cloudflare Insights, plus attempted calls to HubSpot (js.hubspot.com, hs-analytics), Rybbit analytics, rogiq.ai, CookieYes consent, Zoho SalesIQ (chat) and reCAPTCHA (www.google.com). None of the chat widgets rendered for us. There is no Meta pixel. Forms are custom (no ATS embed).

## Strengths worth matching
- The **matcher**: first-person chips plus a live count of matching openings. Instant, no login, and it proves jobs exist.
- A 3-step apply wizard with progress, "no résumé required" and only 3 fields on step 1. Alternate channels (call, text, email) sit right under the form.
- Mirror logic for carriers: an anonymized driver board with the same chip filters, and a short request form with driver count and equipment selects.
- "No fee until a driver starts" and a "1 business day" response promise for carriers.
- Programmatic SEO pages for SAP-friendly, no-experience, each equipment type and each state; clean titles and metas; EmploymentAgency schema.
- Fast, lightweight pages and a premium monochrome aesthetic.

## Weaknesses we can beat
- Zero social proof: no driver testimonials, reviews, placement stories or carrier logos with context.
- Live widgets fail badly. Show static sample data or a graceful fallback, never "0 drivers matching".
- No blog or guides (SAP return-to-duty, lease-purchase explainers), no JobPosting schema, and no individual job pages.
- No lease-purchase content at all. That is a gap for Mile Wise's audience.
- The homepage is too long and repetitive, and the monochrome look is cold, with no human or truck photography.
- Telegram as a primary channel and an unexplained "family" brand weaken trust with US drivers. There is no about or team page.

## Scores (1–5)
- Design: 5 — premium, consistent, distinctive monochrome system
- Copy clarity: 4 — punchy, specific, slightly repetitive and long
- Driver funnel: 5 — matcher plus a 3-step no-résumé wizard
- Carrier funnel: 4 — driver board and short form; board errors
- SEO: 4 — clean metas, programmatic pages, no blog
- Trust: 2 — no reviews, testimonials or team
- Mobile & speed: 4 — fast and light; map pushes headline down
