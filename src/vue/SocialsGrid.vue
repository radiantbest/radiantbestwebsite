<script setup>
// Vue widget: social channel cards for the Socials page.
import { SOCIAL, SOCIAL_HANDLES, SITE } from '../config.js';
import { BRAND_PATHS, BRAND_COLORS } from '../data/brands.js';

const allChannels = [
  { key: 'whatsapp', name: 'WhatsApp', action: 'Chat with us', handle: SITE.phoneDisplay, href: SOCIAL.whatsapp },
  { key: 'instagram', name: 'Instagram', action: 'Follow', handle: SOCIAL_HANDLES.instagram || 'Radiant Best', href: SOCIAL.instagram },
  { key: 'linkedin', name: 'LinkedIn', action: 'Connect', handle: SOCIAL_HANDLES.linkedin, href: SOCIAL.linkedin },
  { key: 'youtube', name: 'YouTube', action: 'Subscribe', handle: SOCIAL_HANDLES.youtube, href: SOCIAL.youtube },
  { key: 'email', name: 'Email', action: 'Write to us', handle: SITE.email, href: SOCIAL.email },
];
// Only channels with a link in src/config.js (SOCIAL) are shown. Paste a profile link there
// (e.g. YouTube) and its card appears automatically, nothing else to change.
const channels = allChannels.filter((c) => c.href);
</script>

<template>
  <ul class="socials-grid" :style="{ '--cols': channels.length, '--cols-tab': channels.length === 4 ? 2 : 3 }">
    <li v-for="(c, i) in channels" :key="c.key" :style="{ '--brand': BRAND_COLORS[c.key], '--i': i }">
      <component
        :is="c.href ? 'a' : 'div'"
        :href="c.href || null"
        :target="c.href && c.key !== 'email' ? '_blank' : null"
        :rel="c.href ? 'noopener noreferrer' : null"
        class="social-card"
        :class="{ 'is-soon': !c.href }"
        :aria-label="c.href ? `${c.action} on ${c.name}` : `${c.name}: coming soon`"
      >
        <span class="social-icon">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path :d="BRAND_PATHS[c.key]" /></svg>
        </span>
        <span class="social-name">{{ c.name }}</span>
        <span class="social-handle" :class="{ bw: c.handle === 'Radiant Best' }">{{ c.handle }}</span>
        <span v-if="c.href" class="social-action">{{ c.action }} <span aria-hidden="true">→</span></span>
      </component>
    </li>
  </ul>
</template>

<style>
.socials-grid { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(var(--cols, 5), minmax(0, 1fr)); gap: 16px; }
@media (max-width: 1024px) { .socials-grid { grid-template-columns: repeat(var(--cols-tab, 3), minmax(0, 1fr)); } }
@media (max-width: 640px) { .socials-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 330px) { .socials-grid { grid-template-columns: 1fr; } }
@media (max-width: 640px) { .social-card { padding: 22px 10px 18px; } .social-icon { width: 56px; height: 56px; } .social-icon svg { width: 26px; height: 26px; } }
.socials-grid li { animation: socialIn 0.7s var(--ease) both; animation-delay: calc(var(--i) * 90ms); }
@keyframes socialIn { from { opacity: 0; transform: translateY(24px) scale(0.96); } to { opacity: 1; transform: none; } }
.social-card {
  position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px;
  padding: 30px 16px 24px; border-radius: var(--radius-lg); background: var(--surface); border: 1px solid var(--line);
  overflow: hidden; height: 100%; transition: transform 0.35s var(--ease), border-color 0.35s, box-shadow 0.35s;
}
.social-card::before {
  content: ''; position: absolute; inset: -40% -40% auto; height: 120%;
  background: radial-gradient(circle at 50% 30%, color-mix(in srgb, var(--brand) 28%, transparent), transparent 60%);
  opacity: 0; transition: opacity 0.35s;
}
/* Hover lift only on devices with a real pointer, so taps on phones don't leave cards "stuck" raised. */
@media (hover: hover) {
  .social-card:hover { transform: translateY(-6px); border-color: rgba(255, 255, 255, 0.25); border-color: color-mix(in srgb, var(--brand) 55%, transparent); box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35); }
  .social-card:hover::before { opacity: 1; }
  .social-card:hover .social-icon { transform: scale(1.08) rotate(-4deg); background: var(--brand); color: #fff; }
}
.social-card:active .social-icon { background: var(--brand); color: #fff; }
.social-icon {
  position: relative; width: 68px; height: 68px; border-radius: 20px; display: grid; place-items: center; margin-bottom: 10px;
  background: rgba(255, 255, 255, 0.07); /* fallback for browsers without color-mix() */
  background: color-mix(in srgb, var(--brand) 16%, transparent); color: var(--brand); transition: transform 0.35s var(--ease), background-color 0.35s, color 0.35s;
}
.social-icon svg { width: 32px; height: 32px; }
.social-name { position: relative; font-weight: 700; font-size: 18px; }
.social-handle { position: relative; font-size: 13.5px; color: var(--muted); word-break: break-word; }
.social-action { position: relative; margin-top: 10px; font-size: 14px; font-weight: 600; color: var(--mint); }
/* Channel without a link yet: same card, brand icon kept, no hover lift, quiet "Coming soon" pill. */
.social-card.is-soon { cursor: default; }
.social-card.is-soon:hover { transform: none; box-shadow: none; border-color: var(--line); }
.social-card.is-soon:hover::before { opacity: 0; }
.social-card.is-soon:hover .social-icon, .social-card.is-soon:active .social-icon { transform: none; background: color-mix(in srgb, var(--brand) 16%, transparent); color: var(--brand); }
.social-soon { position: relative; margin-top: 10px; padding: 3px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 600; letter-spacing: 0.02em; color: var(--muted); border: 1px dashed rgba(255, 255, 255, 0.22); }
</style>
