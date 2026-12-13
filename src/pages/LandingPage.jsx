import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, CalendarCheck, MessagesSquare, Map, Phone, ShieldCheck, Award, Globe2, ArrowUp, Quote } from 'lucide-react';
import Seo from '../components/Seo.jsx';
import VueIsland from '../components/VueIsland.jsx';
import InquiryForm from '../vue/InquiryForm.vue';
import { Reveal } from '../components/ui.jsx';
import { BrandIcon } from '../components/BrandIcons.jsx';
import { SITE, SOCIAL } from '../config.js';
import { SERVICES } from '../data/services.js';
import { COACH, TESTIMONIALS } from '../data/content.js';

// Google Ads landing page: /lp/leadership-coaching
// One page for every ad group. Add ?service=<slug> to an ad's final URL and the headline, intro,
// "who it's for" points and the form's service all match that ad, e.g.
//   /lp/leadership-coaching?service=women-leadership-excellence
// Without ?service= it shows the general version. Slugs are the ids in src/data/services.js.
// The page is noindex (it is for paid traffic; the main pages are what Google search should rank).

const GENERAL = {
  eyebrow: 'Free 30-minute discovery session',
  title: 'Leadership coaching that changes how you lead.',
  lead: 'One-to-one coaching with Rohini Basangar, ICF Professional Certified Coach, for leaders, high-potentials and entrepreneurs. In person in Mumbai or by video, worldwide.',
  who: 'Leaders stepping into bigger roles, managers leading teams through change, and founders who want to grow without burning out.',
  points: [
    ['Clarity on what to change.', 'We start by closing the gap between how you see yourself and how others experience you.'],
    ['Goals you can measure.', 'We agree at the start how progress will be measured, and review it as we go.'],
    ['Change that lasts.', 'New habits are tried between sessions and reviewed together, until they stick.'],
  ],
};

const FAQ = [
  ['Is the discovery session really free?', 'Yes. It is a 30-minute conversation with no cost and no obligation. If coaching isn’t the right fit for you, we’ll say so.'],
  ['Is what I share confidential?', 'Yes. Rohini follows the ICF Code of Ethics. Nothing you discuss is shared with anyone, including your employer, without your permission.'],
  ['Do we meet in person or online?', 'Either. Sessions are held in person in Mumbai and the MMR, or by Zoom, Google Meet or Microsoft Teams anywhere in the world.'],
  ['Can my company pay for coaching?', 'Yes. Many engagements are sponsored by the employer. We can set up a three-way agreement with your manager or HR so goals are aligned and your conversations stay confidential.'],
  ['How long does coaching take?', 'It depends on your goals. We agree the number and rhythm of sessions with you before we begin, so you know the commitment up front.'],
];

const STEPS = [
  { icon: CalendarCheck, title: 'Send your details', text: 'It takes under a minute. We reply within one working day to fix a time.' },
  { icon: MessagesSquare, title: 'Talk it through', text: 'A confidential 30-minute conversation about your goals and challenges.' },
  { icon: Map, title: 'Get a clear recommendation', text: 'Which programme fits, if any. No hard sell and no obligation.' },
];

export default function LandingPage() {
  const navigate = useNavigate();
  // The prerendered page is the general version; the browser then switches to the ad's service.
  const [svc, setSvc] = useState(null);
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('service');
    setSvc(SERVICES.find((s) => s.slug === slug) || null);
  }, []);

  const c = svc
    ? { eyebrow: GENERAL.eyebrow, title: `${svc.name} in Mumbai and online.`, lead: `${svc.tagline} One-to-one with Rohini Basangar, ICF Professional Certified Coach.`, who: svc.who, points: svc.points.slice(0, 3) }
    : GENERAL;
  const stories = TESTIMONIALS.slice(0, 3);
  const toForm = () => document.getElementById('lp-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <>
      <Seo
        title="Free Leadership Coaching Discovery Session"
        description="Book a free, confidential 30-minute discovery session with Rohini Basangar, ICF PCC leadership coach. In person in Mumbai or by video worldwide."
        noindex
      />

      <section className="disc-hero lp-hero">
        <div className="disc-glow" aria-hidden="true" />
        <div className="disc-grid">
          <div className="disc-left lp-left">
            <div>
              <p className="eyebrow gold">{c.eyebrow}</p>
              <h1 className="lp-title">{c.title}</h1>
              <p className="lp-lead">{c.lead}</p>
              <ul className="lp-ticks">
                <li><Check aria-hidden="true" /> ICF Professional Certified Coach (PCC) with 20+ years of corporate and HR leadership</li>
                <li><Check aria-hidden="true" /> In person in Mumbai, or by video anywhere in the world</li>
                <li><Check aria-hidden="true" /> Confidential, with no cost and no obligation</li>
              </ul>
            </div>
            <figure className="lp-quote">
              <Quote aria-hidden="true" />
              <blockquote>“{stories[0].highlight}”</blockquote>
              <figcaption><img src={stories[0].photo} alt="" width="40" height="40" /> {stories[0].name}, {stories[0].role}</figcaption>
            </figure>
          </div>
          <div className="disc-right" id="lp-form">
            <div>
              <h2 className="lp-form-title">Request your <span className="accent-gold">free</span> session</h2>
              <p className="muted lp-form-sub">We’ll reply within one working day.</p>
              <VueIsland
                key={svc?.slug || 'general'}
                component={InquiryForm}
                props={{ variant: 'discovery', source: `ads-landing${svc ? `:${svc.slug}` : ''}`, presetService: svc?.name || '', onNavigate: (p) => navigate(p) }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="lp-trust" aria-label="Credentials">
        <div className="container lp-trust-row">
          <span><Award aria-hidden="true" /> ICF Professional Certified Coach</span>
          <span><ShieldCheck aria-hidden="true" /> Bound by the ICF Code of Ethics</span>
          <span><Globe2 aria-hidden="true" /> Mumbai &amp; online worldwide</span>
          <span><Award aria-hidden="true" /> Top 10 Prominent Business Coaches 2024, SiliconIndia</span>
        </div>
      </section>

      <section className="section" aria-labelledby="lp-who">
        <div className="container lp-two">
          <Reveal>
            <p className="eyebrow">Who it’s for</p>
            <h2 id="lp-who" className="h-lg">{svc ? <>Is <span className="accent-mint">{svc.name}</span> right for you?</> : <>Is coaching <span className="accent-mint">right for you?</span></>}</h2>
            <p className="lead">{c.who}</p>
          </Reveal>
          <Reveal delay={100}>
            <ul className="dot-list lp-points">
              {c.points.map(([head, text]) => <li key={head}><strong>{head}</strong> {text}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section alt" aria-labelledby="lp-stories">
        <div className="container">
          <Reveal className="section-head center">
            <p className="eyebrow gold">Client stories</p>
            <h2 id="lp-stories" className="h-lg">What leaders say after coaching</h2>
          </Reveal>
          <div className="grid-3">
            {stories.map((t, i) => (
              <Reveal key={t.name} className="card lp-story" delay={i * 90}>
                <Quote aria-hidden="true" />
                <p className="lp-story-text">“{t.highlight}”</p>
                <p className="lp-story-who"><img src={t.photo} alt="" width="44" height="44" loading="lazy" /><span><strong>{t.name}</strong>{t.role}</span></p>
              </Reveal>
            ))}
          </div>
          <p className="center-note"><Link to="/testimonials" className="accent-mint">Read the full client stories</Link></p>
        </div>
      </section>

      <section className="section" aria-labelledby="lp-how">
        <div className="container">
          <Reveal className="section-head center">
            <p className="eyebrow">How it works</p>
            <h2 id="lp-how" className="h-lg">Three steps to your first conversation</h2>
          </Reveal>
          <ol className="grid-3 ty-steps">
            {STEPS.map(({ icon: I, title, text }, i) => (
              <li key={title} className="card ty-step">
                <span className="ty-step-num">0{i + 1}</span>
                <span className="icon-tile"><I /></span>
                <h3 className="h-md" style={{ marginTop: 16 }}>{title}</h3>
                <p className="muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section alt" aria-labelledby="lp-coach">
        <div className="container lp-coach">
          <Reveal className="lp-coach-img"><img src={COACH.portrait} alt="Rohini Basangar, leadership coach" width="480" height="560" loading="lazy" /></Reveal>
          <Reveal delay={100}>
            <p className="eyebrow gold">Your coach</p>
            <h2 id="lp-coach" className="h-lg">{COACH.name}</h2>
            <p className="lp-cred">{COACH.credential} · {COACH.title}</p>
            <p className="lead">{COACH.summary.replace(/ Her focus is.*$/, '')}</p>
            <ul className="lp-stats">
              {COACH.stats.map((s) => <li key={s.label}><strong>{s.value}{s.suffix}</strong><span>{s.label}</span></li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="lp-faq">
        <div className="container lp-faq-wrap">
          <Reveal className="section-head center">
            <p className="eyebrow">Questions</p>
            <h2 id="lp-faq" className="h-lg">Before you book</h2>
          </Reveal>
          <div className="lp-faq">
            {FAQ.map(([q, a]) => (
              <details key={q} className="card lp-faq-item">
                <summary>{q}</summary>
                <p className="muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section lp-final hero-gradient" aria-labelledby="lp-final">
        <div className="container center">
          <h2 id="lp-final" className="h-lg">Ready to talk it through?</h2>
          <p className="lead">A free, confidential 30-minute conversation. No obligation.</p>
          <div className="lp-final-ctas">
            <button type="button" className="btn btn-discovery btn-lg" onClick={toForm}><ArrowUp aria-hidden="true" /> Request Free Discovery Session</button>
            <a className="btn btn-ghost btn-lg" href={`tel:${SITE.phoneE164}`}><Phone aria-hidden="true" /> {SITE.phoneDisplay}</a>
            <a className="btn btn-ghost btn-lg" href={SOCIAL.whatsapp} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" /> WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
