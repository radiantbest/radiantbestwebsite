<script setup>
// Vue widget: the Inquiry form and the Free Discovery Session form.
// Mounted inside React pages and the pop-up through <VueIsland>.
import { reactive, ref, computed, onMounted } from 'vue';
import { FORMS, SITE } from '../config.js';
import { SERVICES } from '../data/services.js';
import { attributionFields, newLeadRef, saveLead, readLead } from '../lib/tracking.js';
import { supabaseReady, saveLeadToSupabase } from '../lib/leads.js';

const props = defineProps({
  variant: { type: String, default: 'inquiry' }, // 'inquiry' | 'discovery'
  heading: { type: String, default: '' },
  source: { type: String, default: 'website' },
  compact: { type: Boolean, default: false },
  onSubmitted: { type: Function, default: null },
  onNavigate: { type: Function, default: null },
  presetService: { type: String, default: '' }, // e.g. from the ad landing page ?service=
});

const isDiscovery = computed(() => props.variant === 'discovery');
const uid = Math.random().toString(36).slice(2, 8);
const id = (n) => `${n}-${uid}`;

const form = reactive({
  name: '', email: '', mobile: '', company: '', designation: '',
  service: '', sessionMode: '', contactMode: 'Mobile', message: '', botcheck: false,
});
const errors = reactive({});
const status = ref('idle'); // idle | sending | sent | mailto | error
const serverError = ref('');

// ---- Validation: catch typos and junk so leads are reachable (and ad spend isn't counted on them) ----
const DISPOSABLE = ['mailinator.com', 'guerrillamail.com', '10minutemail.com', 'tempmail.com', 'temp-mail.org', 'yopmail.com', 'trashmail.com', 'getnada.com', 'sharklasers.com', 'dispostable.com', 'maildrop.cc', 'throwawaymail.com', 'fakeinbox.com'];
const TYPOS = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.cm': 'gmail.com', 'gnail.com': 'gmail.com', 'yahoo.co': 'yahoo.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'hotmial.com': 'hotmail.com', 'hotmail.co': 'hotmail.com', 'outlok.com': 'outlook.com', 'outlook.co': 'outlook.com', 'rediffmail.co': 'rediffmail.com' };

function emailProblem(v) {
  const e = v.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) return 'Please enter a valid email address.';
  const domain = e.split('@')[1];
  if (TYPOS[domain]) return `Please check the spelling: did you mean ${e.split('@')[0]}@${TYPOS[domain]}?`;
  if (DISPOSABLE.includes(domain)) return 'Please use an email address you check regularly, so we can reply.';
  return '';
}

// Indian numbers (with or without +91 / 0) must be 10 digits starting 6–9. International numbers
// need a leading + and 8–15 digits. Obvious fakes (all one digit, 1234567890) are rejected.
function phoneProblem(v) {
  const raw = v.trim();
  if (!/^[+\d\s()-]+$/.test(raw)) return 'Please enter a valid mobile number.';
  let d = raw.replace(/\D/g, '');
  const intl = raw.startsWith('+');
  if (intl && d.startsWith('91')) d = d.slice(2);
  else if (!intl && d.length === 11 && d.startsWith('0')) d = d.slice(1);
  else if (!intl && d.length === 12 && d.startsWith('91')) d = d.slice(2);
  const indian = !intl || raw.replace(/\s/g, '').startsWith('+91');
  if (/^(\d)\1+$/.test(d) || ['1234567890', '0123456789', '9876543210'].includes(d)) return 'Please enter your real mobile number.';
  if (indian) return /^[6-9]\d{9}$/.test(d) ? '' : 'Please enter a 10-digit mobile number (or add your country code, e.g. +44).';
  return d.length >= 8 && d.length <= 15 ? '' : 'Please enter a valid international number.';
}

const hasLink = (s) => /(https?:\/\/|www\.)\S+/i.test(s);

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k]);
  const name = form.name.trim();
  if (name.length < 2 || !/\p{L}/u.test(name)) errors.name = 'Please enter your name.';
  else if (hasLink(name) || /\d{3,}/.test(name)) errors.name = 'Please enter just your name.';
  const em = emailProblem(form.email);
  if (em) errors.email = em;
  const ph = phoneProblem(form.mobile);
  if (ph) errors.mobile = ph;
  if (!isDiscovery.value && form.message.trim().length < 5) errors.message = 'Please tell us a little about how we can help.';
  else if ((form.message.match(/(https?:\/\/|www\.)/gi) || []).length > 1) errors.message = 'Please remove the links from your message.';
  return Object.keys(errors).length === 0;
}

// Bots fill forms in well under a few seconds. Such submissions still reach the inbox (a fast human
// with autofill is never lost) but are flagged, and are not reported to Google Ads as conversions.
let shownAt = 0;
onMounted(() => {
  shownAt = Date.now();
  if (props.presetService) form.service = props.presetService;
  // Someone who just sent an inquiry and now books a discovery session shouldn't type it all again.
  if (isDiscovery.value) {
    const prev = readLead('inquiry');
    if (prev) Object.assign(form, { name: prev.name, email: prev.email, mobile: prev.mobile, company: prev.company, designation: prev.designation, service: prev.service, contactMode: prev.contactMode });
  }
});

function payload(ref, flagged) {
  const subject = isDiscovery.value
    ? `Free Discovery Session request: ${form.name} (${ref})`
    : `New inquiry from ${form.name} (${ref})`;
  return {
    subject,
    from_name: 'Radiant Best Website',
    reference: ref,
    form_type: isDiscovery.value ? 'Free Discovery Session' : 'Inquiry',
    source: props.source,
    name: form.name.trim(),
    email: form.email.trim(),
    mobile: form.mobile.trim(),
    company: form.company.trim(),
    designation: form.designation.trim(),
    service_of_interest: form.service || 'Not sure yet',
    session_mode: form.sessionMode,
    preferred_contact: form.contactMode,
    message: form.message.trim(),
    ...attributionFields(),
    ...(flagged ? { spam_check: 'Sent unusually fast; may be automated' } : {}),
  };
}

// Hand the visitor to the matching thank-you page, which reads these details from sessionStorage.
function finish(data, ref, delivered, flagged) {
  saveLead({
    kind: isDiscovery.value ? 'discovery' : 'inquiry',
    ref, delivered, flagged, at: Date.now(),
    name: data.name, email: data.email, mobile: data.mobile, company: data.company, designation: data.designation,
    service: form.service, sessionMode: form.sessionMode, contactMode: form.contactMode,
    message: data.message.slice(0, 400),
  });
  try { localStorage.setItem('rb_inquiry_submitted_at', String(Date.now())); } catch { /* ignore */ }
  props.onSubmitted?.(data);
  const to = isDiscovery.value ? '/thank-you/discovery-session' : '/thank-you/inquiry';
  if (props.onNavigate) props.onNavigate(to);
  else window.location.assign(to);
}

async function submit() {
  if (form.botcheck) return; // silently drop bots (hidden honeypot)
  if (!validate()) {
    const first = document.getElementById(id(Object.keys(errors)[0]));
    first?.focus();
    return;
  }
  const ref = newLeadRef();
  const flagged = Date.now() - shownAt < 3000;
  const data = payload(ref, flagged);
  status.value = 'sending';
  serverError.value = '';

  const kind = isDiscovery.value ? 'discovery' : 'inquiry';
  const useDb = supabaseReady();
  const useMail = Boolean(FORMS.web3formsKey);

  if (!useDb && !useMail) {
    // No backend configured yet: hand the details to the visitor's email app.
    const body = Object.entries(data)
      .filter(([k, v]) => v && !['subject', 'from_name'].includes(k))
      .map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`)
      .join('\n');
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
    finish(data, ref, false, flagged);
    return;
  }

  // Supabase stores the lead; Web3Forms (if set) emails it too. Either one succeeding is enough.
  const sendEmail = async () => {
    const res = await fetch(FORMS.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: FORMS.web3formsKey, ...data }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json.success === false) throw new Error(json.message || 'Something went wrong.');
  };
  const results = await Promise.allSettled([
    useDb ? saveLeadToSupabase(kind, data, flagged) : Promise.reject(new Error('off')),
    useMail ? sendEmail() : Promise.reject(new Error('off')),
  ]);
  if (results.some((r) => r.status === 'fulfilled')) {
    finish(data, ref, true, flagged);
  } else {
    const why = results.map((r) => r.reason?.message).find((m) => m && m !== 'off') || 'Something went wrong.';
    status.value = 'error';
    serverError.value = `We couldn’t send your message (${why}). Please call ${SITE.phoneDisplay} or email ${SITE.email}.`;
  }
}
</script>

<template>
  <div class="rb-form-wrap" :class="{ compact }">
    <form class="rb-form" novalidate @submit.prevent="submit">
      <h2 v-if="heading" class="rb-heading">{{ heading }}</h2>

      <div class="rb-field">
        <label :for="id('name')">What is your name?<span class="req" aria-hidden="true">*</span></label>
        <input :id="id('name')" v-model="form.name" class="rb-input" :class="{ invalid: errors.name }" type="text" autocomplete="name" required :aria-invalid="!!errors.name" :aria-describedby="errors.name ? id('name-err') : null" />
        <span v-if="errors.name" :id="id('name-err')" class="rb-error">{{ errors.name }}</span>
      </div>

      <div class="row-2">
        <div class="rb-field">
          <label :for="id('email')">{{ isDiscovery ? 'Work email' : 'What is your email address?' }}<span class="req" aria-hidden="true">*</span></label>
          <input :id="id('email')" v-model="form.email" class="rb-input" :class="{ invalid: errors.email }" type="email" inputmode="email" autocomplete="email" required :aria-invalid="!!errors.email" />
          <span v-if="errors.email" class="rb-error">{{ errors.email }}</span>
        </div>
        <div class="rb-field">
          <label :for="id('mobile')">Mobile number<span class="req" aria-hidden="true">*</span></label>
          <input :id="id('mobile')" v-model="form.mobile" class="rb-input" :class="{ invalid: errors.mobile }" type="tel" inputmode="tel" autocomplete="tel" placeholder="+91" required :aria-invalid="!!errors.mobile" />
          <span v-if="errors.mobile" class="rb-error">{{ errors.mobile }}</span>
        </div>
      </div>

      <div class="row-2">
        <div class="rb-field">
          <label :for="id('company')">What is the name of your company?</label>
          <input :id="id('company')" v-model="form.company" class="rb-input" type="text" autocomplete="organization" />
        </div>
        <div class="rb-field">
          <label :for="id('designation')">Designation</label>
          <input :id="id('designation')" v-model="form.designation" class="rb-input" type="text" autocomplete="organization-title" placeholder="e.g. Head of Sales" />
        </div>
      </div>

      <div class="rb-field">
        <label :for="id('service')">Service of interest</label>
        <select :id="id('service')" v-model="form.service" class="rb-input">
          <option value="">Not sure yet</option>
          <option v-for="s in SERVICES" :key="s.slug" :value="s.name">{{ s.name }}</option>
        </select>
      </div>

      <fieldset v-if="isDiscovery" class="rb-fieldset">
        <legend>Preferred session format</legend>
        <div class="rb-radios">
          <label class="rb-radio"><input v-model="form.sessionMode" type="radio" :name="id('sm')" value="Video call" /><span class="dot" />Video call (global)</label>
          <label class="rb-radio"><input v-model="form.sessionMode" type="radio" :name="id('sm')" value="In person, Mumbai" /><span class="dot" />In person (Mumbai)</label>
        </div>
      </fieldset>

      <fieldset class="rb-fieldset">
        <legend>Preferred mode of contact<span class="req" aria-hidden="true">*</span></legend>
        <div class="rb-radios">
          <label class="rb-radio">
            <input v-model="form.contactMode" type="radio" :name="id('cm')" value="Mobile" /><span class="dot" />
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></svg>
            Mobile
          </label>
          <label class="rb-radio">
            <input v-model="form.contactMode" type="radio" :name="id('cm')" value="Email" /><span class="dot" />
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
            Email
          </label>
        </div>
      </fieldset>

      <div class="rb-field">
        <label :for="id('message')">
          {{ isDiscovery ? 'What would you like to explore in your session?' : 'How can we be of help?' }}<span v-if="!isDiscovery" class="req" aria-hidden="true">*</span>
        </label>
        <textarea :id="id('message')" v-model="form.message" class="rb-input" :class="{ invalid: errors.message }" :rows="compact ? 3 : 5"
          :placeholder="isDiscovery ? 'A goal, a challenge, a move into a new role…' : 'Tell us about your leadership goals or challenges. Is it for you, your team or your organisation?'" />
        <span v-if="errors.message" class="rb-error">{{ errors.message }}</span>
      </div>

      <label class="rb-honey" aria-hidden="true">Leave this empty<input v-model="form.botcheck" type="checkbox" tabindex="-1" autocomplete="off" /></label>

      <p class="rb-disclaimer">
        <strong>Data Confidentiality Disclaimer:</strong> We collect your information solely to respond to your request or provide the services you ask for. Data collected through this site will not be disclosed to outside parties unless you give us permission, we use trusted service providers bound by confidentiality to operate our service, or disclosure is required by applicable law.
      </p>

      <p v-if="status === 'error'" class="rb-error" role="alert">{{ serverError }}</p>

      <div class="rb-submit-row">
        <button type="submit" class="btn btn-lg rb-submit" :class="isDiscovery ? 'btn-discovery' : 'btn-mint'" :disabled="status === 'sending'" :aria-busy="status === 'sending'">
          {{ status === 'sending' ? 'Sending…' : isDiscovery ? 'Request Free Discovery Session' : 'Submit' }}
        </button>
      </div>
    </form>
  </div>
</template>

<style>
.rb-heading { font-family: var(--font-sans); font-weight: 800; font-size: clamp(30px, 3.6vw, 44px); letter-spacing: -0.02em; margin-bottom: 6px; }
.rb-form-wrap.compact .rb-heading { font-size: clamp(26px, 3vw, 34px); }
.rb-form-wrap.compact .rb-form { gap: 13px; }
.rb-form-wrap.compact textarea.rb-input { min-height: 90px; }
.rb-form-wrap .btn[disabled] { opacity: 0.6; pointer-events: none; }
/* The submit button spans the form, lining up with the fields above it, on every screen size. */
.rb-submit-row { display: block; }
.rb-submit-row .rb-submit { display: flex; width: 100%; box-sizing: border-box; justify-content: center; white-space: normal; text-align: center; min-height: 54px; }
</style>
