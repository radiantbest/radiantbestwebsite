import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { useInquiry } from './InquiryContext.jsx';

/* Brand words: every visible "Radiant" / "Best" (capitalised, as in the brand name) is shown in the
   logo pink. `brandify("…your Radiant Best.")` returns React nodes; plain text otherwise. */
export function brandify(text) {
  if (typeof text !== 'string' || !/\b(Radiant|Best)\b/.test(text)) return text;
  return text.split(/\b(Radiant|Best)\b/).map((part, i) => (i % 2 ? <span key={i} className="bw">{part}</span> : part));
}

/* Fade/slide in once the element scrolls into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

/* The "Request Free Discovery Session" button always sits next to an inquiry button. */
export function CtaPair({ inquiryLabel = 'Have more questions?', inquiryMode = 'link', discoveryClass = 'btn-discovery', inquiryClass = 'btn-outline-mint', size = '', className = '' }) {
  const { open } = useInquiry();
  return (
    <div className={`cta-pair ${className}`}>
      <Link to="/free-discovery-session" className={`btn ${discoveryClass} ${size}`}>Request Free Discovery Session</Link>
      {inquiryMode === 'popup' ? (
        <button type="button" className={`btn ${inquiryClass} ${size}`} onClick={() => open('cta')}>{inquiryLabel}</button>
      ) : (
        <Link to="/inquiry" className={`btn ${inquiryClass} ${size}`}>{inquiryLabel}</Link>
      )}
    </div>
  );
}

export function PageHero({ eyebrow, title, lead, crumbs = [], eyebrowClass = '', leadClass = '', children }) {
  return (
    <header className="page-hero">
      <div className="container">
        {crumbs.length > 0 && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label}>
                <span aria-hidden="true">/ </span>
                {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <p className={`eyebrow ${eyebrowClass}`}>{brandify(eyebrow)}</p>}
        <h1 className="h-xl">{brandify(title)}</h1>
        {lead && <p className={`lead ${leadClass}`}>{lead}</p>}
        {children}
      </div>
    </header>
  );
}

/* Closing call-to-action band used at the foot of most pages. */
export function CtaBand({
  title = 'Working on something not listed here?',
  text = 'Tell us what you are dealing with. We’ll shape the coaching around the result you want, in person in Mumbai or by video from anywhere.',
}) {
  return (
    <section className="cta-band" aria-label="Get started">
      <div className="container">
        <Reveal>
          <h2>{brandify(title)}</h2>
          <p>{text}</p>
          <CtaPair inquiryClass="btn-ghost" size="btn-lg" />
        </Reveal>
      </div>
    </section>
  );
}

export function MoreLink({ to, children }) {
  return (
    <Link to={to} className="text-link">{children} <ArrowRight /></Link>
  );
}

export function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [item, onClose]);
  if (!item) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={item.title || item.alt} onClick={onClose}>
      <button type="button" className="modal-close" aria-label="Close" onClick={onClose}><X size={20} /></button>
      <figure onClick={(e) => e.stopPropagation()} style={{ margin: 0 }}>
        <img src={item.src} alt={item.title || item.alt} />
        {item.title && <figcaption>{item.title}{item.issuer ? ` · ${item.issuer}` : ''}</figcaption>}
      </figure>
    </div>
  );
}

/* Number that counts up when it scrolls into view. The real value is rendered first (that is what
   the prerendered HTML and search engines see); it only resets to 0 while still off screen.
   Non-numeric values render as-is. */
export function CountUp({ value, suffix = '', duration = 1400 }) {
  const ref = useRef(null);
  const target = parseFloat(String(value).replace(/,/g, ''));
  const numeric = !Number.isNaN(target) && /^[\d,.]+$/.test(String(value));
  const [n, setN] = useState(numeric ? target : value);
  useEffect(() => {
    if (!numeric || !('IntersectionObserver' in window)) return;
    const el = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf;
    let armed = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { if (!armed) { armed = true; setN(0); } return; }
      io.disconnect();
      if (!armed) return; // already on screen at load: keep the value, no flicker
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration);
        setN(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [numeric, target, duration]);
  const shown = numeric ? Math.round(n).toLocaleString('en-IN') : n;
  return <span ref={ref}>{shown}{suffix}</span>;
}
