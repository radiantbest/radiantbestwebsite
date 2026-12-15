// Lead tracking for Google Ads.
// - Remembers where a visitor came from (gclid / utm_* / referrer, first and latest visit) so every
//   lead email says which campaign and keyword produced it.
// - Loads the Google tag only when an id is set in ADS (src/config.js), with Consent Mode v2.
// - Fires conversions: form submissions on the thank-you pages, phone/WhatsApp taps anywhere.
// - Passes the submitted details to the thank-you page through sessionStorage (never the URL).
import { ADS } from '../config.js';

const FIRST = 'rb_attr_first';  // localStorage: first visit, kept for 90 days
const LAST = 'rb_attr_last';    // sessionStorage: this visit
const LEAD = 'rb_last_lead';    // sessionStorage: the submission the thank-you page shows
const PARAMS = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
const DAY = 864e5;

const read = (store, key) => { try { return JSON.parse(store.getItem(key) || 'null'); } catch { return null; } };
const write = (store, key, v) => { try { store.setItem(key, JSON.stringify(v)); } catch { /* private mode */ } };

function captureAttribution() {
  const q = new URLSearchParams(window.location.search);
  const hit = {};
  PARAMS.forEach((k) => { const v = q.get(k); if (v) hit[k] = v.slice(0, 200); });
  const ref = document.referrer && !document.referrer.startsWith(window.location.origin) ? document.referrer.slice(0, 200) : '';
  const visit = { ...hit, landing_page: window.location.pathname, referrer: ref, at: Date.now() };

  const first = read(localStorage, FIRST);
  if (!first || Date.now() - first.at > 90 * DAY) write(localStorage, FIRST, visit);
  // A new ad click inside the same visit replaces the visit's source; plain navigation does not.
  if (Object.keys(hit).length || !read(sessionStorage, LAST)) write(sessionStorage, LAST, visit);
}

const sourceOf = (v) => {
  if (!v) return '';
  if (v.gclid || v.gbraid || v.wbraid) return 'Google Ads';
  if (v.utm_source) return [v.utm_source, v.utm_medium].filter(Boolean).join(' / ');
  if (v.referrer) { try { return new URL(v.referrer).hostname.replace(/^www\./, ''); } catch { return 'referral'; } }
  return 'Direct';
};

/** Fields added to every lead email, so each lead can be traced to its campaign and keyword. */
export function attributionFields() {
  const v = read(sessionStorage, LAST) || {};
  const f = read(localStorage, FIRST) || {};
  const out = {
    lead_source: sourceOf(v),
    campaign: v.utm_campaign || '',
    keyword: v.utm_term || '',
    ad_content: v.utm_content || '',
    gclid: v.gclid || v.gbraid || v.wbraid || '',
    landing_page: v.landing_page || '',
    referrer: v.referrer || '',
    first_source: sourceOf(f),
    first_visit: f.at ? new Date(f.at).toISOString().slice(0, 10) : '',
    days_to_convert: f.at ? String(Math.floor((Date.now() - f.at) / DAY)) : '',
    submitted_on_page: window.location.pathname,
    device: window.matchMedia('(max-width: 767px)').matches ? 'Mobile' : window.matchMedia('(max-width: 1024px)').matches ? 'Tablet' : 'Desktop',
  };
  return Object.fromEntries(Object.entries(out).filter(([, val]) => val));
}

/* ---------------- Google tag ---------------- */
// Consent Mode v2: denied by default where the law requires opt-in consent (EEA, UK, Switzerland);
// AdSense's consent message, once switched on, updates it. Granted elsewhere, including India.
const CONSENT_REGIONS = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB', 'CH'];

const tagOn = () => typeof window !== 'undefined' && typeof window.gtag === 'function';

function loadGoogleTag() {
  const ids = [ADS.googleAdsId, ADS.ga4Id].map((s) => s.trim()).filter(Boolean);
  if (!ids.length) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); }; // eslint-disable-line prefer-rest-params
  const g = window.gtag;
  const all = (state) => ({ ad_storage: state, ad_user_data: state, ad_personalization: state, analytics_storage: state });
  g('consent', 'default', { ...all('denied'), region: CONSENT_REGIONS, wait_for_update: 500 });
  g('consent', 'default', all('granted'));
  g('js', new Date());
  if (ADS.googleAdsId) g('config', ADS.googleAdsId, { allow_enhanced_conversions: !!ADS.enhancedConversions });
  // Page views are sent by trackPageView() once each page has rendered its own title.
  if (ADS.ga4Id) g('config', ADS.ga4Id, { send_page_view: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ids[0])}`;
  document.head.appendChild(s);
}

function conversion(name, extra = {}) {
  const label = ADS.labels[name];
  if (!tagOn() || !ADS.googleAdsId || !label) return;
  window.gtag('event', 'conversion', { send_to: `${ADS.googleAdsId}/${label}`, ...extra });
}
function analytics(event, params = {}) {
  if (tagOn() && ADS.ga4Id) window.gtag('event', event, params);
}
/** A Google Analytics event from anywhere in the site, e.g. trackEvent('faq_open', { faq_question }). */
export const trackEvent = (event, params) => analytics(event, params);

// Phone and WhatsApp taps anywhere on the site (header, footer, contact cards, floating button).
function onClick(e) {
  const a = e.target.closest?.('a[href]');
  if (!a) return;
  const href = a.getAttribute('href') || '';
  if (href.startsWith('tel:')) { conversion('phoneClick'); analytics('click_to_call'); }
  else if (/(^|\/\/)(wa\.me|api\.whatsapp\.com)\//.test(href)) { conversion('whatsappClick'); analytics('click_whatsapp'); }
  else if (href.startsWith('mailto:')) analytics('click_email');
}

let started = false;
export function initTracking() {
  if (started || typeof window === 'undefined') return;
  started = true;
  try { captureAttribution(); } catch { /* storage blocked */ }
  loadGoogleTag();
  document.addEventListener('click', onClick, true);
}

/* ---------------- Page views (GA4) ---------------- */
// Called on every route change. Lazy pages set their <title> a moment after the URL changes, so
// this waits (up to 2 s) for the new title before reporting, and never reports a page twice
// in a row (hash jumps within a page are not new page views).
let lastPage = '';
let lastHref = '';
export function trackPageView() {
  if (!tagOn() || !ADS.ga4Id) return;
  const page = window.location.pathname + window.location.search;
  if (page === lastPage) return;
  const first = !lastPage;
  const referrer = first ? document.referrer : lastHref;
  const href = window.location.href.split('#')[0];
  const before = document.title;
  lastPage = page;
  lastHref = href;
  const send = () => window.gtag('event', 'page_view', { page_location: href, page_title: document.title, page_referrer: referrer });
  // On first load the prerendered <title> is swapped for React's own, so it can briefly be empty.
  const ready = () => document.title && (first || document.title !== before);
  let tries = 0;
  const wait = () => {
    if (lastPage !== page) return; // the visitor already moved on; that page reports itself
    if (ready() || tries++ >= 20) send();
    else setTimeout(wait, 100);
  };
  setTimeout(wait, 0);
}

/* ---------------- Leads ---------------- */
export function newLeadRef() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const tail = Math.random().toString(36).slice(2).padEnd(4, '0').slice(0, 4).toUpperCase();
  return `RB-${ymd}-${tail}`;
}
export const saveLead = (lead) => write(sessionStorage, LEAD, lead);
/** The latest submission of this kind from this visit (within 6 hours), or null. */
export function readLead(kind) {
  const lead = read(sessionStorage, LEAD);
  if (!lead || (kind && lead.kind !== kind) || Date.now() - lead.at > 6 * 36e5) return null;
  return lead;
}

const e164 = (mobile) => {
  const d = mobile.replace(/\D/g, '');
  if (mobile.trim().startsWith('+')) return `+${d}`;
  if (d.length === 10) return `+91${d}`;
  if (d.length === 11 && d.startsWith('0')) return `+91${d.slice(1)}`;
  return `+${d}`;
};

/** Report a lead to Google Ads/GA4 once. Skips leads that did not reach the inbox or look like spam. */
export function trackLead(lead) {
  if (!lead || lead.tracked || !lead.delivered || lead.flagged) return;
  if (ADS.enhancedConversions && tagOn()) {
    window.gtag('set', 'user_data', { email: lead.email, phone_number: e164(lead.mobile) });
  }
  const value = ADS.values[lead.kind] || 0;
  conversion(lead.kind, { transaction_id: lead.ref, ...(value ? { value, currency: ADS.currency } : {}) });
  analytics('generate_lead', { form_type: lead.kind, service: lead.service || 'Not sure yet', ...(value ? { value, currency: ADS.currency } : {}) });
  saveLead({ ...lead, tracked: true });
}
