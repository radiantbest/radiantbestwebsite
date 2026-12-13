import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone, Mail, CalendarCheck, MessagesSquare, Map, ArrowRight, Quote, PenLine, BookOpen, UserRound, Sparkles } from 'lucide-react';
import Seo from '../components/Seo.jsx';
import { BrandIcon } from '../components/BrandIcons.jsx';
import { SITE, SOCIAL } from '../config.js';
import { SERVICES } from '../data/services.js';
import { POSTS } from '../data/blog.js';
import { TESTIMONIALS } from '../data/content.js';
import { readLead, trackLead } from '../lib/tracking.js';

// A suggested article for each service, so the "while you wait" reading matches what they asked about.
const READ_FOR = {
  'corporate-empanelled-coach': 'measuring-roi-of-executive-coaching',
  'team-coaching': 'coaching-vs-mentoring-vs-training',
  'women-leadership-excellence': 'women-in-leadership-visibility-without-burnout',
  'cxo-leadership-coaching': 'self-awareness-gap-why-leaders-derail',
  'executive-leadership-coaching': 'five-second-pause-respond-dont-react',
  'emergent-leadership-coaching': 'first-time-manager-90-day-plan',
  'holistic-entrepreneur-coaching': 'five-second-pause-respond-dont-react',
};

const firstName = (name = '') => {
  const parts = name.trim().split(/\s+/).filter((p) => !/^(mr|mrs|ms|miss|dr|prof)\.?$/i.test(p));
  const n = parts[0] || '';
  return n ? n[0].toUpperCase() + n.slice(1) : '';
};

// Reply hours are Mon–Sat, 9am–7pm in Mumbai. Out of hours, say when they will actually hear back.
function replyNote() {
  const ist = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const day = ist.getDay(); // 0 = Sunday
  const h = ist.getHours();
  const time = ist.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });
  if (day !== 0 && h >= 9 && h < 19) return null;
  let when = 'tomorrow morning';
  if (day === 0 || (day === 6 && h >= 19)) when = 'on Monday morning';
  else if (h < 9) when = 'later this morning';
  return `It’s ${time} in Mumbai right now, so expect to hear from us ${when}.`;
}

const COPY = {
  discovery: {
    seo: {
      title: 'Thank You: Discovery Session Requested',
      description: 'Your free discovery session request has reached Radiant Best. Here is what happens next and how to prepare for your conversation with Rohini.',
    },
    eyebrow: 'Request received',
    fallbackTitle: 'Thank you for requesting a discovery session.',
    lead: (l) => `Your free discovery session request has reached Rohini${l.company ? `, and she’s looking forward to hearing about your work at ${l.company}` : ''}.`,
  },
  inquiry: {
    seo: {
      title: 'Thank You: Inquiry Received',
      description: 'Thank you for contacting Radiant Best. Your inquiry has reached us and we will reply within one working day, by phone or email as you asked.',
    },
    eyebrow: 'Message received',
    fallbackTitle: 'Thank you for getting in touch.',
    lead: (l) => `Your message has reached us${l.company ? ` and we’ll read it with ${l.company} in mind` : ''}. We reply to every inquiry personally.`,
  },
};

export default function ThankYou({ kind }) {
  const c = COPY[kind];
  const reduce = useReducedMotion();
  // undefined until the browser has checked for a submission (the prerendered page has none).
  const [lead, setLead] = useState(undefined);
  const [note, setNote] = useState(null);

  useEffect(() => {
    const l = readLead(kind);
    setLead(l);
    setNote(replyNote());
    if (l) trackLead(l); // conversion fires once, only for a real, delivered submission
  }, [kind]);

  const ready = lead !== undefined;
  const name = lead ? firstName(lead.name) : '';
  const svc = lead?.service ? SERVICES.find((s) => s.name === lead.service) : null;
  const post = POSTS.find((p) => p.slug === (svc ? READ_FOR[svc.slug] : 'coaching-vs-mentoring-vs-training')) || POSTS[0];
  const story = TESTIMONIALS[(lead?.ref?.charCodeAt(lead.ref.length - 1) || 0) % TESTIMONIALS.length];
  const byPhone = lead?.contactMode !== 'Email';
  const reach = lead ? (byPhone ? <>call you on <strong>{lead.mobile}</strong></> : <>email you at <strong>{lead.email}</strong></>) : 'get in touch';
  const role = lead && [lead.designation, lead.company].filter(Boolean).join(lead.designation && lead.company ? ', ' : '');

  const rise = (i) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 0.7, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] } });

  const steps = kind === 'discovery'
    ? [
      { icon: CalendarCheck, when: 'Within one working day', title: 'We fix a time that suits you', text: <>Rohini will {reach} to agree a 30-minute slot{lead?.sessionMode ? <>, {lead.sessionMode === 'Video call' ? 'by video call' : 'in person in Mumbai'}</> : ', by video or in person in Mumbai'}.</> },
      { icon: MessagesSquare, when: 'The session', title: 'A confidential, no-pressure conversation', text: <>You talk through {svc ? <>what you want from <strong>{svc.name}</strong></> : 'your goals and challenges'}, get a feel for how coaching works and ask anything.</> },
      { icon: Map, when: 'Afterwards', title: 'A clear recommendation', text: 'We suggest how to proceed and which programme fits. There is no obligation and no hard sell.' },
    ]
    : [
      { icon: Mail, when: 'Within one working day', title: 'A personal reply', text: <>We’ll {reach} with an answer to your question{svc ? <> about <strong>{svc.name}</strong></> : ''}.</> },
      { icon: MessagesSquare, when: 'If it helps', title: 'A short call to understand your situation', text: 'Some questions are easier to answer in conversation, so we may suggest a quick call.' },
      { icon: Map, when: 'Then', title: 'A clear next step', text: 'Whether that is a free discovery session, a proposal for your team, or a pointer elsewhere.' },
    ];

  return (
    <>
      <Seo title={c.seo.title} description={c.seo.description} noindex />

      <section className="section ty-hero hero-gradient">
        <div className="container ty-wrap">
          <motion.div className="ty-tick" aria-hidden="true" {...(reduce ? {} : { initial: { scale: 0.6, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } })}>
            <svg viewBox="0 0 52 52">
              <circle cx="26" cy="26" r="24" />
              <motion.path d="M15 27.5l7.5 7.5L37.5 19" {...(reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.6, delay: 0.45, ease: 'easeOut' } })} />
            </svg>
          </motion.div>
          <p className={`eyebrow ${kind === 'discovery' ? 'gold' : 'magenta'} ty-center`}>{c.eyebrow}</p>
          <h1 className="h-xl ty-title">
            {name ? <>Thank you, <span className="accent-mint">{name}</span>.</> : c.fallbackTitle}
          </h1>
          <motion.p className="lead ty-lead" {...rise(0)}>
            {lead ? c.lead(lead) : 'If you have just sent us your details, they have reached us and we will be in touch within one working day.'}
          </motion.p>
          {note && <motion.p className="ty-note" {...rise(1)}>{note}</motion.p>}

          {lead && !lead.delivered && (
            <motion.div className="ty-alert" role="status" {...rise(1)}>
              <strong>One more step:</strong> your email app should have opened with your details filled in. Please press <em>Send</em> there so your request reaches us, or simply call or WhatsApp us on {SITE.phoneDisplay}.
            </motion.div>
          )}

          {lead && (
            <motion.div className="card ty-summary" {...rise(2)}>
              <div className="ty-summary-head">
                <h2 className="h-md">{kind === 'discovery' ? 'Your request' : 'Your inquiry'}</h2>
                <span className="ty-ref">Ref. {lead.ref}</span>
              </div>
              <dl className="ty-dl">
                <div><dt>Name</dt><dd>{lead.name}{role ? <span className="muted">, {role}</span> : null}</dd></div>
                <div><dt>{kind === 'discovery' ? 'Coaching you’re exploring' : 'Interested in'}</dt><dd>{lead.service || 'Not sure yet: we’ll help you choose'}</dd></div>
                {kind === 'discovery' && <div><dt>Format</dt><dd>{lead.sessionMode || 'We’ll ask when we call'}</dd></div>}
                <div><dt>We’ll contact you by</dt><dd>{byPhone ? `Phone: ${lead.mobile}` : `Email: ${lead.email}`}</dd></div>
              </dl>
              {lead.message && (
                <blockquote className="ty-message">
                  <Quote aria-hidden="true" />
                  <span>{lead.message.length > 220 ? `${lead.message.slice(0, 220).trim()}…` : lead.message}</span>
                </blockquote>
              )}
              <p className="ty-fix">
                <PenLine aria-hidden="true" />
                <span>Spotted a typo in your number or email? <a href={SOCIAL.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us the right one</a> so we can reach you.</span>
              </p>
            </motion.div>
          )}
        </div>
      </section>

      <section className="section" aria-labelledby="ty-next">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">What happens next</p>
            <h2 id="ty-next" className="h-lg">{kind === 'discovery' ? <>From here to your <span className="accent-gold">first conversation</span></> : <>How we’ll <span className="accent-gold">take it from here</span></>}</h2>
          </div>
          <ol className="grid-3 ty-steps">
            {steps.map(({ icon: I, when, title, text }, i) => (
              <li key={title} className="card ty-step">
                <span className="ty-step-num">0{i + 1}</span>
                <span className="icon-tile"><I /></span>
                <p className="ty-when">{when}</p>
                <h3 className="h-md">{title}</h3>
                <p className="muted">{text}</p>
              </li>
            ))}
          </ol>

          {kind === 'discovery' ? (
            <div className="card ty-prep">
              <span className="icon-tile"><Sparkles /></span>
              <div>
                <h3 className="h-md">To get the most from your session</h3>
                <ul className="dot-list">
                  <li>Think of one situation at work you would like to handle differently.</li>
                  <li>Note what success would look like six months from now.</li>
                  <li>Bring any questions about how coaching works, cost or confidentiality.</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="card ty-upsell">
              <div>
                <p className="eyebrow gold">The quickest way to find out if coaching fits</p>
                <h3 className="h-md">Book a free 30-minute discovery session</h3>
                <p className="muted">{name ? `${name}, your` : 'Your'} details are already filled in, so it takes a few seconds.</p>
              </div>
              <Link to="/free-discovery-session" className="btn btn-discovery">Request Free Discovery Session <ArrowRight /></Link>
            </div>
          )}
        </div>
      </section>

      <section className="section alt" aria-labelledby="ty-wait">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow gold">While you wait</p>
            <h2 id="ty-wait" className="h-lg">A little more about how Rohini works</h2>
          </div>
          <div className="grid-3 ty-more">
            <Link to={`/blog/${post.slug}`} className="card ty-more-card">
              <span className="icon-tile"><BookOpen /></span>
              <p className="ty-when">{svc ? `Suggested for ${svc.name}` : 'Suggested reading'}</p>
              <h3 className="h-md">{post.title}</h3>
              <span className="text-link">Read the article <ArrowRight /></span>
            </Link>
            <Link to="/testimonials" className="card ty-more-card">
              <span className="icon-tile"><Quote /></span>
              <p className="ty-when">{story.name}, {story.role}</p>
              <h3 className="h-md">“{story.highlight}”</h3>
              <span className="text-link">Read client stories <ArrowRight /></span>
            </Link>
            <Link to={svc ? `/services#${svc.slug}` : '/about'} className="card ty-more-card">
              <span className="icon-tile"><UserRound /></span>
              <p className="ty-when">{svc ? 'The programme you chose' : 'Your coach'}</p>
              <h3 className="h-md">{svc ? svc.name : 'Meet Rohini Basangar, ICF PCC'}</h3>
              {svc && <p className="muted">{svc.short}</p>}
              <span className="text-link">{svc ? 'See how it works' : 'About Rohini'} <ArrowRight /></span>
            </Link>
          </div>

          <div className="ty-contact">
            <p>Want to talk sooner?</p>
            <a className="btn btn-ghost" href={`tel:${SITE.phoneE164}`}><Phone aria-hidden="true" /> Call {SITE.phoneDisplay}</a>
            <a className="btn btn-ghost" href={SOCIAL.whatsapp} target="_blank" rel="noopener noreferrer"><BrandIcon name="whatsapp" /> WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
