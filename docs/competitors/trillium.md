# Trillium Staffing (https://trilliumstaffing.com/)

Note: the main crawl labelled the "forgot password" page as "drivers". A one-page supplementary crawl of the job-seeker home /jobs/ is in `../trillium-jobs/`. One CDL job page and robots/sitemap were checked with single curl requests. The large blank area on the home desktop screenshot is probably a Vimeo video that our network blocked, so it is not necessarily broken for real users.

## Snapshot — audience mix (drivers vs carriers), positioning in one line, platform/tech
- Audience: 50/50 job seekers vs employers via a split hero ("Find a Job" / "Find Talent"), but CDL is only one of 5 verticals (Industrial, Construction, CDL Drivers, Casual Drivers, Clerical). Its driver arm is branded "Trillium Driver Solutions".
- Positioning: a large national generalist staffing firm (90–100+ offices, about 40 years, "26th largest industrial staffing firm") offering temp, contract and permanent staffing.
- Important exclusion stated on the contact page: they do not staff "OTR drivers paid by mileage, owner/operators, independent contractors". The OTR, lease-purchase and owner-operator market is explicitly open.
- Platform: custom PHP job portal (/jobs, /hire) + WordPress blog (/blog). Bullhorn Automation (Herefish), Indeed Apply integration, OneTrust cookies.

## Homepage layout — section order top to bottom; hero headline/subhead (short quote); primary CTAs; visual style (colors, imagery, density)
1. Header: logo "Your Partner at Work", 4 nav items (Find a Job, Find Talent, About Us, Contact), plus keyword and location search boxes under the nav
2. Diagonal split hero. Left (orange): "Did you know that we place thousands of people annually?" → FIND A JOB, with "Browse thousands of open positions…". Right (blue): "You expect the best and we deliver!" → FIND TALENT, with "hundreds of thousands of qualified screened candidates".
3. (Blocked Vimeo video area: large blank space in our capture)
4. Navy testimonial band with a giant logo mark: a client quote ("Deb") about reps who "interviewed, tested, and drug-screened applicants"
5. Footer: "Contact us by EMAIL or call 1-866-246-0185", legal links
- The home page has only 114 words. Style: orange + royal blue + navy, Libre Franklin, real-looking (non-AI) people photos, playful diagonal shapes, ▶ glyph buttons. Bold but dated, with very low content density.

## Driver funnel — how a driver applies (steps, number and list of form fields, ATS/vendor), job board? card fields? filters? pay shown?
- /jobs/ "Find A Job": hero, "Top Industries" cards (CDL Drivers, Casual Drivers…), a sign-up/sign-in block, and "Recent Job Postings" (9 cards: title, city/state, "Posted N hours ago") → See All.
- Job board: /jobs/search (keyword + location) and /jobs/by-industry/cdl-drivers. Very fresh (posted hours ago). Mixed with welders, machinists and warehouse roles.
- Job detail: the title is H1-like; the description includes pay in text (e.g. "$1,305 per week – if 5-day schedule"), dedicated routes, Clarksville TN base. Apply = enter your email first (account-based flow, /jobs/signup), OR Indeed Apply button.
- Account wall: sign up / sign in / forgot password are prominent across the job-seeker section. That is friction for drivers on phones.
- No CDL-specific filters (home time, equipment, pay, experience). No lease-purchase or SAP content. Driver-specific selling points are almost absent.

## Carrier funnel — how a carrier inquires; form fields; services pitched
- /hire "Find Talent": 35+ years, 90+ offices, temp/contract/permanent → "PLACE ORDER" button, plus industry cards and a /hire/process page.
- Contact form (/hire/contact), 13 fields: Email, First, Last, Company, Address, Country, City, State, Postal Code, Phone, Purpose (select), Positions Needed, Requests/Comments. A long, generic form.
- Separate employer phone 1-866-512-1750 (8–5 ET).
- CDL pitch: partners with "private fleets, third party logistics companies, for hire carriers, and LTL carriers".

## Copy & messaging — tone, top value props, claims and stats used, recurring words/phrases (use the keyword data)
- Tone: generic staffing-corporate with exclamation marks ("dream job!", "You expect the best and we deliver!"). Card copy is a repeated template ("We are proud to offer … careers in the below positions and more! And if you don't see your dream career may not be listed here, doesn't mean…"). It is ungrammatical and copy-pasted across industries.
- Value props: scale (thousands placed, 90+ offices, 22,000 companies, 2 million applicants), screening (tested and drug-screened), speed, longevity.
- Claims/stats: "35+ years" in some places and "40 years" in others (inconsistent), 90+ / 100+ offices, 22,000 companies, 2M applicants, "26th Largest Industrial Staffing Firm", "60th Largest Staffing Firm".
- Top words (home/hire/jobs): find, job, trillium, talent, career, staffing, drivers, dream, posted. Blog: staffing, careers, best, firm, construction, culture, largest, brightest. Phrases: "find job", "find talent", "dream career", "trillium staffing", "staffing firm", "driver staffing".

## SEO — title + meta description quality, H1 use, schema types, sitemap size and page types (location pages? blog? job pages?), keyword themes they target
- Weak: generic titles ("Trillium Staffing - Home", "Trillium Staffing - Jobs", "Trillium Staffing - Professionals for Professionals"). Job detail pages also use "Trillium Staffing - Jobs" as the title, so job title and city are absent from the title.
- No meta descriptions and no canonical tags on any crawled portal page. The home page has no H1. /hire has 3 H1s, /jobs has 4 H1s, and the blog index has 10 H1s.
- Schema: none on portal pages. Job detail pages do carry JobPosting JSON-LD (ISO datePosted, Place/PostalAddress) without baseSalary.
- Sitemap: /sitemap.xml and /sitemap_index.xml return 404 (an HTML "Page Not Found" page), and robots.txt lists no sitemap. Job pages are discoverable only through links and Indeed.
- Blog: WordPress, mostly corporate PR (awards, acquisitions, anniversary). 12 of 12 images lack alt text.
- Themes: generic staffing, industry hubs (/jobs/by-industry/cdl-drivers). They rely on brand, Indeed syndication and the office network rather than SEO.

## Trust signals — reviews, awards, years in business, logos, guarantees
- Strongest in group B: Forbes "America's Best Recruiting and Staffing Firms" (2024), SIA Largest Staffing Firm lists, Best and Brightest Companies to Work For (several years), Staffing Industry awards, 40th anniversary, acquisitions.
- Short client testimonials (first name only: "Deb", "Jeff").
- Big numbers: 22,000 companies, 2M applicants, 90+ offices. But these awards live in the blog, not on the hire or home pages. No star ratings or driver reviews.

## Design & UX quality — mobile problems, speed (LCP, KB, requests), accessibility red flags (missing alt, tiny tap targets), clutter
- Home: LCP 0.76s, 210 KB, 14 requests (light). /jobs: LCP 1.14s, 567 KB. CLS is poor on the job-seeker pages (0.27 on /jobs, 0.56 on the password page) because of late-loading header elements.
- Mobile: the search boxes sit above the logo; the split hero stacks awkwardly with buttons floating over photos; 3 small tap targets. The first screen has no phone number or Apply button.
- Accessibility: 6 of 9 images lack alt text on /hire and /jobs. Small caps "SIGN IN" buttons. Arrow-glyph "▶" used inside button labels.
- Clutter: the job-seeker header has 9 controls (Find Job, Find Talent, All Job Openings, Job Industries, About, Sign Up, Sign In, plus 2 search boxes).

## Tracking & tools — pixels, chat widgets, ATS/form vendors
- Google Analytics (universal/ssl), Bullhorn Automation / Herefish, ZoomInfo (zi-scripts) visitor tracking, Mailchimp (chimpstatic), Zoho SalesIQ and PureChat chat scripts, OneTrust consent, Vimeo.
- ATS/apply: proprietary job portal with accounts, Indeed Apply widget. No Meta pixel detected.

## Strengths worth matching
- A split hero that serves both audiences in one glance, with search boxes in the header
- A fresh, live job feed ("posted 3 hours ago") and industry hub pages
- Pay stated in job descriptions; JobPosting schema on job pages; Indeed Apply as a one-tap option
- Heavy third-party credibility (Forbes, SIA, years, office count) plus big numbers
- Real-people photography instead of AI imagery

## Weaknesses we can beat
- A generalist: CDL is buried next to welders and clerical work; no driver-specific benefits, filters or language
- Explicitly does not serve OTR-per-mile, owner-operators or independent contractors (our lease-purchase and OTR niche)
- Account/email wall before applying; awkward mobile layout; poor CLS on the job pages
- Near-zero on-page SEO: no meta descriptions, generic titles, no sitemap, multiple or missing H1s
- Copy-pasted, ungrammatical industry blurbs; awards hidden in the blog instead of on the money pages
- A 13-field employer form

## Scores (1–5) — design, copy clarity, driver funnel, carrier funnel, SEO, trust, mobile & speed (one line each with a 3–8 word reason)
- Design: 2 — bold split hero, dated, cluttered portal
- Copy clarity: 2 — generic, copy-pasted, ungrammatical blurbs
- Driver funnel: 3 — live jobs, but account wall, mixed industries
- Carrier funnel: 3 — Place Order CTA, 13-field generic form
- SEO: 1 — no metas, sitemap, or proper H1s
- Trust: 4 — Forbes/SIA awards, 40 years, big numbers
- Mobile & speed: 3 — light pages, poor CLS, awkward stacking
