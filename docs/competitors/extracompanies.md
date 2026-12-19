# Extra Companies (https://extracompanies.com/)

Crawl note: only 1 page captured, which is correct. The site is a single-page app with anchor navigation (Services, Positions, Industries, Employers, Contact); the only internal link is "/". /robots.txt and /sitemap.xml return the app's HTML shell (neither exists). The raw HTML body is just `<div id="root"></div>`, so all content is rendered client-side. During the run the browser also tried Wix hosts (parastorage, frog.wix.com, panorama.wixapps) and Sentry. The source is unconfirmed: it could be a legacy Wix asset or the "Apply" destination.

## Snapshot — audience mix (drivers vs carriers), positioning in one line, platform/tech
- Mix: about 85% carriers and 15% drivers. Every section speaks to employers; drivers get one card and one short band.
- Positioning: "CDL Driver Staffing & Recruiting That Keeps Freight Moving." Covers temp CDL staffing, direct hire, independent-contractor sourcing and owner-operator recruiting for carriers, distributors and private fleets (Class A and B).
- Platform: a Vite/React-style SPA (one JS module and one CSS file, Inter from Google Fonts). 4 requests in total. No CMS, no analytics.

## Homepage layout — section order top to bottom; hero headline/subhead (short quote); primary CTAs; visual style (colors, imagery, density)
1. Sticky dark header: wordmark plus "CDL STAFFING & RECRUITING" in cyan, 5 anchor links, and a cyan **Request Drivers** button.
2. Hero (navy-black with a cyan glow): pill eyebrow "Temporary drivers • Direct hire • Owner-operators", H1 "CDL Driver Staffing & Recruiting That Keeps Freight Moving". The subhead says they help carriers, distributors and private fleets "find qualified CDL drivers fast". CTAs: **Request Drivers** (solid cyan) and **Apply as a Driver** (ghost). Below are 4 non-interactive tags (Class A, Class B, Temp Staffing, Direct Hire). On the right is a "Why companies call us" card listing the 4 services.
3. "What we do": 4 service cards with emoji icons (🚛 📋 🤝 🏢).
4. "Positions We Staff & Recruit": a 12-tag grid (Class A/B, local, regional, OTR, yard jockeys, foodservice, port/intermodal, flatbed, dry van, reefer, owner-operators).
5. "Industries We Support": 8 numbered cards (foodservice, freight, private fleets, retail/grocery, construction, port/intermodal, final mile, manufacturing).
6. "Why us": 6-item checklist plus two side cards (For Employers & Carriers → Request Drivers; For CDL Drivers → Apply Now).
7. "Looking for your next opportunity?" driver band → **Click Here to Get Started**.
8. Contact: "Request drivers or ask about our services" with the form and email.
9. Minimal footer.
- Visual style: a dark "tech SaaS" theme (navy-black, cyan accent, Inter), rounded cards, eyebrow labels. Clean and consistent but generic. There is no photography, no trucks and no people (emoji instead of icons). Density is moderate. It looks like an AI/template landing page with no brand personality.

## Driver funnel — how a driver applies (steps, number and list of form fields, ATS/vendor), job board? card fields? filters? pay shown?
- There is no driver application on the site and no job board. "Apply as a Driver", "Apply Now →" and "Click Here to Get Started" all appear to point to the same contact area (no external link detected; 0 external links). The destination could not be confirmed without clicking through.
- The only form is the employer contact form, so drivers have to use a carrier-oriented form or email.
- No pay, jobs, home time, equipment matching or SAP or experience messaging.

## Carrier funnel — how a carrier inquires; form fields; services pitched
- CTAs: Request Drivers (header, hero, employer card).
- Contact form, 6 fields: Your name*, Company, Email*, Phone, Service needed (select), "Tell us about your needs" (placeholder asks for driver count, location, timeline, license class). Button: "Send Message". Email: connect@… No phone number anywhere on the site.
- Services: CDL temporary staffing (call-outs, vacations, seasonal surges), direct hire recruiting, independent-contractor sourcing, owner-operator recruiting. 8 industries listed.

## Copy & messaging — tone, top value props, claims and stats used, recurring words/phrases (use the keyword data)
- Tone: corporate staffing-agency, clear but bland ("Flexible solutions for short-term and long-term hiring", "Relationship-driven approach").
- Value props: transportation-only focus ("not a generalist staffing firm"), speed for urgent coverage, flexible models (temp, direct, contractor), screening to your requirements.
- Claims and stats: none. No numbers, timelines, geography details or guarantees.
- Top words: drivers (24), recruiting (19), CDL (17), staffing (12), direct hire (8), contractor (8). Top phrases: "direct hire", "CDL drivers", "independent contractor", "private fleets", "owner-operator recruiting", "temporary staffing".

## SEO — title + meta description quality, H1 use, schema types, sitemap size and page types (location pages? blog? job pages?), keyword themes they target
- Title: "Extra Companies CDL Staffing" (weak and brand-first). **No meta description, no canonical, no OG or social tags, no schema.**
- One good H1 (keyword-rich), with logical H2 and H3s.
- **Client-side only rendering**: the raw HTML is an empty root div, so non-JS crawlers, link previews and some AI crawlers see nothing.
- No robots.txt and no sitemap (both return the SPA shell). One URL in total: no service pages, location pages, blog or job pages.
- Keyword themes, from on-page text only: "CDL staffing", "CDL temporary staffing", "direct hire CDL recruiting", "owner-operator recruiting", "Class A/B drivers", industry verticals.

## Trust signals — reviews, awards, years in business, logos, guarantees
- Essentially none: no testimonials, client logos, years in business, team, address, phone, licensing, insurance or guarantees. Only an email address and a © 2026 line.

## Design & UX quality — mobile problems, speed (LCP, KB, requests), accessibility red flags (missing alt, tiny tap targets), clutter
- Speed: LCP 1.06s, 429KB (mostly the JS bundle), only 4 requests. Fast, but it depends on JS.
- Mobile: no horizontal scroll and 0 tap targets under 40px. However, **no mobile menu** is visible (the nav links disappear and only "Request Drivers" remains), and the hero copy fills the whole first screen before the CTAs. The viewport sets `maximum-scale=1`, which **disables pinch-zoom** (an accessibility failure).
- Accessibility: emoji used as icons with no labels, and grey-on-navy body text in cards has low contrast. The "Class A / Class B / Temp Staffing" pills look like buttons but are not interactive.
- Clutter: low. The page is clean but very samey (card grid after card grid).

## Tracking & tools — pixels, chat widgets, ATS/form vendors
- No Google Tag, Meta pixel or analytics detected, and no chat. The form is custom (no vendor). There were attempted Sentry and Wix network calls, plus OneTrust/cookielaw consent attempts.

## Strengths worth matching
- A clear dual CTA in the hero (Request Drivers vs Apply as a Driver) with a one-line positioning eyebrow.
- Explicit lists of positions and industries help carriers self-qualify, and they double as SEO and service-page seeds.
- Service-model clarity (temp vs direct hire vs contractor vs owner-operator). Mile Wise could similarly separate company/CPM vs lease-purchase.
- The contact form prompts for exactly the right details (driver count, location, timeline, license class).
- Very light and fast.

## Weaknesses we can beat
- No driver funnel at all: no application, jobs, pay or SAP and experience messaging.
- No trust: no phone, address, reviews, logos, numbers or team.
- Invisible to search: CSR-only, no meta description or OG, no sitemap or robots, a single URL, no schema.
- Generic AI-template look with emoji icons and no imagery of trucks or drivers.
- No mobile menu and zoom disabled.
- No analytics, so they cannot optimize.

## Scores (1–5)
- Design: 3 — clean dark theme, generic, emoji icons
- Copy clarity: 3 — clear services, no proof or specifics
- Driver funnel: 1 — no application or jobs at all
- Carrier funnel: 3 — single decent form, no phone
- SEO: 1 — CSR-only, no meta, no sitemap
- Trust: 1 — no proof, phone or address
- Mobile & speed: 3 — fast, but no menu and zoom locked
