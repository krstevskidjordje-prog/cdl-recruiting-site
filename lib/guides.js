// Content for the driver guide pages (/sap-drivers and /lease-purchase).
// Plain data so it can be edited without touching the page layout.
// This is general information, not legal or financial advice; have it reviewed before launch.

const sapSteps = [
  { title: 'Meet with a DOT-qualified SAP', text: 'A Substance Abuse Professional evaluates you and recommends education or treatment. You choose the SAP; the FMCSA Clearinghouse can help you find one.' },
  { title: 'Complete the recommendations', text: 'Finish the education or treatment program your SAP prescribed. Keep copies of everything.' },
  { title: 'Follow-up evaluation', text: 'Your SAP confirms you completed the plan and reports it to the Clearinghouse.' },
  { title: 'Return-to-duty test', text: 'A directly observed drug and/or alcohol test that must come back negative before you can drive again.' },
  { title: 'Follow-up testing', text: 'At least 6 unannounced tests in your first 12 months back. Your SAP can require more, for up to 5 years.' },
];

const sapHelp = [
  { title: 'Only carriers that hire SAP drivers', text: 'We match you with carriers that consider drivers who completed, or are finishing, return-to-duty. No wasted applications.' },
  { title: 'Your status stays private', text: 'We share your SAP status only with carriers that accept it, and only once you say go.' },
  { title: 'Straight answers on follow-up testing', text: 'Who pays, how scheduling works and what to ask in the interview, before you sign anything.' },
];

const sapFaq = [
  { q: 'Can I get a CDL-A job after a failed or refused drug test?', a: 'Yes, once you finish the DOT return-to-duty process. Many carriers screen out anyone with a Clearinghouse record, but some do hire SAP drivers. We only send you to those.' },
  { q: 'Do I have to finish the SAP program before applying?', a: 'You cannot drive a commercial vehicle until the return-to-duty test is negative. You can apply while you are finishing the program so a recruiter can line up carriers for when you are cleared.' },
  { q: 'How long does a violation stay in the Clearinghouse?', a: 'Five years from the violation date, or until you complete return-to-duty and all follow-up testing, whichever is later.' },
  { q: 'Will every carrier see my SAP history?', a: 'Carriers must query the Clearinghouse before hiring you, so a hiring carrier will see it. That is why we only match you with carriers that accept SAP drivers.' },
  { q: 'Does it cost anything to work with Mile Wise?', a: 'No. Carriers pay us. Drivers never pay a placement fee.' },
];

const ltpCompare = [
  ['How you are paid', 'Cents per mile (CPM), weekly paycheck', 'A percentage of each load, paid in weekly settlements'],
  ['Who owns the costs', 'The carrier pays truck, fuel, insurance and repairs', 'You pay the truck lease, fuel, maintenance and some insurance'],
  ['Take-home', 'Predictable', 'Higher ceiling, but varies week to week'],
  ['Schedule', 'Dispatch plans your loads', 'More say over loads and home time'],
  ['Benefits', 'Usually medical, PTO and 401(k)', 'Usually you arrange your own'],
  ['Best for', 'Newer drivers and steady income', 'Experienced drivers ready to run a business'],
];

const ltpChecklist = [
  'The weekly truck payment, and whether it is fixed or changes',
  'Whether there is a balloon payment at the end, and how much',
  'What happens if you walk away early: fees, deposit, equity',
  'How fuel surcharge is paid: 100% pass-through or a share',
  'Who pays for major repairs and tires, and whether there is a maintenance escrow',
  'Average weekly gross and net from current drivers, ideally real settlement statements',
  'Forced dispatch: can you turn down a load without penalty?',
];

const ltpRedFlags = [
  'They will not show you the lease contract before orientation',
  'No straight answer on average weekly miles or revenue',
  'A large balloon payment buried in the fine print',
  'Pressure to sign the same day',
  'Settlement deductions you cannot see itemized',
];

const ltpFaq = [
  { q: 'Is lease purchase a good idea?', a: 'It can be, for an experienced driver who wants to run a business and has looked at the real numbers. With a weak contract or not enough miles, it can cost you money. Compare the contract with a company job before deciding.' },
  { q: 'How much experience do I need for lease purchase?', a: 'Most programs want at least 1 year of verifiable CDL-A experience. Some take 6 months.' },
  { q: 'Can I do lease purchase after SAP?', a: 'Some carriers accept SAP-completed drivers into lease programs. Choose your SAP status on the application and we will only show you programs that consider it.' },
  { q: 'Do you help me read the lease?', a: 'Yes. A recruiter walks through the weekly payment, the end-of-lease terms and real settlement numbers with you before you commit. It is not legal advice, but you will know what questions to ask.' },
];

module.exports = { sapSteps, sapHelp, sapFaq, ltpCompare, ltpChecklist, ltpRedFlags, ltpFaq };
