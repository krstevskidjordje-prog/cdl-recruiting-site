# ProDrivers (https://www.prodrivers.com/)

Crawled 2026-12-18: home, /truck-drivers/, /clients/, /clients/about-us/, /truck-drivers/driver-faq/, /contact/, /news/ + mobile home. No errors. The sitemap was fetched with curl because the extractor's sitemap step failed.

## Snapshot — audience mix (drivers vs carriers), positioning in one line, platform/tech
- Audience mix: driver-leaning (about 65/35). Hero CTA is "search jobs", top bar has LOGIN / APPLY. The carrier path is a "Clients" menu item and a contact form.
- Positioning: the "largest truck driver services company in the U.S." A specialty brand of Employbridge (industrial staffing giant) offering CDL and non-CDL driver staffing, built on "respect" for drivers.
- Platform: WordPress + Gravity Forms. IntelliApp for apply/jobs. Job pages at /jobs/detail/{id}/ (about 370 in the sitemap). OneTrust (cookielaw) consent. Herefish (Bullhorn automation) tracking. Crisp marker detected.

## Homepage layout — section order top to bottom; hero headline/subhead (short quote); primary CTAs; visual style (colors, imagery, density)
1. Grey utility bar (LOGIN | APPLY). 2. Header with 8 inline nav links separated by dotted dividers.
3. Short hero: a driver photo washed in electric blue. Boxed H2 "We specialize in truck driver & transportation staffing". Small white "search jobs" button. Note: "new, simplified job search and application process…".
4. 3 icon tiles: Safety / Apply now / Local branch, each with a small button.
5. Purple aerial-road band holding the actual H1: "We understand the truck-driving world…sincere respect for you and your family." "AN EMPLOYBRIDGE COMPANY".
6. Two columns: ClearlyRated Best of Staffing Diamond / Client / Talent award text + badges, Safety Standard of Excellence badge (left); Employbridge boilerplate about-text (right). A large blank gap is likely a blocked Vimeo embed.
7. Navy/purple footer with a long fraud-alert notice.
- Style: Employbridge brand system (electric blue #0033ff-ish, violet, navy, mint accents), Roboto. Stock photo with a heavy duotone. Small buttons. Text-heavy, template-like. Feels corporate-generic, not trucking-specific.

## Driver funnel — how a driver applies (steps, number and list of form fields, ATS/vendor), job board? card fields? filters? pay shown?
- APPLY (top bar) and "apply now" lead to IntelliApp (detected). "search jobs" leads to the job search (/jobs/, with detail pages /jobs/detail/{id}/; about 370 job URLs in the sitemap). The apply form is off-site, so fields were not captured.
- /truck-drivers/ is a text page: a list of what drivers want (Respect, Time, Quality pay, Good equipment, Choices…) plus a sidebar of employee admin links (benefits guide 2023, PeopleNet e-time, Comdata direct deposit, paystub).
- The FAQ answers pay questions honestly but vaguely: pay is hourly or mileage "depending on assignment", payday is the following Friday, hiring takes 72+ hours. No pay numbers anywhere.
- Free online courses (high school diploma, life skills) are a unique driver perk.

## Carrier funnel — how a carrier inquires; form fields; services pitched
- /contact/ ("Need Drivers?"): Gravity Form with 9 fields (first, last, company, city, state, email*, phone*, contact topic* (select), comments) + CAPTCHA. Phone 877-404-8458. A "Local branch" locator.
- Clients page: "We Are Only as Good as the Last Driver We Dispatched". Screening standards, DOT compliance, matching volume. Sub-pages: levels of partnership, ELD mandate, driver availability, whitepapers (living wage, labor force).
- Services pitched: temp and temp-to-hire CDL/non-CDL drivers, DOT file maintenance, workers' comp and unemployment risk mitigation, CSA help, local branch support.

## Copy & messaging — tone, top value props, claims and stats used, recurring words/phrases (use the keyword data)
- Tone: plain, sincere, slightly old-fashioned. Driver copy has personality ("we use the words 'please' and 'thank you'"). Corporate boilerplate dominates the home page.
- Value props: respect for drivers and families, choice (full-time, part-time, or both), local branches, safety, award-winning service.
- Stats/claims: "largest truck driver services company in the U.S."; 25+ years; ClearlyRated Diamond (5+ yrs); winners' clients "2.2 times more likely" satisfied; "Less than 2%" of agencies win.
- Top words (home): staffing, best, safety, prodrivers, clearlyrated, talent, award, service. Phrases: "clearlyrated best", "truck drivers", "diamond award", "superior service". The driver page centers on "truck driving", "driving career", "benefits".

## SEO — title + meta description quality, H1 use, schema types, sitemap size and page types (location pages? blog? job pages?), keyword themes they target
- Home title "Truck Driving Jobs at ProDrivers" is OK. Meta is a thin 1-liner. Inner titles are generic ("Clients - ProDrivers", "Truck Drivers - ProDrivers"). Metas are taglines ("Our Track Record of Success", "Need Drivers?"), and the news page has none.
- H1: the home H1 is a 20-word sentiment statement with no keywords. Inner pages have one-word H1s ("Clients", "Contact").
- Schema: Organization, WebSite, WebPage, ImageObject, Person, Article (Yoast defaults); CollectionPage on news. No FAQPage on the FAQ page, and no JobPosting seen on crawled pages.
- Sitemap: 109 posts, 35 pages, about 370 job detail pages, 1 category. Locations are a single page (no per-city pages seen). The blog is stale (latest posts Feb 2023) and off-topic (generic HR: recession, burnout, time rounding).
- Keyword themes: truck driving jobs, truck driver staffing, CDL/non-CDL drivers; little local or long-tail targeting.

## Trust signals — reviews, awards, years in business, logos, guarantees
- ClearlyRated Best of Staffing Client + Talent 2023 badges and Diamond award. American Staffing Association / National Safety Council Safety Standard of Excellence. Employbridge parent. 25+ years. Truckers Against Trafficking. Prominent fraud-alert notice (builds legitimacy).
- No testimonials or driver stories, no customer logos, no rating numbers. Badges are dated (2023).

## Design & UX quality — mobile problems, speed (LCP, KB, requests), accessibility red flags (missing alt, tiny tap targets), clutter
- Speed: fastest of the group. Home LCP 0.89 s, 795 KB, 21 requests. Inner pages 19–166 KB, LCP 0.34–0.46 s. CLS 0.087 on every page (just under the 0.1 limit).
- Mobile: clean first screen with the hero and a "search jobs" button above the fold. LOGIN/APPLY are small text links. 10 tap targets under 40 px. No horizontal scroll.
- Accessibility: all 5 home images missing alt; all 30 on news missing alt. Low-contrast white-on-electric-blue small buttons. Lowercase tiny button labels.
- Clutter: low, but home has awkward blank columns. Inner pages are walls of text plus a repeated 3-tile block and a "Find a job near you now!" band.

## Tracking & tools — pixels, chat widgets, ATS/form vendors
- GTM/GA, OneTrust consent, Herefish (Bullhorn marketing automation), Vimeo embed, reCAPTCHA. Crisp marker detected. ATS/apply: IntelliApp. Forms: Gravity Forms. No Meta/LinkedIn pixel detected.

## Strengths worth matching — bullets
- Very light, fast pages.
- Honest driver FAQ (how pay works, payday, time to start). We should do the same, with numbers.
- Driver-respect positioning and specific courtesy promises.
- Third-party ClearlyRated award badges as trust signals. Fraud-alert notice.
- Extra driver perks (free online courses, part-time options). Local branch finder.

## Weaknesses we can beat — bullets
- Generic parent-brand design. Nothing about trucks, lanes, or home time. Stock duotone photo.
- No pay, no job cards on the home page. Apply is off-site. Tiny lowercase CTAs.
- Weak on-page SEO: one-word H1s, tagline metas, no FAQ schema, stale off-topic blog.
- No testimonials or driver faces. Award badges dated 2023.
- Thin carrier funnel: a 9-field generic form, no process, no case studies, no speed-to-fill promise.
- Missing alt text everywhere. Low-contrast buttons.

## Scores (1–5) — design, copy clarity, driver funnel, carrier funnel, SEO, trust, mobile & speed (one line each with a 3–8 word reason)
- Design: 2. Generic corporate template, duotone stock.
- Copy clarity: 3. Sincere driver copy, boilerplate elsewhere.
- Driver funnel: 3. Job pages exist, apply off-site, no pay.
- Carrier funnel: 2. One generic form, little persuasion.
- SEO: 2. Weak H1s/metas, stale blog, no FAQ schema.
- Trust: 3. ClearlyRated awards, no testimonials.
- Mobile & speed: 4. Very fast, clean mobile hero.
