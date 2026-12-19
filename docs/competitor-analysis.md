# Competitor analysis: CDL-A driver recruiting websites

Crawled December 2026. Fourteen competitor sites were scraped with the same extractor (homepage plus up to six key pages each), then reviewed by hand from desktop and mobile screenshots. Per-site teardowns are in [`competitors/`](competitors/).

What the data covers: layout and section order, copy, headings, CTAs, forms (field by field), trust signals, SEO tags, structured data, sitemaps, tracking pixels, chat and ATS vendors, page weight, load speed (LCP, CLS) and mobile issues.
What it does not cover: traffic, rankings or backlinks. Those need Ahrefs, Semrush or Similarweb.

## Scores (1–5 per category, 35 max)

| Site | Design | Copy | Driver funnel | Carrier funnel | SEO | Trust | Mobile & speed | Total |
|---|---|---|---|---|---|---|---|---|
| United Services | 5 | 4 | 5 | 4 | 4 | 2 | 4 | **28** |
| Road Warrior Staffing | 4 | 3 | 4 | 3 | 4 | 4 | 3 | **25** |
| TransForce | 4 | 3 | 3 | 4 | 3 | 4 | 3 | **24** |
| Centerline Drivers | 3 | 3 | 4 | 3 | 4 | 4 | 3 | **24** |
| DriverSource | 3 | 3 | 3 | 3 | 3 | 3 | 3 | **21** |
| CPC Logistics | 3 | 3 | 2 | 3 | 3 | 3 | 3 | **20** |
| Premium Transport Staffing | 3 | 2 | 2 | 3 | 4 | 3 | 3 | **20** |
| Platinum Drivers | 2 | 2 | 4 | 3 | 4 | 2 | 3 | **20** |
| ProDrivers | 2 | 3 | 3 | 2 | 2 | 3 | 4 | **19** |
| HolyRecruit | 2 | 3 | 1 | 4 | 3 | 3 | 2 | **18** |
| Trillium Staffing | 2 | 2 | 3 | 3 | 1 | 4 | 3 | **18** |
| CDL Recruitments | 2 | 3 | 3 | 3 | 2 | 2 | 2 | **17** |
| Suncoast Drivers | 4 | 3 | 1 | 3 | 2 | 1 | 3 | **17** |
| Extra Companies | 3 | 3 | 1 | 3 | 1 | 1 | 3 | **15** |

Nobody scores a 5 on trust, and no site is strong in every category: each is good at one or two things.

## What the market does (patterns)

1. **Two front doors.** Every site splits drivers and carriers in the header or hero ("Find a job / Hire drivers"). This is table stakes.
2. **Scale-and-safety proof.** Hero stats are about the company's size and history (drivers dispatched daily, decades in business, DOT audits), not about what drivers get.
3. **Apply off-site.** Most send drivers to an ATS (Tenstreet, IntelliApp, Indeed Apply) or a long form. Only United Services has a short on-site application.
4. **SEO by volume.** Big players rank through hundreds of job pages (Centerline ~1,089, ProDrivers ~370, CPC ~250), city or state pages (TransForce 75, Road Warrior ~62 templated city posts) and blogs.
5. **Local W-2 staffing.** Almost all sell temp, temp-to-hire and direct-hire for local and regional hourly work.

## Where they fall short (our openings)

1. **Our niche is empty.** Nobody explains SAP return-to-duty to drivers. Nobody explains lease purchase honestly. Almost nobody serves OTR pay-per-mile drivers (Trillium explicitly refuses them).
2. **Pay is hidden.** Pay is buried in job titles or missing. Only Road Warrior shows pay on every card.
3. **Little credible proof.** Few testimonials, almost no review ratings, unverifiable stats, and two sites with stat counters stuck at "0".
4. **Weak SEO basics.** Slogan or missing H1s, missing meta descriptions, no or broken structured data (TransForce has none), JobPosting without salary.
5. **Poor mobile and accessibility.** 1.8–19 MB home pages, 40–100% of images without alt text, small tap targets, layout shift above 0.1, and most sites have no call to action in the first phone screen.
6. **Leftover template text.** Two sites show placeholder or AI-prompt text in their live copy.

## Best ideas worth beating

- United Services: chip "matcher" that counts matching jobs; 3-step no-résumé application.
- HolyRecruit: carrier turnover-cost calculator.
- Centerline: sticky mobile "Jobs / Request Drivers" buttons, job alerts, emergency line for carriers.
- Road Warrior: real job board with pay on every card, 4.9★ Google badge, state and city pages.
- PT Staff: separate phone lines for carriers and drivers; strong schema.
- Trillium: "posted N days ago" freshness labels.

## What Mile Wise now does better

| Area | Market | Mile Wise |
|---|---|---|
| SAP drivers | No explainer anywhere | `/sap-drivers`: return-to-duty steps, how we help, SAP-friendly jobs, FAQ with FAQPage schema |
| Lease purchase | No honest content | `/lease-purchase`: CPM vs lease comparison table, "get it in writing" checklist, red flags, LTP jobs, FAQ |
| Pay transparency | Hidden or in titles | Pay range, unit, weekly estimate, home time, equipment and experience on every card |
| Driver application | Off-site ATS or long forms | 60-second, 2-step on-site form with SAP status and CPM/LTP preference |
| Job freshness | Rare | "Posted N days ago" on every card |
| Job alerts | Only Centerline | Text or email alerts with TCPA consent, admin list and CSV export |
| Location SEO | Templated city posts | `/cdl-jobs/<state>` pages only for states with real jobs (others are noindex), plus a state index |
| Carrier lead magnet | Only HolyRecruit | Empty-seat cost calculator using the carrier's own numbers (no invented industry stats) |
| Carrier form | Generic contact forms | Service needed, fleet size, hiring area, drivers needed |
| Carrier phone line | Only PT Staff | Separate carrier line on For Companies |
| Mobile | No CTA in first screen on most sites | Pinned Apply / Hire drivers / Call bar on every page |
| Structured data | Missing or broken | EmploymentAgency, FAQPage, JobPosting (with salary where Google supports the unit), BlogPosting, BreadcrumbList |
| Headline SEO | Slogan H1s | Home H1 now carries "CDL-A truck driver recruiting" |
| Social sharing | Missing og:image on most | Branded 1200×630 share image |
| Speed | 1.8–19 MB home pages | ~140 KB home page, LCP under 0.5 s locally |

## Next steps that need you

1. **Real proof.** Real driver and carrier testimonials (video preferred), real placement numbers, and your Google Business Profile. The review badge appears automatically once `GOOGLE_RATING` and `GOOGLE_REVIEW_COUNT` are set in `.env`.
2. **Real jobs.** Pages, state pages and alerts get stronger with every real job added in the admin panel. Aim for several per target state.
3. **Weekly blog.** Bottom-of-funnel topics competitors ignore: SAP-friendly carriers, lease-purchase red flags, real CPM take-home math, home-time comparisons.
4. **Rank tracking.** Connect Google Search Console after launch; consider Ahrefs or Semrush to compare traffic against these competitors.
