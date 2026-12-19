# Premium Transport Staffing (https://ptstaff.com/)

## Snapshot — audience mix (drivers vs carriers), positioning in one line, platform/tech
- Audience mix: roughly 60% carriers ("customers") / 40% drivers. The homepage hero and the service menu speak to fleets; drivers get one mid-page block plus a "For Drivers" page.
- Positioning: a faith-driven W-2 CDL staffing agency in Southern California and Dallas, "since 2011". Drivers sit on the PTS payroll and are placed day-to-day, temp-to-hire or dedicated.
- Note: this is a **staffing/payroll model**, not pure recruiting. Drivers become PTS employees, which is different from Mile Wise placing drivers directly with carriers.
- Platform: WordPress + Elementor, Yoast SEO (with the Local SEO add-on: `local-sitemap.xml` / `locations.kml`). The site credit reads "Web Design by Guru SEO". Carrier leads go to a Zoho CRM Web-to-Lead form.

## Homepage layout — section order top to bottom; hero headline/subhead (short quote); primary CTAs; visual style (colors, imagery, density)
1. Utility bar: "For Customers | For Drivers | Available Jobs", plus two labelled phone numbers ("Business Development" 844-252-7727 and "24/7 Recruiter" 844-467-8756).
2. Main nav (Home, About, What We Offer ▾, FAQs, Blog) with an orange "Contact Us" pill.
3. Hero: a Bible verse leads ("Moving America by Knowing Him and Making Him Known. John 17:20"), then the H1 "Your Truck Driver Staffing Agency", then a 50-word subhead set in very large bold type. CTAs: "Available Driver Jobs" and "Learn About PTS". In the capture both buttons render as near-invisible pale pills, which looks like a fade-in animation or a contrast bug.
4. Building/office photo.
5. "Full-Service Truck Driver Staffing Agency Solutions": 6 service cards (Temp-to-Hire, Day-to-Day, Dedicated, All-In-One, Safety Compliance, Test Drive).
6. "Fuel Your Future With CDL Driver Jobs" (driver block).
7. "Why Work With PTS".
8. Testimonials ("What Our Clients Say").
9. Latest blog posts.
10. FAQ accordion.
11. "Your Partners in Truck Driver Recruiting!" CTA band, newsletter signup, footer.

- Visual style: white and very light blue backgrounds, navy (#1f2580-ish) headings, orange accent buttons, Poppins-style geometric sans. Clean but text-heavy. Imagery is sparse: stock trucks and icons, with several empty image boxes in the capture (lazy-load or blocked). The page is long (11,000 px).

## Driver funnel — how a driver applies (steps, number and list of form fields, ATS/vendor), job board? card fields? filters? pay shown?
- Path: "For Drivers" page → "Search Jobs" → `/career/`. The ATS is detected as **Tenstreet**, with Lever also referenced on the homepage. The FAQ says drivers apply at `/career/` or call the 24/7 recruiter line. The process is profile review, CDL verification, MVR check, then background check.
- No job board appears on the marketing pages: no job cards, filters or pay ranges. The extractor did not reach `/career/`, so field count is unknown; it is likely a Tenstreet application.
- The drivers page sells benefits instead of jobs:
  - medical/dental/vision after 60 days
  - Rapid! PayCard
  - tenure bonus
  - six paid holidays
  - sick pay
  - 401k after 1 year
  - referral bonus ($400 at 160 hrs, $600 at 520 hrs)
  - mention of a mobile app
- Pay is not shown beyond "competitive pay" and "weekly basis".

## Carrier funnel — how a carrier inquires; form fields; services pitched
- Paths: the dedicated "Business Development" phone line; "Contact Us" pills; a footer "Get in Touch" form with 4 required fields (Name, Phone, Email, Company Name).
- Full contact page form (Zoho CRM Web-to-Lead) has 13 visible fields: First Name, Last Name, Title (optional), Company, Website, No. of Trucks, Phone, Email, Street/City/State/Zip (optional), Description. That is long for a first touch.
- The For Customers page has a 4-step process: speak with rep → sign contract and submit orders → billed only while driver is on your clock → 24/7 dispatch to replace drivers.
- Services pitched:
  - Temp-to-Hire (with early buyout)
  - Day-to-Day
  - Dedicated
  - All-In-One (recruiting, safety compliance and payroll at a discount when 10+ drivers are on the PTS payroll)
  - Safety Compliance
  - "Test Drive" (put a prospect on PTS payroll at a discount before hiring them, "no buyouts, fees, or hassle")

## Copy & messaging — tone, top value props, claims and stats used, recurring words/phrases (use the keyword data)
- Tone: corporate and SEO-written, with a strong religious identity. The About page is a founder story and a ministry statement (Pocket Testament League partnership).
- Value props: 24/7 recruiter, vetting and DOT compliance, flexible staffing models, payroll and liability handled, benefits for W-2 drivers.
- Claims and stats:
  - "since 2011"
  - "over 40 years of combined experience"
  - "over 300 clients", "more than 150 drivers"
  - "14+ years" (meta)
  - a client "managing a fleet of over 25 drivers" quote
- Top phrases (home): "premium transport" (18), "driver staffing" (12), "truck driver" (11), "staffing agency" (9), "cdl driver(s)", "safety compliance", "driver placement".
- Top phrases (drivers page): "driver jobs", "cdl drivers", "driving jobs", "job opportunities".
- The copy keyword-stuffs exact-match phrases ("truck driver staffing agency", "CDL driver staffing"), and some sentences come out awkward, e.g. "connecting reliable CDL driver staffing by connecting reliable CDL drivers".

## SEO — title + meta description quality, H1 use, schema types, sitemap size and page types (location pages? blog? job pages?), keyword themes they target
- Titles are short and keyword-led ("Truck Driver Staffing Agency"; "Hire CDL Drivers | Proven Staffing Solutions"). The homepage title omits the brand.
- Meta descriptions are well written and include an offer and a CTA.
- One H1 per page, keyword-targeted. The FAQ H1 is clumsy ("CDL driver staffing FAQ: Get Precise Answers…").
- Schema is the richest of the group: Organization, WebSite, LocalBusiness, **EmploymentAgency**, **FAQPage** (home, drivers, carriers, FAQ), Service, BreadcrumbList, AboutPage, Person, Article, VideoObject, ContactPage, CollectionPage.
- Sitemap (Yoast index):
  - 19 pages
  - ~205 blog posts (94 dated 2025, 111 dated 2026; roughly weekly-plus cadence)
  - a Local SEO KML file
- Location pages: `/truck-driving-jobs-in-dallas/`, `/driver-agency-dallas/`, `/driver-staffing-california/`. About 9 blog posts are Dallas/California-localized ("Truck Driver Qualifications in Dallas", "Work With PTS to Find Qualified Dallas Drivers").
- Blog posts sit at root-level slugs (`/what-do-cdl-drivers-do/`), not under `/blog/`.
- Keyword themes: truck driver staffing agency, hire CDL drivers, CDL driver staffing, temp-to-hire CDL drivers, Dallas/California driver agency, compliance (DQ file, Clearinghouse, DOT physical), driver safety tips.

## Trust signals — reviews, awards, years in business, logos, guarantees
- Since 2011, a 10-year anniversary post, 300+ clients / 150+ drivers.
- Testimonials: a carousel with a named client and company (e.g. Vanessa Ortega, 48FORTY) and a driver testimonial. A TrustIndex Google-review widget is embedded but was blocked in the capture.
- Two physical offices with addresses (Whittier CA, Ontario CA).
- Registered-trademark marks (PTS®).
- No guarantee beyond "Test Drive" (no buyouts/fees) and 24/7 replacement dispatch.
- No client logos or awards seen.

## Design & UX quality — mobile problems, speed (LCP, KB, requests), accessibility red flags (missing alt, tiny tap targets), clutter
- Speed is good: home LCP 1.67 s, 269 KB, 45 requests; other pages LCP 0.6–2.2 s.
- **Contact page CLS 0.854**, a severe layout shift (probably the Zoho form injecting itself).
- Mobile first screen is all text. The verse plus the H1 plus a 50-word bold paragraph fill the screen, and the CTAs are pale and nearly invisible. There is no sticky call or apply bar.
- No horizontal scroll; only 1 tap target under 40 px.
- 0 images missing alt.
- Hero typography is oversized on desktop: the subhead is set at roughly heading size, so it reads as a wall of bold text.
- Content clutter: duplicated phone numbers, two newsletter/contact forms on every page, and empty image areas in the capture.

## Tracking & tools — pixels, chat widgets, ATS/form vendors
- Google Tag (GTM). No Meta, TikTok or LinkedIn pixels detected.
- Chat: Crisp flagged by the detector (not visually confirmed).
- ATS: Tenstreet (drivers), Lever referenced.
- CRM: Zoho CRM Web-to-Lead (carrier contact form). Elementor forms for newsletter and quick contact.
- Reviews: TrustIndex widget, Google review images.

## Strengths worth matching
- Separate, labelled phone lines for carriers ("Business Development") and drivers ("24/7 Recruiter") in the top bar: an instant audience split.
- A clear carrier service menu with named programs (Temp-to-Hire, Test Drive, All-In-One), each with its own page. Productized offers are easy to buy.
- A simple 4-step "how it works" for carriers.
- Strong schema coverage (EmploymentAgency, FAQPage on money pages, Service, Person) and FAQ accordions on every key page.
- A consistent publishing cadence (~2 posts per week) with compliance topics fleets actually search (DQ file, Clearinghouse, DOT physical).
- Concrete driver referral bonus amounts.
- Fast, light pages.

## Weaknesses we can beat
- The hero leads with a Bible verse and a 50-word paragraph. There is no clear "who is this for / what do I do next", and the CTAs are nearly invisible.
- No visible job board, pay ranges or job cards. Drivers must leave for the career page or call.
- The carrier contact form has 13 fields on a CLS-0.85 page.
- Keyword-stuffed, sometimes ungrammatical copy, with no driver-voice or carrier-pain copy.
- No lease-purchase, owner-operator or SAP-friendly content at all. The site is local/regional W-2 staffing only.
- Mobile has no sticky call/apply bar.
- Thin social proof: one testimonial at a time, no review count shown, no client logos.

## Scores (1–5)
- Design: 3 — clean palette, but text-wall hero, empty boxes
- Copy clarity: 2 — verse-first hero, keyword-stuffed sentences
- Driver funnel: 2 — no on-site jobs, no pay shown
- Carrier funnel: 3 — clear programs, but 13-field form
- SEO: 4 — rich schema, 200+ posts, local pages
- Trust: 3 — since 2011, offices, few reviews
- Mobile & speed: 3 — fast, but hidden CTAs, CLS 0.85
