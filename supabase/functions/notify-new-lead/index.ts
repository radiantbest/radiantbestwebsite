// notify-new-lead: emails Radiant Best about every new website lead.
//
// Called by a database trigger (see supabase/migrations/*_lead_email_alerts.sql) with
// { table, id } after a row is inserted into public.inquiries or public.discovery_requests.
// The function trusts nothing in the request body except the row id: it re-reads the lead with the
// service key and "claims" it by setting notified_at, so each lead triggers at most one email and
// a stranger calling this URL can never send anything that isn't a real, brand-new lead.
//
// Secrets (Supabase dashboard > Edge Functions > Secrets):
//   RESEND_API_KEY   required, from resend.com (free plan is plenty)
//   LEAD_ALERT_TO    optional, who receives the alerts (default below)
//   LEAD_ALERT_FROM  optional, sender once you verify your own domain in Resend
import { createClient } from 'jsr:@supabase/supabase-js@2';

const ALERT_TO = Deno.env.get('LEAD_ALERT_TO') ?? 'the.radiantbest@gmail.com';
const ALERT_FROM = Deno.env.get('LEAD_ALERT_FROM') ?? 'Radiant Best Website <onboarding@resend.dev>';
const PROJECT_REF = 'dzabavzrevlmfvsnnajx';

const FORMS: Record<string, { label: string; tag: string; colour: string }> = {
  discovery_requests: { label: 'Free Discovery Session request', tag: 'Discovery', colour: '#c2407f' },
  inquiries: { label: 'New inquiry', tag: 'Inquiry', colour: '#2fa597' },
};
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function serviceKey(): string {
  const legacy = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (legacy) return legacy;
  try {
    const keys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}');
    return keys.default ?? Object.values(keys)[0] ?? '';
  } catch {
    return '';
  }
}

// deno-lint-ignore no-explicit-any
function buildEmail(table: string, lead: Record<string, any>) {
  const f = FORMS[table];
  const digits = String(lead.mobile ?? '').replace(/\D/g, '');
  const wa = digits.length === 10 ? `91${digits}` : digits.replace(/^0+/, '');
  const received = new Date(lead.created_at).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit',
  });
  const who = [lead.designation, lead.company].filter(Boolean).join(', ');

  const rows: [string, string][] = [
    ['Name', esc(lead.name) + (who ? ` <span style="color:#6b7280">(${esc(who)})</span>` : '')],
    ['Mobile', `<a href="tel:${esc(lead.mobile)}">${esc(lead.mobile)}</a> &nbsp;·&nbsp; <a href="https://wa.me/${esc(wa)}">WhatsApp</a>`],
    ['Email', `<a href="mailto:${esc(lead.email)}">${esc(lead.email)}</a>`],
    ['Wants to be contacted by', esc(lead.preferred_contact)],
    ['Service of interest', esc(lead.service_of_interest || 'Not sure yet')],
  ];
  if (table === 'discovery_requests') rows.push(['Session format', esc(lead.session_mode || 'Not stated')]);

  const source: [string, string][] = [
    ['Came from', esc(lead.lead_source || 'Unknown')],
    ['Campaign', esc(lead.campaign)],
    ['Keyword', esc(lead.keyword)],
    ['Google click ID', esc(lead.gclid)],
    ['Landing page', esc(lead.landing_page)],
    ['Form', esc(lead.form_source)],
    ['First visit', esc(lead.first_visit ? `${lead.first_visit}${lead.first_source ? ` via ${lead.first_source}` : ''}` : '')],
    ['Device', esc(lead.device)],
  ].filter(([, v]) => v) as [string, string][];

  const table2 = (r: [string, string][]) => r.map(([k, v]) =>
    `<tr><td style="padding:7px 14px 7px 0;color:#6b7280;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:7px 0;color:#111827">${v}</td></tr>`).join('');

  const spam = lead.flagged_spam
    ? `<p style="margin:0 0 16px;padding:10px 14px;border-radius:8px;background:#fef3c7;color:#92400e">This form was filled in unusually fast and may be automated. Check before replying.</p>` : '';

  const html = `<!doctype html><html><body style="margin:0;background:#f3f4f6;font-family:Segoe UI,Helvetica,Arial,sans-serif">
<div style="max-width:620px;margin:0 auto;padding:24px 16px">
 <div style="background:#0c1220;border-radius:14px 14px 0 0;padding:20px 24px;color:#eff2fd">
  <span style="display:inline-block;padding:3px 10px;border-radius:999px;background:${f.colour};color:#fff;font-size:12px;font-weight:700;letter-spacing:.04em">${f.tag.toUpperCase()}</span>
  <h1 style="margin:10px 0 4px;font-size:22px">${esc(f.label)}: ${esc(lead.name)}</h1>
  <p style="margin:0;color:#a3acc6;font-size:14px">Ref. ${esc(lead.reference)} &nbsp;·&nbsp; ${esc(received)} IST</p>
 </div>
 <div style="background:#fff;border-radius:0 0 14px 14px;padding:22px 24px">
  ${spam}
  <table style="border-collapse:collapse;font-size:15px;width:100%">${table2(rows)}</table>
  ${lead.message ? `<div style="margin:16px 0 0;padding:14px 16px;border-left:3px solid #88d4cd;background:#f0faf8;border-radius:6px;color:#111827;white-space:pre-wrap">${esc(lead.message)}</div>` : ''}
  <h2 style="margin:22px 0 6px;font-size:14px;color:#6b7280;text-transform:uppercase;letter-spacing:.08em">Where this lead came from</h2>
  <table style="border-collapse:collapse;font-size:14px;width:100%">${table2(source)}</table>
  <p style="margin:22px 0 0"><a href="https://supabase.com/dashboard/project/${PROJECT_REF}/editor" style="display:inline-block;padding:10px 18px;border-radius:999px;background:#0c1220;color:#fff;text-decoration:none;font-weight:600">Open leads in Supabase</a></p>
  <p style="margin:14px 0 0;font-size:13px;color:#6b7280">Reply to this email to write straight to ${esc(lead.name)}. Update the lead's status in Supabase as you follow up.</p>
 </div>
</div></body></html>`;

  const text = [
    `${f.label}: ${lead.name} (Ref. ${lead.reference})`,
    lead.flagged_spam ? 'WARNING: filled in unusually fast, may be automated.' : '',
    `Mobile: ${lead.mobile}`, `Email: ${lead.email}`, `Contact by: ${lead.preferred_contact}`,
    who ? `Role: ${who}` : '', `Service: ${lead.service_of_interest || 'Not sure yet'}`,
    lead.session_mode ? `Session format: ${lead.session_mode}` : '',
    lead.message ? `\nMessage:\n${lead.message}\n` : '',
    `Came from: ${lead.lead_source || 'Unknown'}`, lead.campaign ? `Campaign: ${lead.campaign}` : '',
    lead.keyword ? `Keyword: ${lead.keyword}` : '',
  ].filter(Boolean).join('\n');

  const subject = `${lead.flagged_spam ? '[Possible spam] ' : ''}[${f.tag}] ${lead.name}${lead.company ? `, ${lead.company}` : ''} (${lead.reference})`;
  return { subject, html, text };
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'method not allowed' }, 405);

  let body: { table?: string; id?: string };
  try { body = await req.json(); } catch { return json({ error: 'bad request' }, 400); }
  const { table, id } = body ?? {};
  if (!table || !(table in FORMS) || !id || !UUID.test(id)) return json({ error: 'bad request' }, 400);

  const db = createClient(Deno.env.get('SUPABASE_URL')!, serviceKey(), { auth: { persistSession: false } });

  const { data: found, error: findErr } = await db.from(table).select('id').eq('id', id).maybeSingle();
  if (findErr) { console.error('lookup failed', findErr.message); return json({ error: 'lookup failed' }, 500); }
  if (!found) return json({ skipped: 'lead not found' });

  const apiKey = Deno.env.get('RESEND_API_KEY');
  if (!apiKey) return json({ skipped: 'RESEND_API_KEY is not set yet', lead_found: true });

  // Claim the lead: only a lead from the last 15 minutes that hasn't been emailed yet.
  const since = new Date(Date.now() - 15 * 60_000).toISOString();
  const { data: lead, error } = await db.from(table)
    .update({ notified_at: new Date().toISOString() })
    .eq('id', id).is('notified_at', null).gte('created_at', since)
    .select('*').maybeSingle();
  if (error) { console.error('lookup failed', error.message); return json({ error: 'lookup failed' }, 500); }
  if (!lead) return json({ skipped: 'not found, already emailed, or too old' });

  const { subject, html, text } = buildEmail(table, lead);
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: ALERT_FROM, to: [ALERT_TO], reply_to: lead.email, subject, html, text }),
  });
  if (!res.ok) {
    const detail = await res.text();
    console.error('resend failed', res.status, detail);
    await db.from(table).update({ notified_at: null }).eq('id', id); // allow a retry
    return json({ error: 'email failed', status: res.status }, 502);
  }
  return json({ sent: true, reference: lead.reference });
});
