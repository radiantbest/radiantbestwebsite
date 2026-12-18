import { useEffect, useRef, useState } from 'react';
import Seo, { breadcrumbLd } from '../components/Seo.jsx';
import { CtaBand, CtaPair } from '../components/ui.jsx';
import { TESTIMONIALS } from '../data/content.js';

/*
  Scroll animation:
  1. A hero headline over a dimmed photo fades and blurs away as you scroll.
  2. A sticky backdrop of faded "document" tiles drifts upward (parallax).
  3. Testimonial cards pop in one by one, alternating sides, each with a coloured top bar,
     avatar and name, a typing indicator, then the highlight line types out and the full quote follows.
  Uses only transform/opacity and IntersectionObserver, so it stays smooth on phones, tablets and desktops
  (Windows and macOS). Honours prefers-reduced-motion.
*/

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useScrollVar(ref, name) {
  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      el.style.setProperty(name, p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [ref, name]);
}

function ChatCard({ t, index }) {
  const ref = useRef(null);
  const [stage, setStage] = useState(reduceMotion() ? 3 : 0); // 0 hidden, 1 in, 2 typing, 3 done
  const [typed, setTyped] = useState(reduceMotion() ? t.highlight : '');

  useEffect(() => {
    if (stage !== 0) return;
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); setStage(1); }
    }, { threshold: 0.25, rootMargin: '0px 0px -10% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [stage]);

  useEffect(() => {
    if (stage === 1) {
      const id = setTimeout(() => setStage(2), 650); // typing dots
      return () => clearTimeout(id);
    }
    if (stage === 2) {
      let i = 0;
      const text = t.highlight;
      const step = Math.max(1, Math.round(text.length / 60)); // ~1s regardless of length
      const id = setInterval(() => {
        i = Math.min(text.length, i + step);
        setTyped(text.slice(0, i));
        if (i >= text.length) { clearInterval(id); setStage(3); }
      }, 18);
      return () => clearInterval(id);
    }
    return undefined;
  }, [stage, t.highlight]);

  const side = index % 2 === 0 ? 'left' : 'right';
  return (
    <article ref={ref} className={`chat-card ${side} c-${t.color} ${stage > 0 ? 'in' : ''} ${stage === 3 ? 'done' : ''}`} aria-label={`Testimonial from ${t.name}`}>
      <div className="chat-bar" />
      <div className="chat-inner">
        <img className="chat-avatar" src={t.photo} alt={t.name} loading="lazy" width="72" height="72" />
        <div className="chat-body">
          <header>
            <strong>{t.name}</strong>
            <span>{t.role}</span>
            <em className="chip">{t.tag}</em>
          </header>
          {stage === 1 && <span className="typing" aria-hidden="true"><i /><i /><i /></span>}
          <p className="chat-highlight">
            <span className="visually-hidden">{t.highlight}</span>
            <span aria-hidden="true">{stage >= 2 ? typed : ''}{stage === 2 && <span className="caret" />}</span>
          </p>
          <blockquote className="chat-quote"><span>“{t.quote}”</span></blockquote>
        </div>
      </div>
    </article>
  );
}

const TILES = [
  '/images/workshop-session.jpg', '/images/cert-icf-pcc.jpg', '/images/event-group.jpg', '/images/workshop-flipchart.jpg',
  '/images/cert-siliconindia-award.jpg', '/images/workshop-group.jpg', '/images/coach-stage.jpg', '/images/cert-icf-acc-2022.jpg',
  '/images/workshop-session.jpg', '/images/event-group.jpg', '/images/workshop-group.jpg', '/images/cert-icf-pcc.jpg',
];

export default function Testimonials() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  useScrollVar(heroRef, '--hp');
  useScrollVar(stageRef, '--sp');

  // No Review structured data here on purpose: Google treats reviews a business publishes about itself
  // ("self-serving reviews") as ineligible, and marking them up risks a spammy-structured-data action.
  // Genuine reviews belong on the Google Business Profile.
  return (
    <>
      <Seo
        title="Leadership Coaching Client Testimonials"
        description="What leaders and entrepreneurs say about coaching with Rohini Basangar at Radiant Best: clarity, structure, stress management and life-changing growth."
        jsonLd={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Testimonials', path: '/testimonials' }])}
      />

      <section className="t-hero" ref={heroRef}>
        <div className="t-hero-sticky">
          <img className="t-hero-bg" src="/images/coach-stage.jpg" alt="" aria-hidden="true" />
          <div className="t-hero-copy">
            <p className="eyebrow gold">Testimonials</p>
            <h1 className="h-display">In their words</h1>
            <p className="lead">Leaders and entrepreneurs describe what changed for them through coaching with Rohini.</p>
            <span className="t-scroll-hint" aria-hidden="true">Scroll</span>
          </div>
        </div>
      </section>

      <section className="t-stage" ref={stageRef} aria-label="Client stories">
        <div className="t-backdrop" aria-hidden="true">
          <div className="t-tiles">
            {TILES.map((src, i) => (
              <div key={i} className="t-tile"><img src={src} alt="" loading="lazy" /></div>
            ))}
          </div>
        </div>
        <div className="t-cards container">
          {TESTIMONIALS.map((t, i) => <ChatCard key={t.name} t={t} index={i} />)}
          <div className="t-end">
            <h2 className="h-lg">Want to talk it through?</h2>
            <p className="lead">Start with a free, confidential discovery conversation.</p>
            <CtaPair />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
