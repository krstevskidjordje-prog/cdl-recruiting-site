# CDL Recruitments (https://cdlrecruitments.com/)

## Snapshot — audience mix (drivers vs carriers), positioning in one line, platform/tech
- Audience mix: about 70% carriers / 30% drivers. The hero targets fleet owners, and drivers get a secondary "Find Trucking Jobs" button and a 3-question matcher.
- Positioning: a Class A driver recruiting **and trucking marketing** agency (social, lead gen, email, web dev for carriers). It is based in Des Plaines IL; its timeline says founded in Miami in 2017.
- **Closest model to Mile Wise.** It recruits Class A drivers for company, owner-operator and lease-purchase seats, and it asks drivers about **SAP status**.
- Platform: WordPress + Elementor on a ZozoThemes theme (demo assets still referenced), Yoast SEO, Contact Form 7, the "AI Engine" WP chatbot ("CDL Assistant"), React bits for the job matcher, and a "CDL cost-per-hire calculator" page.

## Homepage layout — section order top to bottom; hero headline/subhead (short quote); primary CTAs; visual style (colors, imagery, density)
1. Dark navy header (Home, About, Drivers ▾, Carriers ▾, News, Careers, Contact).
2. Hero, dark with no image: eyebrow "For fleet owners tired of leads that don't convert", H1 "Find qualified CDL Class A drivers that fit your operation", subhead "You don't need more applicants, you need the right ones." CTAs: "Hire Drivers Now" (red) and "Find Trucking Jobs" (red).
3. "What We Do: Truck Driver Recruiting That Matches Your Operation" (strong pain copy) + "View More".
4. Tabs for Recruiting Services and Marketing Services. Three image cards: Company Driver ("Start Hiring"), Owner Operator ("Bring New Truck"), Lease Purchase ("Lease Your Truck").
5. About block with a truck photo and phone badge. A counter row that renders **"0 Partners / 0+ Hired Drivers / 0 Years of Experience / 0+ Marketing Projects"** (the counters never animate in the capture or in the DOM text).
6. A large empty white gap (~600 px) and a red world-map band with a truck cut-out and no text (an empty or broken section).
7. Team carousel (headshots with names: CEO, recruiting managers, CDL recruiters).
8. FAQ accordion + "Your Trusted Recruitment and Marketing Partner" red card.
9. Value strip + phone CTA, then footer.

- Visual style: navy/black, bright red and white; a trucking-red theme with stock truck photography. It looks good above the fold, then falls apart with empty sections, zero counters, and a chatbot bubble with a broken avatar overlapping content.

## Driver funnel — how a driver applies (steps, number and list of form fields, ATS/vendor), job board? card fields? filters? pay shown?
- `/find-trucking-jobs/`: "Find the job that fits your life." A **3-question matcher**:
  1. run type (OTR / Regional / Local / Dedicated)
  2. trailer (Dry Van / Reefer / Flatbed / Conestoga, multi-select)
  3. **"Are you enrolled in the SAP program?" Yes/No** ("so we only show you jobs you're eligible for")
- The matcher ends in "Show My Matches", then an "Edit answers" / "View all jobs" state.
- No contact fields are on the matcher page, and the results were not seen (forms were not submitted). The capture did not show job cards, pay or a public job list.
- No ATS detected. A "Refer a Friend" page and a chatbot exist.
- Driver content is thin, at 193 words on the jobs page.

## Carrier funnel — how a carrier inquires; form fields; services pitched
- Carrier page (`/recruiting-services-2/`) has a pain-led intro, "Recruit a Driver Now" and phone CTAs. The Contact Form 7 lead form has 11 user fields: First Name, Last Name, Company Name, Number of Trucks, Primary Route (select: Local/Home daily…), Company State (select), Zip, Email, Phone, SMS/promo consent Yes/No radio, Terms checkbox.
- This is a good qualifying form (fleet size, route type, state), though it sits low on the page under an empty image block.
- Services pitched:
  - recruiting for company drivers, owner-operators and lease-purchase (filling lease trucks)
  - marketing: social media, carrier lead generation, email marketing, web development
  - a free CDL cost-per-hire calculator
  - "3 Recruiting Packages" (mentioned, not shown)
- Value cards: Customized Candidate Search, Time Efficiency, Long-Term Retention, Reliable Safety-First Drivers (mentions CSA score and insurance).

## Copy & messaging — tone, top value props, claims and stats used, recurring words/phrases (use the keyword data)
- Tone: **the best carrier-pain copy in group C.** It is direct and operator-voiced, e.g. "Every empty seat is a truck that isn't earning", "a parked truck costs you whether it's earning or not", and applicants "don't show up for orientation". The blog copy, by contrast, is generic and dated ("ever-evolving landscape").
- Value props: matched (not more) applicants, screening against lanes/pay/home time, retention, and recruiting plus marketing under one roof.
- Claims and stats:
  - "8+ years of industry experience"
  - "Trust Score 5.0 (Based on 78 reviews)", unsourced
  - "Driver Happiness 98%", "Successful Recruiting 100%", unsourced progress bars
  - "50 carrier clients" (2021 timeline)
  - counters showing 0
- Top phrases: "cdl recruiter" (9), "cdl recruitments", "recruiting manager", "cdl class", "lease purchase", "company driver", "owner operator", "recruit driver".

## SEO — title + meta description quality, H1 use, schema types, sitemap size and page types (location pages? blog? job pages?), keyword themes they target
- Titles use the "Keyword - CDL Recruitments" pattern ("CDL Driver Recruiting Agency - CDL Recruitments"). The carrier URL is `/recruiting-services-2/`, a leftover duplicate slug, and `/recruiting-services/` also exists, which risks cannibalization. `/web-developing-2/` is another duplicate.
- Meta descriptions: the jobs page has **none**; the others are generic.
- **H1 missing** on the carriers, about, FAQ, contact and blog pages (only the home and jobs pages have one). Counter values ("0", "8") are marked up as H3.
- Schema is Yoast default only: WebPage, WebSite, Organization, BreadcrumbList, ImageObject. No FAQPage despite FAQ accordions, and no LocalBusiness or JobPosting.
- Sitemap: 18 pages + 28 posts (+ portfolio/author sitemaps), about 46 URLs.
- Blog posts were published Jan 2024 (lastmod all March 2025) with no fresh content since. Topics are driver-pay and recruiter listicles ("Highest Paid Semi Truck Driver Jobs…", "Average Truck Driver Pay Per Mile", "Truck Driver Recruiting Agency").
- No location pages and no job pages.
- Keyword themes: truck driver recruiting agency, CDL recruiter, Class A truck driver jobs, highest paying trucking jobs, owner operator jobs, regional/part-time truck driving jobs.

## Trust signals — reviews, awards, years in business, logos, guarantees
- A named team with headshots and titles (CEO "Boris P.", recruiting managers, CDL recruiters), first name + last initial only. The photos look stock or AI-generated.
- Unverified "Trust Score 5.0 / 78 reviews" and percentage bars. Client testimonials on the carrier page ("What Our Clients Say").
- A timeline (2017 founded → 2021 50+ carriers, dispatch department added). A physical address in Des Plaines, IL, and a "24/7 Support" phone.
- The counters display **0**, which actively undermines trust. No logos, awards or guarantee.

## Design & UX quality — mobile problems, speed (LCP, KB, requests), accessibility red flags (missing alt, tiny tap targets), clutter
- **Homepage weighs 19.3 MB over 133 requests** (uncompressed images), with DOMContentLoaded at 3.6 s and load at 5.0 s. LCP is 2.1 s only because the hero has no image. The about page is 1.3 MB.
- Mobile: the chatbot bubble pops over the "What We Do" heading on the first screen, and its broken avatar shows the alt text "AI Engine Chatbot". The hero CTAs are fine. 5 small tap targets, no horizontal scroll.
- Accessibility: 10 of 39 images on the home page lack alt text, 5 of 19 on the carrier page, and 6 of 17 on the blog. The headings hierarchy is broken (missing H1s, numbers as H3).
- Layout bugs: large empty white blocks on home and carrier pages, an empty red band, zeroed counters, and an empty card next to the container-port photo.
- CLS is about 0.08–0.095 on inner pages (borderline).

## Tracking & tools — pixels, chat widgets, ATS/form vendors
- Google Tag (GTM), Cloudflare Insights. No Meta, TikTok or LinkedIn pixel detected.
- Chat: AI Engine WordPress chatbot ("CDL Assistant"). The detector also flagged Crisp (unverified).
- Forms: Contact Form 7 with SMS consent radio + Terms checkbox, plus a honeypot field. No ATS.
- Tools: a CDL cost-per-hire calculator page and a React job-matcher quiz.

## Strengths worth matching
- **Carrier pain copy** ("a parked truck costs you…") that sounds like an operator, and the "you need the right ones, not more applicants" framing.
- A three-seat-type service structure: Company Driver / Owner Operator / Lease Purchase, each with its own CTA. This maps directly to Mile Wise.
- **A driver matcher that asks about SAP status up front**, which is unique in the group and directly relevant to Mile Wise's SAP-friendly niche. Multi-select trailer and run-type chips are a low-friction first step.
- A qualifying carrier form (number of trucks, primary route, state).
- A cost-per-hire calculator as a carrier lead magnet.
- A named recruiter team on the homepage.

## Weaknesses we can beat
- Broken execution: zeroed counters, empty sections, a broken chatbot avatar, and a 19 MB homepage.
- Missing H1s, no FAQ schema, duplicate `-2` slugs, a blog stale since Jan 2024, and no location or job pages. SEO is essentially absent.
- The driver funnel ends in a quiz with no visible jobs or pay. There is no SAP explainer content despite asking about SAP.
- Unverifiable trust claims (5.0 / 78 reviews, 98% happiness bars), and the team photos look stock.
- The pivot into "marketing services" muddies the recruiting message.
- Lease-purchase is pitched only to carriers ("lease your truck"). There is no driver-side explanation of lease-purchase pros and cons.

## Scores (1–5)
- Design: 2 — strong hero, then empty broken sections
- Copy clarity: 3 — sharp carrier copy, thin driver copy
- Driver funnel: 3 — SAP-aware matcher, but no jobs shown
- Carrier funnel: 3 — qualifying form buried under gaps
- SEO: 2 — missing H1s, stale blog, ~46 URLs
- Trust: 2 — zero counters, unsourced 5.0 rating
- Mobile & speed: 2 — 19 MB home, chatbot covers content
