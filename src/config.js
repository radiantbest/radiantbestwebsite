// ---------------------------------------------------------------------------
// Site-wide settings. Edit these values; everything else reads from here.
// ---------------------------------------------------------------------------

export const SITE = {
  name: 'Radiant Best',
  tagline: 'Leadership Coaching for High Potentials, Leaders & Entrepreneurs',
  // The live domain (canonical URLs, sitemap, robots.txt, social cards and the radiantbest.com -> www redirect).
  url: 'https://www.radiantbest.com',
  // Google Search Console: only needed if you verify with the "HTML tag" method. Paste just the
  // content value, e.g. 'AbC123...'. (Verifying the whole domain by DNS in Hostinger needs nothing here.)
  googleSiteVerification: '',
  city: 'Mumbai',
  country: 'India',
  phoneDisplay: '+91 99690 44441',
  phoneE164: '+919969044441',
  whatsapp: '919969044441',
  email: 'the.radiantbest@gmail.com',
  leadCoach: 'Rohini Basangar',
};

// Social profile links. Leave a value empty ('') until the real profile exists: empty ones are hidden
// everywhere (footer, Socials page, structured data). Placeholder links that go to a network's home
// page look unfinished to visitors and to Google's AdSense reviewers.
export const SOCIAL = {
  whatsapp: `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello Radiant Best, I would like to know more about your coaching programmes.')}`,
  instagram: 'https://www.instagram.com/coaching.radiantbest/',
  linkedin: 'https://www.linkedin.com/in/rohini-basangar/',
  youtube: '',   // e.g. 'https://www.youtube.com/@your-channel'
  email: `mailto:${SITE.email}`,
};
// Display handles for the Socials page (only shown when the matching link above is set).
export const SOCIAL_HANDLES = { instagram: '@coaching.radiantbest', linkedin: 'Rohini Basangar', youtube: 'Radiant Best' };

// Form delivery via Web3Forms (free, no server needed).
// 1. Create a free access key at https://web3forms.com using the.radiantbest@gmail.com
// 2. Paste it below. Until then, submitting opens the visitor's email app with the details pre-filled.
export const FORMS = {
  web3formsKey: '', // e.g. 'a1b2c3d4-....'
  endpoint: 'https://api.web3forms.com/submit',
};

// Supabase: every form submission is stored here (tables: inquiries, discovery_requests).
// Use the project URL and the PUBLIC key only (Project Settings > API: the "publishable" key, or the
// legacy "anon" key). Never put the secret / service_role key here. The public key can only add new
// leads; it cannot read or change them (see supabase/migrations).
// Web3Forms (above) can stay on as well, so you also get an email for every lead.
export const SUPABASE = {
  url: 'https://dzabavzrevlmfvsnnajx.supabase.co', // project "Radiant Best", Mumbai (ap-south-1)
  anonKey: 'sb_publishable_ml8Q3fxY1Rkpg8aChUwe3A_JdVabQH_', // public "publishable" key
};

// Google AdSense: the only place to set it up.
// 1. When you apply, paste your publisher id below (ca-pub-XXXXXXXXXXXXXXXX). The build then adds the
//    AdSense verification meta tag and script to every page, and writes /ads.txt for you.
// 2. Once approved, create ad units in AdSense and paste their slot ids. Ad slots stay hidden while empty.
export const ADSENSE = {
  client: '',
  slots: { inArticle: '', blogList: '' },
};

// Google Ads and Google Analytics: conversion tracking for paid campaigns.
// Nothing loads until an id is filled in, so the site stays tag-free until you are ready.
// 1. Google Ads > Goals > Conversions > New conversion action > Website > "Use Google tag".
//    Create one action per entry in `labels` (Category: "Submit lead form" for the two forms,
//    "Phone call lead" for phone, "Contact" for WhatsApp). Each action shows a send_to value
//    like 'AW-123456789/AbC-D_efGhIjK': the part before the slash is `googleAdsId`, the part after
//    it is that action's label.
// 2. Mark only the two form actions as "Primary" (what Smart Bidding optimises for). Keep the phone
//    and WhatsApp click actions "Secondary": a click on a number is not yet a lead.
// Conversions fire on the thank-you pages, once per real submission (never on a reload, a direct
// visit or a submission flagged as likely spam). Each lead's reference number is sent as the
// transaction id, so Google never counts one lead twice.
export const ADS = {
  googleAdsId: '', // e.g. 'AW-123456789'
  labels: {
    discovery: '',     // Free Discovery Session form submitted (Primary)
    inquiry: '',       // Inquiry form submitted (Primary)
    phoneClick: '',    // tap on a phone number (Secondary)
    whatsappClick: '', // tap on a WhatsApp link (Secondary)
  },
  // Optional values in INR, used by value-based bidding. A discovery request is usually worth more
  // than a general inquiry. Leave at 0 to report conversions without a value.
  values: { discovery: 0, inquiry: 0 },
  currency: 'INR',
  // Enhanced conversions: sends the lead's email and phone, hashed by the Google tag, to improve
  // conversion matching. Turn on only after enabling it in Google Ads and agreeing to its terms
  // (the privacy policy already covers Google advertising cookies).
  // If you switch this on, Google receives a hashed copy of the lead's email and phone: update the
  // "Google Ads" bullet in the privacy policy (src/pages/Legal.jsx), which says we never send them.
  enhancedConversions: false,
  // Google Analytics 4 (property "radiantbest.com", account "Radiant Best"). Page views are sent by
  // the site itself on every route change (src/lib/tracking.js), so in the GA web stream's Enhanced
  // measurement settings "Page changes based on browser history events" stays OFF to avoid doubles.
  ga4Id: 'G-PFNFTY45CY',
};

// Pop-up behaviour for the inquiry form.
// - On entry: once per visit (browser session), after a short delay.
// - At the bottom of a page: once per page per visit.
// - After a visitor submits a form, pop-ups stay off for `afterSubmitDays`.
export const POPUP = {
  entryDelayMs: 8000, // give visitors time to take in the page first
  bottomDelayMs: 700, // brief pause after reaching the footer
  entryOnPhones: false, // timed entry pop-up on phones counts as an intrusive interstitial for Google
  afterSubmitDays: 30,
};
