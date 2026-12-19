# Platinum Drivers Inc. (https://www.platinumdrivers.com/)

Note: the main crawl picked the wrong pages for "drivers" (Employment Verification) and "blog" (a password-protected Employee Resources page). A one-page supplementary crawl of /search-jobs/ is in `../platinum-jobs/` (data.json + 0-home-desktop.png = the job board). Sitemap counts and one job page were fetched with single curl requests.

## Snapshot — audience mix (drivers vs carriers), positioning in one line, platform/tech
- Audience: about 60% drivers, 40% carriers. The home leads with a job search ("Looking For A Job?"), then "Looking To Hire?". Nav: Find A Driver / Find A Job / Search Jobs / Apply Online.
- Positioning: a Texas/Louisiana-based CDL and non-CDL driver staffing and placement agency (temp, temp-to-perm, direct hire) with DOT/DQ-file compliance as the carrier hook. Offices in TX, LA, AZ, CO and GA.
- Platform: WordPress (custom "bones" theme), Yoast/RankMath-style schema, Search & Filter Pro for jobs, Gravity Forms, Tenstreet for applications and employment verification.

## Homepage layout — section order top to bottom; hero headline/subhead (short quote); primary CTAs; visual style (colors, imagery, density)
1. Utility bar: phone 844-800-1421, red buttons "Employment Verification" and "Employee Login"
2. Logo + nav (Home, Find A Driver, Find A Job, Search Jobs, Apply Online, Blog, Contact)
3. Short photo hero (red trucks): H1 "THE LEADERS IN TRUCK DRIVER STAFFING AND PLACEMENT" (rendered twice in the DOM), sub "Providing Quality Drivers for hire and excellent job opportunities…". No CTA buttons in the hero.
4. "Looking For A Job?" boxed job search (keyword, state dropdown, 12 category checkboxes, Submit). The box is mostly empty white space.
5. "Looking To Hire?" two-column text + photo, CTA "Request A Driver Now"
6. "Why Choose Platinum?" 4 cards (Challenge / Passion / Solution / Mission) with bullet lists. Challenge and Mission have identical bullets.
7. Full-width red truck grille image (decorative, about 1,000px tall)
8. "Explore Platinum" 3 tiles: Blog, Customer Reviews, Resources
9. Footer
- Style: red/black/white, Montserrat headings, textured grey background. Imagery is a mix of stock and AI-looking photos. Dated template feel, low density, lots of dead space.

## Driver funnel — how a driver applies (steps, number and list of form fields, ATS/vendor), job board? card fields? filters? pay shown?
- Job board: /search-jobs/ lists about 99 jobs (jobs sitemap = 99) in one long table. Columns: Available Position, Location, Job Type (Temp to Perm / Temporary / Seasonal / Regional / Local), Date Posted, plus a "View Details" button. Filters: keyword, state (GA, LA, MS, NC, OH, PA, TN, TX, VA, WA) and 12 category checkboxes (Class A, Class A Flatbed, Class B, Non-CDL, Temp to Perm…).
- Pay appears only when written into the title ("Paid Weekly! $25.00+/HR", "$27/HR", "$1,200 weekly"). There is no pay column, and the table is not responsive-friendly.
- Job detail page: Posted, Location, Job Type, Years of Experience, Industry, then free-text Summary / We Offer / Requirements, a recruiter phone with a "text 'Local' for a quick response" prompt, and an "Apply Online" button. One sample had a Baton Rouge location but a "Kansas City area" description (data quality issue).
- Apply: "Apply Online" → /online-application/ (Tenstreet/IntelliApp DOT application). The site says previous-employment verifications are processed through Tenstreet.
- FAQ lists driver requirements: 23+, 1 year verifiable experience, ≤2 tickets/1 accident in 3 years, no DUI in 7 years. All drivers are W-2. There is no lease-purchase, OTR-per-mile or SAP content; jobs are mostly local/regional hourly.

## Carrier funnel — how a carrier inquires; form fields; services pitched
- CTAs: "Find A Driver" / "Request A Driver" (/clients/request-a-driver/, not crawled) and "Request A Driver Now" on the home page.
- Home/contact form (Gravity Forms): Name*, Phone (with long SMS consent text), Email*, Message, "Receive emails?" Yes/No*. That is 5 fields.
- Services: temp, temp-to-perm and direct hire; CDL A/B/C and non-CDL; payroll/HR handled (W-2); full Driver Qualification file (DOT application, 3 years employment verification, 10 years driving history, MVR, med card, drug and alcohol history, Clearinghouse, pre-employment drug screen). A "Customer Satisfaction Survey" page exists.
- The DQ-file / compliance page ("Are You In Compliance?") is the most concrete carrier content in group B.

## Copy & messaging — tone, top value props, claims and stats used, recurring words/phrases (use the keyword data)
- Tone: corporate and generic, with repetition. Home copy contains a third-person, AI-summary-style paragraph ("The company emphasizes safety, DOT compliance…") sitting next to older copy.
- Quality red flag: the FAQ still contains a template placeholder: "[online application] (link to your application page)".
- Value props: DOT/FMCSA compliance, DQ files, low turnover, flexibility for drivers ("choose when and where you work"), Fortune 500 customers, weekly pay.
- Claims/stats: none quantified. "The Leaders in…" and "Premier" are unsupported.
- Top words: class, drivers, driver, platinum, staffing, DOT, qualification, compliance, employment verification. Phrases: "platinum drivers", "driver qualification", "qualification file", "employment verification", "truck driver", "dot compliance".

## SEO — title + meta description quality, H1 use, schema types, sitemap size and page types (location pages? blog? job pages?), keyword themes they target
- Titles are keyword-targeted: "Driver Staffing Employment Agency – CDL Driver Staffing Solutions", "Search Regional Dry Van & Class A Driver Jobs", "CDL Truck Driver Leasing Agency" (on the DQ page, so the title and content do not match). Meta descriptions are in Title Case and salesy; several pages have none (reviews, employment verification, employee resources).
- H1: duplicated on the home page. Inner pages are fine ("Search Jobs", "Frequently Asked Questions", "Contact Us").
- Schema: WebPage, WebSite (SearchAction), Organization, LocalBusiness, BreadcrumbList, SiteNavigationElement; FAQPage/Question on /faqs/. Job pages carry JobPosting JSON-LD, but datePosted is in MM/DD/YYYY (not ISO) and baseSalary is missing.
- Sitemap: 47 pages, 379 blog posts, 99 job pages. Location pages: 11 "temporary-driver-staffing-in-<city>" pages (Atlanta, Austin, Baton Rouge, Charlotte, Dallas, Denver, Houston, Miami, New Orleans, Phoenix, Tampa) with inconsistent URL folders.
- No og:image on most pages.
- Themes: driver staffing agency, CDL driver staffing, temporary driver staffing in [city], class A driver jobs, regional dry van jobs, truck driver leasing, driver qualification file.

## Trust signals — reviews, awards, years in business, logos, guarantees
- The "Customer Reviews" page shows 1 review (Sep 2025), which reads as weak trust rather than strong.
- Physical office addresses and phone numbers for 6+ offices (good local trust and NAP).
- No awards, years in business, client logos, stats or guarantees. FAQ mentions "Fortune 500 firms" without naming any.

## Design & UX quality — mobile problems, speed (LCP, KB, requests), accessibility red flags (missing alt, tiny tap targets), clutter
- Fast and light: home LCP 0.98s, 264 KB, 22 requests, CLS 0.006. Inner pages 30–100 KB.
- Mobile: the first screen is spent on the phone number plus "Employment Verification" and "Employee Login" buttons, then the logo and a hero with no CTA. No job search or apply button is visible above the fold.
- Job board is one roughly 7,800px-tall table with tiny red link text. Not card-based, so poor on mobile.
- Accessibility: alt text mostly present (1 missing on home). 5 small tap targets on the mobile first screen. Red-on-red H1 text over the photo hurts contrast.
- Clutter: duplicate bullets, a giant decorative truck image, empty space inside the search box.

## Tracking & tools — pixels, chat widgets, ATS/form vendors
- Google Tag Manager. No Meta pixel detected.
- Chat: "tidio" and "crisp" strings detected (unconfirmed live widget).
- ATS/forms: Tenstreet (application and employment verification), IntelliApp, Gravity Forms, Search & Filter Pro. Cloudflare Insights. Google Maps embeds.

## Strengths worth matching
- Big, real, fresh job board (about 99 jobs, dated, filterable by state and class) with JobPosting schema on each job
- City landing pages ("temporary driver staffing in <city>") and a large blog for long-tail SEO
- FAQ page with FAQPage schema and clear driver eligibility requirements
- Concrete carrier compliance content (exact DQ-file checklist) and the "All drivers are W-2" message
- "Text 'Local' for a quick response" recruiter shortcut on job posts
- Fast, lightweight pages

## Weaknesses we can beat
- Dated, template-y design; no hero CTA; mobile first screen wasted on employee utilities
- Pay not a structured field; the table is unreadable on phones; no home-time, CPM, equipment or benefits filters
- Visible AI/template leftovers (FAQ placeholder) and duplicated content, which hurt credibility
- Only 1 customer review; no stats, logos or awards
- No coverage of OTR, lease-purchase or SAP-friendly roles (local hourly W-2 only)
- Schema quality gaps (non-ISO dates, no salary), missing meta descriptions, duplicate H1

## Scores (1–5) — design, copy clarity, driver funnel, carrier funnel, SEO, trust, mobile & speed (one line each with a 3–8 word reason)
- Design: 2 — dated template, dead space, no hero CTA
- Copy clarity: 2 — generic, repetitive, template placeholder left in
- Driver funnel: 4 — real filterable job board plus Tenstreet apply
- Carrier funnel: 3 — strong compliance pitch, bare 5-field form
- SEO: 4 — city pages, 379 posts, JobPosting, FAQ schema
- Trust: 2 — one review, no stats or logos
- Mobile & speed: 3 — very fast, but poor mobile first screen
