// Everything about the business that appears on more than one page, in one place.
export const SITE = {
  url: 'https://www.digitalpr.com.au',
  phone: '(02) 8089 1711',
  phoneHref: 'tel:+61280891711',
  street: 'Level 9, 15 Blue St',
  postcode: '2060',
  linkedin: 'https://www.linkedin.com/company/digitalpr-com-au',
  x: 'https://x.com/DigitalPRau',
  primara: 'https://www.primara.com.au',
  privacyEmail: 'privacy@digitalpr.com.au',
};

// DigitalPR keeps its own GTM container (the one the Webflow site used), so its history
// and conversions stay in one place. GA4 (G-HGW596BB0T) must fire from inside GTM; on
// Webflow it may have come from Webflow's own integration. See README, Analytics.
export const ANALYTICS = { gtm: 'GTM-MBL77PC6' };

// Leads go straight into Clip's CRM through its existing public lead endpoint, the same one
// clip.primara.com.au/lead/digitalpr uses: form_type 'digitalpr' gives the DigitalPR welcome
// email and SMS and the DigitalPR nurture sequence. CORS on that endpoint is open.
export const CLIP_LEAD_API = (import.meta.env.PUBLIC_CLIP_ORIGIN || 'https://clip.primara.com.au').replace(/\/+$/, '') + '/.netlify/functions/submit-lead';

// The 30 minute call: Primara's Google appointment schedule (same as primara.com.au).
export const BOOKING_URL = 'https://calendar.app.google/mf39BLaVhvU8M9YQ6';

// Where an enquiry goes when Clip cannot be reached, so the form is never a dead end.
export const FALLBACK_EMAIL = 'robert@primara.com.au';
