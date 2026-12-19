// Site-wide settings. Everything here can be overridden with environment
// variables (see .env.example). Values marked PLACEHOLDER must be replaced
// before launch.

const env = process.env;

const phone = env.PHONE || '(555) 010-0199'; // PLACEHOLDER (555-01xx is a reserved fictional range)

module.exports = {
  siteName: env.SITE_NAME || 'Mile Wise Recruiting',
  tagline: 'Truck Driver Recruitment',
  logoName: 'MILE WISE', // wordmark shown in the logo

  // Color palette. 'milewise' = brand colors from the logo (#0B2D56 / #E67E22 / #F5E9D7),
  // 'navy-orange' = palette 1 (#17365D / #F28C28),
  // 'blue' = the first draft. Preview any palette with ?palette=NAME.
  palette: env.PALETTE || 'milewise',
  palettes: ['milewise', 'navy-orange', 'blue'],
  siteUrl: (env.SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  phone,
  phoneHref: 'tel:+1' + phone.replace(/\D/g, '').slice(-10),
  smsHref: 'sms:+1' + phone.replace(/\D/g, '').slice(-10),
  email: env.CONTACT_EMAIL || 'drivers@example.com', // PLACEHOLDER
  companyEmail: env.COMPANY_CONTACT_EMAIL || 'carriers@example.com', // PLACEHOLDER
  companyPhone: env.COMPANY_PHONE || '(555) 010-0188', // PLACEHOLDER: carrier line
  companyPhoneHref: 'tel:+1' + (env.COMPANY_PHONE || '(555) 010-0188').replace(/\D/g, '').slice(-10),

  // Google review badge. Stays hidden until you fill these in with your real numbers.
  reviews: {
    rating: env.GOOGLE_RATING || '',        // e.g. 4.9
    count: env.GOOGLE_REVIEW_COUNT || '',   // e.g. 127
    url: env.GOOGLE_REVIEWS_URL || '',
  },

  socials: {
    instagram: env.INSTAGRAM_URL || 'https://www.instagram.com/',
    facebook: env.FACEBOOK_URL || 'https://www.facebook.com/',
    tiktok: env.TIKTOK_URL || 'https://www.tiktok.com/',
  },

  // Ad / analytics tags. Leave blank to disable. Each fires a "Lead"
  // conversion on the thank-you page after a driver applies.
  tracking: {
    metaPixelId: env.META_PIXEL_ID || '',
    redditPixelId: env.REDDIT_PIXEL_ID || '',
    googleTagId: env.GOOGLE_TAG_ID || '', // G-XXXXXXX or AW-XXXXXXX
    googleAdsSendTo: env.GOOGLE_ADS_SEND_TO || '', // AW-XXXXXXX/abcDEF123
  },

  // PLACEHOLDER numbers shown on the home, about and landing pages.
  // Replace with real figures before launch.
  stats: [
    { value: '1,200+', label: 'Drivers placed' },
    { value: '85+', label: 'Carrier partners' },
    { value: '48 hrs', label: 'Avg. time to first offer' },
    { value: '$0', label: 'Cost to drivers, ever' },
  ],

  // Where applications are emailed (comma-separated list allowed).
  notifyEmail: env.NOTIFY_EMAIL || '',
};
