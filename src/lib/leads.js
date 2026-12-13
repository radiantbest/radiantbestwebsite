// Stores form submissions in Supabase through its REST API (no SDK needed for an insert).
// Inquiry form -> public.inquiries, Free Discovery Session form -> public.discovery_requests.
import { SUPABASE } from '../config.js';

export const supabaseReady = () => Boolean(SUPABASE.url.trim() && SUPABASE.anonKey.trim());

const clip = (v, n) => (v ? String(v).trim().slice(0, n) : null);

/** Map the form payload (see InquiryForm.vue) to the table's columns. */
function row(kind, d, flagged) {
  const r = {
    reference: d.reference,
    name: clip(d.name, 120),
    email: clip(d.email, 254),
    mobile: clip(d.mobile, 30),
    company: clip(d.company, 160),
    designation: clip(d.designation, 120),
    service_of_interest: d.service_of_interest === 'Not sure yet' ? null : clip(d.service_of_interest, 120),
    preferred_contact: d.preferred_contact === 'Email' ? 'Email' : 'Mobile',
    message: clip(d.message, 5000),
    form_source: clip(d.source, 200),
    lead_source: clip(d.lead_source, 120),
    campaign: clip(d.campaign, 200),
    keyword: clip(d.keyword, 200),
    ad_content: clip(d.ad_content, 200),
    gclid: clip(d.gclid, 200),
    landing_page: clip(d.landing_page, 300),
    referrer: clip(d.referrer, 300),
    first_source: clip(d.first_source, 120),
    first_visit: d.first_visit || null,
    days_to_convert: d.days_to_convert ? Math.min(Number(d.days_to_convert), 3650) : null,
    submitted_on_page: clip(d.submitted_on_page, 300),
    device: ['Mobile', 'Tablet', 'Desktop'].includes(d.device) ? d.device : null,
    flagged_spam: !!flagged,
  };
  if (kind === 'discovery') r.session_mode = d.session_mode || null;
  return r;
}

export async function saveLeadToSupabase(kind, data, flagged) {
  const table = kind === 'discovery' ? 'discovery_requests' : 'inquiries';
  const key = SUPABASE.anonKey.trim();
  const headers = { 'Content-Type': 'application/json', apikey: key, Prefer: 'return=minimal' };
  // Legacy anon keys are JWTs and also go in Authorization; new publishable keys must not.
  if (key.startsWith('eyJ')) headers.Authorization = `Bearer ${key}`;
  const res = await fetch(`${SUPABASE.url.trim().replace(/\/$/, '')}/rest/v1/${table}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(row(kind, data, flagged)),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    // P0001 is the database's rate limit (3 submissions per email per hour).
    throw new Error(err.code === 'P0001' ? err.message : `database error ${res.status}`);
  }
}
