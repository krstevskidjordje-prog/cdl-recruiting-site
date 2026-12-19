# CPC Logistics (https://cpclogistics.com/)

Crawled 2026-12-18: home, /jobs/, /careers/ + mobile home OK. /customer-portal, /contact/ and /resources/ returned **403 Forbidden (nginx)** to the headless browser. A targeted re-run of /contact/ (folder `cpc-contact/`) was also 403, so the carrier form could not be captured. This is probably a WAF or bot rule. The sitemap was fetched with curl. Page notes below rely on home, jobs, careers, nav labels and the sitemap.

## Snapshot — audience mix (drivers vs carriers), positioning in one line, platform/tech
- Audience mix: about 50/50, shown as a literal split hero (blue driver half / yellow carrier half). Carrier/fleet services dominate the nav (Private Fleet Management, Temp Drivers, Yard Management, Freight Optimization, Warehouse Staffing).
- Positioning: 50+-year "premier" provider of professional Class A drivers and private-fleet management for shippers' private fleets (NPTC world). "CPC Fleet Solutions – Control the Road Ahead".
- Platform: WordPress (Yoast schema), Gravity Forms, WP Job Manager-style job_listing posts, Zoho SalesIQ chat, CookieYes consent, Font Awesome kit, Microsoft Clarity.

## Homepage layout — section order top to bottom; hero headline/subhead (short quote); primary CTAs; visual style (colors, imagery, density)
1. Utility bar: phone 800-274-3746, Employee Portal, Customer Portal, social icons.
2. Header: logo + 6 tabs (Jobs, Services, Safety, Resources, About, Contact).
3. Split hero. Left (blue): "The Best Drivers Drive CPC" with buttons SEARCH OPEN JOBS / BUILD YOUR CAREER HERE. Right (yellow): "We Build Relationships that Exceed Expectations." with NEED DRIVERS? / INTERESTED IN STARTING A FLEET?
4. Two gradient copy panels under each half (driver pride / industry leaders).
5. Fleet Solutions paragraph + logo lockup, "Learn More About Us".
6. Resource Center bar. 7. Stat strip: 16 NPTC Hall of Fame, 114 NPTC All-Star, 155+ Million-Mile accident-free drivers, 16 PMTC Hall of Fame.
8. Footer (About text, links, flag image).
- Style: royal blue + school-bus yellow, condensed poster headline font, real company driver photo. Boxed layout. Short page (about 2,000 px), compact, a bit 2010s-corporate.

## Driver funnel — how a driver applies (steps, number and list of form fields, ATS/vendor), job board? card fields? filters? pay shown?
- /jobs/ ("Jobs Available Now!"): one location search box (city, state, or zip) + a "By License Type or Job Type" tile. Results at /jobs/us/{state}/{city}/. Hierarchical location job pages (/jobs/us/tennessee/nashville/, dozens in the page sitemap).
- Individual job pages are keyword-rich slugs with employer/site names (e.g. "class-a-cdl-local-truck-driver-menomonie-wi-walgreens", "…john-deere-davenport-works"). About 250 job_listing URLs.
- The apply form is on the job page via Gravity Forms (detected). Fields were not captured (job detail not crawled).
- /careers/: an honest expectation-setting statement that hiring "is not completed in one day", with stringent requirements. Tenure claim: many drivers have been there 10 to 30 years. Also a "What to Expect" page and a Benefits page.
- No pay shown on the crawled pages. No job cards on home.

## Carrier funnel — how a carrier inquires; form fields; services pitched
- Carrier CTAs: "NEED DRIVERS?" and "INTERESTED IN STARTING A FLEET?" lead to the services pages. Contact returned 403 to our crawler, so form fields are unknown. Zoho SalesIQ chat is present. A cpc_proposal post type (3 URLs) suggests custom proposal pages for prospects.
- Services: Private Fleet Management (incl. "Starting a Private Fleet?", Permanent Driver Solutions), Temporary Driver Services (Temp-to-Perm, Flexible Driver Program, Long-Term Temp), Yard Management & Yard Spotter, Freight Management & Route Optimization, Warehouse Staffing.

## Copy & messaging — tone, top value props, claims and stats used, recurring words/phrases (use the keyword data)
- Tone: proud, professional, safety-first, aimed at shipper fleet managers. Driver copy talks of respect and longevity.
- Value props: driver quality and tenure, safety awards, custom fleet solutions, 50+ years, North America-wide.
- Stats: 16 NPTC Hall of Fame drivers; 114 NPTC All-Stars; 155+ million-mile accident-free drivers; 50+ years.
- Top words: driver, fleet, management, drivers, staffing, cpc, services, solutions, yard, warehouse, private. Phrases: "private fleet", "fleet management", "warehouse staffing", "yard spotter services", "truck driver staffing", "NPTC driver".

## SEO — title + meta description quality, H1 use, schema types, sitemap size and page types (location pages? blog? job pages?), keyword themes they target
- Home title "Truck Driver Staffing & Private Fleet Management - CPC Logistics" and meta "North America's premier commercial truck driver staffing company…" are both good.
- H1 bug: the first H1 on every crawled page is the nav item "Tandem Talk | Past Issues" (a menu label coded as H1). The home page's only H1 is that, so there is no real H1. The careers page has it plus the real H1.
- Schema: WebPage, WebSite, Organization, BreadcrumbList, ImageObject. No JobPosting seen on the index pages.
- Sitemap index: 214 pages (incl. state/city job-location pages), about 250 job listings, 108 posts, 751 "Tandem Talk" newsletter items, 124 driver-profile pages (Driver of the Month / Million Milers), 44 NPTC newsletters, 3 proposal pages.
- Keyword themes: truck driver staffing, private fleet management, yard spotter services, CDL jobs by city/state, employer-branded job titles (Walgreens, John Deere, Moen).

## Trust signals — reviews, awards, years in business, logos, guarantees
- 50+ years; NPTC Hall of Fame and All-Star counts; million-mile safe drivers; 124 named driver profile pages; driver awards programs (Driver of the Month/Year). Driver tenure of 10–30 years.
- No review stars, no customer logos on home, no testimonials captured.

## Design & UX quality — mobile problems, speed (LCP, KB, requests), accessibility red flags (missing alt, tiny tap targets), clutter
- Speed: home LCP 0.96 s, 516 KB, 42 requests. Jobs page LCP 1.12 s, CLS 0.114 (fails the 0.1 threshold).
- Mobile: utility bar crams 3 links + phone + socials into a tiny row. The first screen shows only the driver half of the split hero with two small white buttons. The carrier half is pushed far down. The body text in the copy panel is very large. 7 tap targets under 40 px.
- Accessibility: 5/12 home images missing alt, 7/13 careers. The H1 misuse also hurts screen-reader navigation.
- The jobs page screenshot shows the footer overlapping the content (a likely layout bug, or a capture artifact). Very sparse job page (213 words).
- 403s on contact/resources for automated browsers may also block some legitimate assistive or preview tools.

## Tracking & tools — pixels, chat widgets, ATS/form vendors
- GTM/GA (incl. legacy ssl.google-analytics), Microsoft Clarity, LinkedIn Insight (home), CookieYes, Zoho SalesIQ live chat, Font Awesome kit, reCAPTCHA. Forms: Gravity Forms. Jobs: WP job_listing plugin.

## Strengths worth matching — bullets
- Split hero that gives drivers and carriers equal, colour-coded halves, each with 2 CTAs.
- Concrete safety proof via counts of award-winning drivers. Named driver profile pages.
- Location-hierarchy job pages (state → city → job) and employer-named job slugs. Strong local SEO pattern.
- Honest hiring-expectation copy (not same-day, stringent).
- A "Starting a Private Fleet?" offer that broadens the carrier pitch beyond staffing.

## Weaknesses we can beat — bullets
- Broken heading structure (a nav item as H1 site-wide).
- Thin, sparse job search page. No pay, no job cards, no filters beyond location/license.
- Mobile hides the carrier half. Crowded utility bar. Small buttons.
- Contact/resources blocked (403) to automated clients. Unclear what a carrier form asks.
- Dated visual style (condensed poster font, boxed layout). No testimonials or reviews.
- Nothing for OTR, lease-purchase, or SAP drivers. Very private-fleet / local focused.

## Scores (1–5) — design, copy clarity, driver funnel, carrier funnel, SEO, trust, mobile & speed (one line each with a 3–8 word reason)
- Design: 3. Bold split hero, dated execution.
- Copy clarity: 3. Clear split, corporate fleet jargon.
- Driver funnel: 2. Sparse search, no pay or cards.
- Carrier funnel: 3. Clear CTAs, form unverified (403).
- SEO: 3. Location job pages, but broken H1.
- Trust: 3. Safety award counts, no reviews.
- Mobile & speed: 3. Fast, but cramped mobile header, CLS.
