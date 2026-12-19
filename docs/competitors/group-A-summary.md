# Group A summary: TransForce, Centerline, ProDrivers, CPC Logistics

Crawled 2026-12-18. Per-site detail is in `<key>/notes.md`; raw data and screenshots are in `<key>/`.

Data caveats:
- The extractor's robots/sitemap step failed for all four sites (DNS error from Playwright's API request context, which seems to bypass the proxy). Sitemaps were fetched separately with curl.
- CPC returned 403 for /contact, /resources and /customer-portal.
- Centerline's driver-side pages needed one targeted re-run (`centerline-jobs/`).

## Scores (1–5)

| Site | Design | Copy clarity | Driver funnel | Carrier funnel | SEO | Trust | Mobile & speed | Avg |
|---|---|---|---|---|---|---|---|---|
| TransForce | 4 | 3 | 3 | 4 | 3 | 4 | 3 | 3.4 |
| Centerline | 3 | 3 | 4 | 3 | 4 | 4 | 3 | 3.4 |
| ProDrivers | 2 | 3 | 3 | 2 | 2 | 3 | 4 | 2.7 |
| CPC Logistics | 3 | 3 | 2 | 3 | 3 | 3 | 3 | 2.9 |

## 5 most important patterns

1. **The site splits drivers and carriers right away.** Each site has twin CTAs in the header and/or a split hero: "Search Jobs / Get Drivers", "Available Jobs / Request Drivers", or CPC's blue/yellow halves. That is the standard layout for this market.
2. **Hero stats prove scale and safety.** Examples: 2.5K drivers dispatched daily, 3K carriers, 10,000 assignments, 50+ years with a perfect DOT audit, 155+ million-mile accident-free drivers. The figures are about longevity and safety, not driver outcomes.
3. **Jobs are found by search box, and the application happens off the marketing site.** TransForce and ProDrivers hand off to IntelliApp. Centerline and CPC have job pages on their own sites, but you still apply on a separate form or in an ATS. Pay is almost never shown in a consistent, structured way.
4. **SEO comes from large volumes of job and location pages.** Centerline has about 1,089 job pages, ProDrivers about 370, and CPC about 250 jobs plus state/city pages. TransForce has 75 city/state pages and 300+ articles. Each site also has a resource or blog hub.
5. **Carrier menus cover the same staffing services.** All four offer outsourced/managed drivers, temp/temp-to-perm, recruiting, and compliance, and three have a mobile app. The carrier form is short and generic (6–9 fields: name, email, phone, company, topic, message), backed by a phone tree.

## 5 biggest gaps (our openings)

1. **Pay is not shown openly.** No site shows pay ranges, home time, freight type and equipment as consistent badges on job cards. A clear job card ("$1,450–$1,750/wk · Home weekly · Dry van · Company / Lease-purchase") would beat all four.
2. **Nobody serves our niches.** None of them speaks to SAP / second-chance drivers, lease-purchase or OTR CPM roles. Their focus is local staffing and private fleets. A dedicated "SAP-friendly carriers" path and "Company vs Lease-Purchase" explainer pages are uncontested.
3. **No quick pre-qualification step.** Every driver path is either "search jobs" or "apply" to a long off-site ATS. A 60-second on-site pre-qualifier would be new to this group: CDL class, years of experience, state/zip, endorsements, SAP status, preferred job type, phone (SMS opt-in). It would lead into matched jobs and a recruiter callback.
4. **Structured data and on-page basics are weak or missing.** TransForce has no schema at all. ProDrivers has no FAQ schema and uses one-word H1s. CPC's site-wide H1 is a nav label. JobPosting schema was not seen on any index page. Clean JobPosting, FAQPage, Organization and LocalBusiness/Service markup, plus proper H1s, is an easy edge.
5. **Little proof from drivers' point of view, and accessibility is weak.** None shows review-platform stars (Google rating) next to the CTA, and driver testimonials are thin or missing. 40–100% of images lack alt text. Tap targets are small (6–25 under 40 px on mobile), and CLS on the job pages is above 0.1. A fast, accessible build with sticky mobile twin CTAs and real driver reviews would beat them all.

## Also worth borrowing

- Centerline's mobile first screen: sticky "Jobs / Request Drivers" tabs plus 2 full-width buttons.
- Centerline's job-alert email signup, its 24/7 "I have an emergency" link for carriers, and its State of Trucking report as a lead magnet.
- TransForce's photo + UI-chip style and its specific benefit list.
- ProDrivers' honest FAQ (how pay works, payday, time to start). We should do it with real numbers.
- CPC's split hero and its location-hierarchy job URLs (state → city → job).
