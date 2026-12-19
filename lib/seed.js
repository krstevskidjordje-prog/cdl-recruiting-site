// Sample content so every page has something to show on first run.
// All of it is placeholder data. Edit or delete it from the admin panel.

const jobs = [
  {
    slug: 'regional-dry-van-company-driver-tx-ok-ar',
    title: 'Regional Dry Van Company Driver',
    job_type: 'cpm', route_type: 'Regional', equipment: 'Dry Van',
    home_time: 'Home weekly', hiring_area: 'Texas, Oklahoma & Arkansas', hiring_states: 'TX,OK,AR,LA',
    pay_min: 0.68, pay_max: 0.74, pay_unit: 'mile', pay_note: 'Avg. $1,650–$1,900/week',
    experience_min: '6+ months CDL-A', sap_friendly: 0, featured: 1,
    highlights: 'Home every weekend\n2,400–2,800 miles/week\n2023 or newer automatic trucks\nMedical, dental & vision day 1\nWeekly direct deposit',
    requirements: 'Valid Class A CDL\n6+ months verifiable tractor-trailer experience\nNo more than 2 moving violations in 3 years\nPass DOT physical and drug screen',
    description: 'A steady regional lane with predictable home time. Mostly no-touch freight running drop-and-hook between distribution centers across the South Central region.\n\n**This is a sample listing.** Replace it with a real job from the admin panel.',
  },
  {
    slug: 'otr-reefer-company-driver-sap-friendly',
    title: 'OTR Reefer Company Driver',
    job_type: 'cpm', route_type: 'OTR', equipment: 'Reefer',
    home_time: 'Home every 2–3 weeks', hiring_area: 'Nationwide', hiring_states: 'ALL',
    pay_min: 0.70, pay_max: 0.80, pay_unit: 'mile', pay_note: 'Avg. $1,800–$2,200/week',
    experience_min: '1+ year CDL-A', sap_friendly: 1, featured: 1,
    highlights: 'SAP-completed drivers considered\n3,000+ miles/week\nPet & rider policy\n$1,500 sign-on bonus\nPaid orientation',
    requirements: 'Valid Class A CDL\n1+ year verifiable OTR experience\nSAP drivers: return-to-duty completed\nPass DOT physical and drug screen',
    description: 'High-mile OTR reefer with consistent freight year-round. Carrier works with drivers who have completed the SAP return-to-duty process.\n\n**This is a sample listing.** Replace it with a real job from the admin panel.',
  },
  {
    slug: 'lease-purchase-dry-van-no-money-down',
    title: 'Lease Purchase · Dry Van, No Money Down',
    job_type: 'ltp', route_type: 'OTR', equipment: 'Dry Van',
    home_time: 'You choose your home time', hiring_area: 'Nationwide', hiring_states: 'ALL',
    pay_min: 68, pay_max: 72, pay_unit: 'percent', pay_note: 'Fuel surcharge passed through 100%',
    experience_min: '1+ year CDL-A', sap_friendly: 1, featured: 1,
    highlights: '$0 down, no credit check\nWalk-away lease, no balloon payment\nFuel card discounts\nDedicated fleet manager\nSAP-completed drivers considered',
    requirements: 'Valid Class A CDL\n1+ year verifiable experience\nClean drug history or completed SAP\nPass DOT physical and drug screen',
    description: 'Run your own business with the backing of an established carrier. Late-model trucks, transparent settlements, and freight that keeps your wheels turning.\n\n**This is a sample listing.** Replace it with a real job from the admin panel.',
  },
  {
    slug: 'local-flatbed-driver-home-daily-southeast',
    title: 'Local Flatbed Driver, Home Daily',
    job_type: 'cpm', route_type: 'Local', equipment: 'Flatbed',
    home_time: 'Home daily', hiring_area: 'Georgia, Florida & Alabama', hiring_states: 'GA,FL,AL',
    pay_min: 1500, pay_max: 1750, pay_unit: 'week', pay_note: 'Plus tarp pay',
    experience_min: '2+ years CDL-A', sap_friendly: 0, featured: 0,
    highlights: 'Home every night\nMonday–Friday schedule\nTarp pay on every load\n401(k) with match',
    requirements: 'Valid Class A CDL\n2+ years experience, 6 months flatbed\nComfortable securing and tarping loads',
    description: 'Building-materials delivery with a regional supplier. Early starts, home for dinner.\n\n**This is a sample listing.** Replace it with a real job from the admin panel.',
  },
  {
    slug: 'dedicated-tanker-driver-midwest',
    title: 'Dedicated Tanker Driver',
    job_type: 'cpm', route_type: 'Dedicated', equipment: 'Tanker',
    home_time: 'Home weekends', hiring_area: 'Ohio, Indiana, Michigan & Pennsylvania', hiring_states: 'OH,IN,MI,PA',
    pay_min: 0.74, pay_max: 0.84, pay_unit: 'mile', pay_note: 'Avg. $1,900–$2,300/week',
    experience_min: '2+ years CDL-A', sap_friendly: 0, featured: 0,
    highlights: 'Dedicated customer, same lanes\nTanker & Hazmat premium pay\nHome every weekend\nSafety bonus quarterly',
    requirements: 'Valid Class A CDL with N and H endorsements (or X)\n2+ years verifiable experience\nTWIC card a plus',
    description: 'Dedicated food-grade and chemical tanker work with a long-standing customer.\n\n**This is a sample listing.** Replace it with a real job from the admin panel.',
  },
  {
    slug: 'lease-purchase-flatbed-regional',
    title: 'Lease Purchase · Regional Flatbed',
    job_type: 'ltp', route_type: 'Regional', equipment: 'Flatbed',
    home_time: 'Home weekly', hiring_area: 'Southeast', hiring_states: 'GA,FL,AL,SC,NC,TN,MS',
    pay_min: 75, pay_max: 75, pay_unit: 'percent', pay_note: 'Plus 100% of tarp & accessorial pay',
    experience_min: '1+ year CDL-A', sap_friendly: 0, featured: 0,
    highlights: 'Low weekly truck payment\nNo forced dispatch\nHome weekly\nEquipment & tarps provided',
    requirements: 'Valid Class A CDL\n1+ year experience, flatbed preferred',
    description: 'Regional flatbed lease program with steady Southeast freight.\n\n**This is a sample listing.** Replace it with a real job from the admin panel.',
  },
];

const testimonials = [
  { name: 'Driver Name', role: 'Company driver · Regional Dry Van', audience: 'driver', media_type: 'video', featured: 1, sort_order: 1,
    quote: 'I told them I needed to be home on weekends and they actually listened. Two calls, one offer, and I started the next Monday.' },
  { name: 'Driver Name', role: 'Lease purchase · OTR', audience: 'driver', media_type: 'image', featured: 1, sort_order: 2,
    quote: 'They walked me through the lease numbers line by line before I signed anything. No surprises on my first settlement.' },
  { name: 'Driver Name', role: 'Company driver · OTR Reefer', audience: 'driver', media_type: 'none', featured: 1, sort_order: 3,
    quote: 'After SAP, most recruiters stopped calling back. This team found me a carrier that gave me a fair shot.' },
  { name: 'Driver Name', role: 'Company driver · Local Flatbed', audience: 'driver', media_type: 'video', featured: 0, sort_order: 4,
    quote: 'Home every night now. My kids noticed before I did.' },
  { name: 'Fleet Manager, Carrier Name', role: 'Regional carrier · 120 trucks', audience: 'company', media_type: 'video', featured: 0, sort_order: 5,
    quote: 'The drivers show up pre-screened and ready to go. Our seat-fill time dropped noticeably in the first quarter.' },
  { name: 'Recruiting Director, Carrier Name', role: 'OTR carrier · 300 trucks', audience: 'company', media_type: 'none', featured: 0, sort_order: 6,
    quote: 'Straight communication, realistic expectations, and drivers who actually match what we asked for.' },
];

const posts = [
  {
    slug: 'company-driver-vs-lease-purchase',
    title: 'Company Driver (CPM) vs. Lease Purchase: How to Choose in 2026',
    category: 'Career Paths',
    excerpt: 'Cents per mile or running your own truck? A plain-English breakdown of pay, risk and lifestyle so you can pick the path that fits.',
    meta_description: 'Company driver vs. lease purchase trucking: compare CPM pay, lease costs, risk and home time to decide which CDL-A path is right for you.',
    published_at: '2026-11-24',
    body: `Choosing between a **company driver** job and a **lease-purchase** program is one of the biggest decisions a CDL-A driver makes. Both can pay well. They just carry different kinds of risk.

## How company drivers get paid

Most company drivers are paid **cents per mile (CPM)**. Multiply your rate by the miles you run each week and you have your gross. The carrier owns the truck, pays for fuel, insurance and maintenance, and usually offers benefits.

- Predictable weekly pay
- No truck payment or repair bills
- Benefits, paid time off and retirement plans are common

## How lease purchase works

In a lease-purchase program you lease a truck from (or through) the carrier and are paid a **percentage of the linehaul** on each load. Out of that you cover the truck payment, fuel, maintenance and other costs.

- Higher gross revenue per load
- You control more of your schedule
- Your net depends on how well you manage costs

## Questions to ask before you sign

1. What is the weekly truck payment, and is there a balloon payment at the end?
2. Can I walk away from the lease, and what happens if I do?
3. Is fuel surcharge passed through 100%?
4. Can I see real settlement statements from current drivers?

## Which is right for you?

If you want steady pay with less risk, start with a company position. If you have a year or more of experience, good financial habits and want to build a business, a fair lease program can be worth it.

Not sure yet? Tell us what you want and we will show you both options side by side.`,
  },
  {
    slug: 'driving-again-after-sap',
    title: 'Driving Again After SAP: Your Return-to-Duty Roadmap',
    category: 'SAP & Compliance',
    excerpt: 'A failed or refused test is not the end of your career. Here is what the return-to-duty process looks like and how to find carriers who will hire you.',
    meta_description: 'Step-by-step guide to the DOT SAP return-to-duty process for CDL-A drivers, plus how to find SAP-friendly trucking jobs.',
    published_at: '2026-11-17',
    body: `If you have a violation in the FMCSA Drug & Alcohol Clearinghouse, you can't drive commercially until you complete the **return-to-duty (RTD) process**. The good news: thousands of drivers finish it every year and get back on the road.

## The return-to-duty steps

1. **Meet with a Substance Abuse Professional (SAP).** They evaluate you and recommend education or treatment.
2. **Complete the SAP's recommendations.** This can be a class, counseling, or a treatment program.
3. **Follow-up evaluation.** The SAP confirms you've complied and reports it to the Clearinghouse.
4. **Pass a return-to-duty test.** This is directly observed and must come back negative.
5. **Follow-up testing.** Expect at least six unannounced tests in your first 12 months back.

## Finding an SAP-friendly carrier

Many carriers screen out anyone with a Clearinghouse record, but not all of them. Look for listings marked **SAP-friendly** on our job board, and be upfront about where you are in the process. That honesty saves everyone time.

## Tips that help

- Keep copies of every document from your SAP
- Ask about follow-up testing costs during the interview
- Focus on carriers with steady freight so you can rebuild a clean record

You still have options. Apply once and tell us your SAP status, and we will only send you jobs that fit.`,
  },
  {
    slug: 'what-a-good-cdl-a-job-offer-looks-like',
    title: 'What a Good CDL-A Job Offer Looks Like (and Red Flags to Avoid)',
    category: 'Driver Tips',
    excerpt: 'Pay is only part of the offer. Use this checklist to compare miles, home time, equipment and benefits before you accept.',
    meta_description: 'Compare CDL-A truck driving job offers with this checklist covering CPM pay, weekly miles, home time, equipment, benefits and recruiter red flags.',
    published_at: '2026-11-10',
    body: `A high CPM number looks great on a billboard. But a good offer is about **what you actually take home** and how you live while you earn it.

## Check the math, not just the rate

A $0.75 CPM job running 2,000 miles a week pays less than a $0.68 job running 2,800. Always ask for **average weekly miles** for drivers in your lane, not the best week someone ever had.

## The offer checklist

- **Pay:** CPM or percentage, plus detention, layover and stop pay
- **Miles:** average weekly miles in writing
- **Home time:** how often, how long, and how reliable
- **Equipment:** truck age, automatic or manual, APU or inverter
- **Benefits:** when they start and what they cost
- **Freight:** touch or no-touch, drop-and-hook percentage

## Red flags

1. Pay ranges that change between the call and the paperwork
2. No straight answer on weekly miles
3. Pressure to sign the same day
4. Lease programs that won't show you the contract upfront

## Get offers that fit

We ask what matters to you before we ever send a job. Fill out one short application and we'll match you with carriers that meet your must-haves.`,
  },
];

// Example "who earns the top of the range" notes for the sample jobs (edit per job in the admin).
const TOP_PAY = {
  'regional-dry-van-company-driver-tx-ok-ar': 'Top of range: 2+ years and a clean record. Newer drivers start near the low end.',
  'otr-reefer-company-driver-sap-friendly': 'Top of range: 3+ years OTR and a clean record. Drivers fresh off SAP usually start near the low end.',
  'lease-purchase-dry-van-no-money-down': 'Top percentage: 2+ years and a clean safety record. Under 2 years starts at the low end.',
  'local-flatbed-driver-home-daily-southeast': 'Top of range: 3+ years flatbed. Drivers with 2 years start near the low end.',
  'dedicated-tanker-driver-midwest': 'Top of range: 4+ years with tanker and hazmat endorsements. 2-year drivers start near the low end.',
  'lease-purchase-flatbed-regional': 'Same 75% for every approved driver. Flatbed experience gets approved fastest.',
};

function seed(db) {
  const insJob = db.prepare(`INSERT INTO jobs (slug,title,job_type,route_type,equipment,home_time,hiring_area,hiring_states,pay_min,pay_max,pay_unit,pay_note,experience_min,sap_friendly,highlights,requirements,description,featured)
    VALUES (:slug,:title,:job_type,:route_type,:equipment,:home_time,:hiring_area,:hiring_states,:pay_min,:pay_max,:pay_unit,:pay_note,:experience_min,:sap_friendly,:highlights,:requirements,:description,:featured)`);
  jobs.forEach((j) => insJob.run(j));

  const insT = db.prepare(`INSERT INTO testimonials (name,role,audience,quote,media_type,featured,sort_order)
    VALUES (:name,:role,:audience,:quote,:media_type,:featured,:sort_order)`);
  testimonials.forEach((t) => insT.run(t));

  const insP = db.prepare(`INSERT INTO posts (slug,title,excerpt,body,category,author,meta_description,published,published_at)
    VALUES (:slug,:title,:excerpt,:body,:category,'Recruiting Team',:meta_description,1,:published_at)`);
  posts.forEach((p) => insP.run(p));
  fillTopPay(db);
}

function fillTopPay(db) {
  const up = db.prepare("UPDATE jobs SET top_pay_note = ? WHERE slug = ? AND COALESCE(top_pay_note, '') = ''");
  Object.entries(TOP_PAY).forEach(([slug, note]) => up.run(note, slug));
}

module.exports = seed;
module.exports.fillTopPay = fillTopPay;
