# HolyRecruit (https://www.holyrecruit.com/)

Crawl note: 7 pages captured (home, /cdl-drivers, /carriers, /about, /faqs, /contact-us, /blogs). Background hero images loaded, but many inline Squarespace images were lazy-loaded and still blank at capture time, and the brand webfont was blocked (text fell back to a Times-style serif). So judge the layout and colours, not the exact typography or imagery. Third-party embeds (consent, a hulo.dev widget, Pardot/"go.centerlinedrivers.com" form calls) were blocked. This is probably why the contact page shows no form.

## Snapshot — audience mix (drivers vs carriers), positioning in one line, platform/tech
- Mix: about 70% carriers and 30% drivers. The homepage, meta description and services all target small and mid-sized carriers; drivers get one page plus FAQs and a newsletter.
- Positioning: "The Recruiting Partner Built for Growing Carriers." This is recruiting **plus DQ-file (Driver Qualification) compliance support**, with a driver mentorship and community angle.
- Platform: Squarespace (about 31–36 scripts per page), Termly consent, Google Tag, and Pardot form calls. Charlotte, NC address (an executive-suite office).

## Homepage layout — section order top to bottom; hero headline/subhead (short quote); primary CTAs; visual style (colors, imagery, density)
1. Navy header (logo with a yellow "H", 6 uppercase links, a pale-blue "Talk with our team" pill).
2. Hero (cream background): brand name "HolyRecruit" as the headline with the tagline "Stronger Teams. Smoother Operations." and a **Talk with our team** CTA. The image area sits left or above, and on mobile it is a large empty block before the text.
3. "The Recruiting Partner Built for Growing Carriers" with intro copy and the CTA again.
4. "Why Carriers Choose HolyRecruit": 3 columns (true partner, active driver pipeline, ongoing workforce support).
5. Navy band "The Right Drivers. The Right Support." with **Carriers** and **Drivers** buttons.
6. "You Have a Business to Keep Moving" (light blue, image and text).
7. "How To Work With Us": 3 steps (Connect → Tell us what you need → Put your plan in motion) and Contact us.
8. Orange band: driver newsletter signup (first name, last name, email).
9. Steel-blue band: carrier newsletter signup (same 3 fields).
10. "Know Who You're Doing Business With": a Carrier Forensics Checklist 2026 lead magnet.
11. Footer: Women In Trucking Association badge, nav, phone and email, address.
- Visual style: navy, cream, yellow, orange and steel blue. Too many competing colour bands. Uppercase serif buttons, stock-style trucking photography (the drivers hero shows a truck on a desert highway), low information density, lots of empty space. The hero has no H1 and no value proposition beyond the brand name. It looks like a template.

## Driver funnel — how a driver applies (steps, number and list of form fields, ATS/vendor), job board? card fields? filters? pay shown?
- **There is no application form and no job board.** The /cdl-drivers CTAs ("Match with your next seat", "Let's talk about your next move" ×3) lead to a conversation: an "Open Holy Talk" onboarding call about experience, pay expectations and home time. Then they match you with "CDL A opportunities from carriers we work with directly", and you "stay connected" (mentorship, focus groups, community platform).
- Fields: none on-site for drivers apart from the newsletter (first name, last name, email). The contact page's form or booking embed did not render (a blocked third-party widget).
- No jobs, pay, carriers or filters are shown. The driver FAQ teaser asks exactly the questions the page never answers ("What company is the job with? What does it pay?").
- They mention working with carrier ATSs (Tenstreet, IntelliApp) in the FAQ. No ATS is used for driver intake on the site.

## Carrier funnel — how a carrier inquires; form fields; services pitched
- CTA everywhere: "Talk with our team" (goes to contact). There is no visible inquiry form in our crawl.
- **Turnover cost calculator** (the standout): sliders for power units, company drivers, annual turnover %, dedicated lanes and a training department toggle. It outputs a live "fleet snapshot" (drivers lost/year, gross revenue, net profit at 8%, contracts at risk, annual turnover cost such as "$380,900 — 132% of your net profit") and a risk level ("CRITICAL"). The full breakdown and Year-1 scenario are **gated** ("unlock after a quick intro"). It cites ATRI, NASEM, FMCSA, VTTI and Stay Metrics, with footnoted sources and a modeled ROI ("12 placements × $3,500").
- Services: DQF setup & audit, driver lead pre-screening, ongoing DQF management, DQF cleanup & compliance review, driver placement, and placement + DQF package. They are listed as plain text lines with no detail or pricing.
- Other lead magnets: a Carrier Forensics Checklist (7 public-record checks) and a carrier newsletter.

## Copy & messaging — tone, top value props, claims and stats used, recurring words/phrases (use the keyword data)
- Tone: warm, consultative, partnership-first, somewhat generic ("stronger teams", "keep moving", "right support"). The FAQs are notably candid and driver-empathetic ("I have a violation, accident, or failed test. Am I done?", "Will you recruit my drivers away later?", "Why does a carrier pay you…?").
- Value props: a dedicated accessible team, an active driver pipeline, DQ-file and compliance support beyond placement, mentorship and community for drivers, and no cost to drivers.
- Stats are only in the calculator (industry turnover 77.6%, ATRI figures). There are no company metrics (placements, carriers, years).
- Top words: driver(s), carriers, team, support, workforce, recruiting, turnover, insurance. Top phrases: "recruiting partner", "workforce support", "driver pipeline", "growing carriers", "next move", "net profit", "driver turnover".

## SEO — title + meta description quality, H1 use, schema types, sitemap size and page types (location pages? blog? job pages?), keyword themes they target
- Titles and metas are decent on main pages ("CDL Driver Recruiting for Carriers | HolyRecruit"). Squarespace appends "— Holy Recruit", which creates duplicate branding ("| HolyRecruit — Holy Recruit"). The blog index title is "blog — Holy Recruit" with **no meta description**.
- H1s are broken: home, drivers, about, FAQ and contact have **no H1**. On carriers the H1 is the calculator heading. The blog index renders **11 H1s** (one per post).
- Schema: WebSite only (no Organization, EmploymentAgency, FAQPage or Article).
- Sitemap: 68 URLs, mostly blog posts, category and tag pages. It includes junk duplicate slugs ("/blogs/carrier-challenges-lc8zn-mw227-5d73m-wcwa8" and similar). There are no location pages and no job pages.
- The blog is solid and question-led (about 11 posts: truck abandonment, home time, dispatcher retention, DQ files before a DOT audit, documents to have before applying, small-carrier benefits). Keyword themes: "driver retention", "truck driver recruiting", "DQ file", "SAP-friendly trucking jobs" (a category), "getting back into trucking", "trucking companies for new drivers".

## Trust signals — reviews, awards, years in business, logos, guarantees
- Named founders with bios (CEO Sanja "Sunny" Kruse, COO Chris Allison), a Women In Trucking Association badge, a physical address, phone and email, and research-cited calculator numbers.
- Missing: testimonials, reviews, placement counts, years in business, carrier logos, any guarantee (the FAQ asks "What if the driver leaves…?" but the answer is hidden behind an accordion). The founders' backgrounds are workforce development and software, not trucking. This is a credibility gap with drivers.

## Design & UX quality — mobile problems, speed (LCP, KB, requests), accessibility red flags (missing alt, tiny tap targets), clutter
- Speed: LCP 0.7–1.3s, but heavy pages. Home is 1.9MB in 84 requests and the blog is **5.0MB**. Each page makes 70–84 requests (Squarespace overhead).
- Mobile: the first screen is mostly an empty image block, then the brand name and CTA, with no value prop above the fold. There are 8 tap targets under 40px. No horizontal scroll.
- Accessibility: **white text on bright yellow buttons** has very low contrast. Some CTAs render as squashed pills (text overflowing a thin bar). Missing alt text is common (14 of 17 images on the blog, 3–4 per page). Headings are not semantic (no H1).
- Clutter: 5 competing background colours and repeated "Talk with our team" CTAs (4+ per page) with no differentiation. Large blank image areas.

## Tracking & tools — pixels, chat widgets, ATS/form vendors
- Google Tag, Termly consent manager, Salesforce Pardot (pi.pardot.com and go.centerlinedrivers.com, which suggests a shared or related marketing setup with Centerline Drivers), a hulo.dev embed (probably a form or booking tool), and Font Awesome. No chat widget and no Meta pixel. The FAQ mentions Tenstreet and IntelliApp as carrier ATSs they integrate with.

## Strengths worth matching
- **Turnover cost calculator** with sliders, a live snapshot, a risk level and cited sources. It is a great carrier lead magnet. Gate only the deep breakdown, not the headline number.
- Candid, objection-handling FAQs for both drivers (violations, failed tests, home time, cost) and carriers (fees, no-shows, poaching, ATS compatibility).
- DQ-file and compliance services as an add-on, which sets them apart from pure recruiters.
- A real team with names and bios, plus a Women In Trucking membership.
- A question-led blog serving both audiences; driver and carrier newsletters; a downloadable checklist.

## Weaknesses we can beat
- No driver application, no jobs, no pay and no carriers named. Drivers must book a call, which is high friction for people applying from a truck stop.
- No H1s, weak schema, junk sitemap slugs, a blog index without a meta description, and duplicated title branding.
- Template-looking design: the brand name as the hero headline, empty image blocks, low-contrast yellow buttons, too many colour bands.
- Heavy pages (up to 5MB) and 70–84 requests per page on Squarespace.
- No social proof (zero testimonials or placement numbers) and no trucking background on the leadership team.
- Contact depends on third-party embeds that can fail silently, leaving no visible form.

## Scores (1–5)
- Design: 2 — template look, colour clutter, weak hero
- Copy clarity: 3 — warm but generic; FAQs excellent
- Driver funnel: 1 — no form, jobs or pay; call only
- Carrier funnel: 4 — great calculator, but gated and formless
- SEO: 3 — good blog; missing H1s, junk slugs
- Trust: 3 — named team, WIT badge, no reviews
- Mobile & speed: 2 — heavy pages, empty hero, small targets
