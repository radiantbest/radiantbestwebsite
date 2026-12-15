import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, BadgeCheck, Building2, Check, ChevronDown, ChevronsDownUp, ChevronsUpDown, Compass, Crown,
  Lightbulb, Link2, Rocket, Search, Sparkles, UserCheck, X,
} from 'lucide-react';
import Seo, { breadcrumbLd } from '../components/Seo.jsx';
import { CtaBand, Reveal, brandify } from '../components/ui.jsx';
import FaqVisual, { REPLACES } from '../components/FaqVisuals.jsx';
import { FAQ_CATEGORIES, FAQ_COUNT } from '../data/faq.js';
import { trackEvent } from '../lib/tracking.js';
import { SITE } from '../config.js';

/*
  Leadership coaching FAQs.
  - Every answer is in the HTML from the start (closed answers are collapsed with CSS and made inert),
    so search engines read all of them; FAQPage structured data repeats the questions and answers.
  - Sticky bar: search, topic chips that follow your scroll, and a ring counting the answers you've opened.
  - Answers slide open; some include an animated diagram (src/components/FaqVisuals.jsx).
  - Links like /faq#what-is-an-icf-pcc-coach open that answer directly.
  Styles: src/styles/faq.css. Honours prefers-reduced-motion.
*/

const CAT_ICONS = { Compass, UserCheck, BadgeCheck, Building2, Rocket, Lightbulb, Crown };
const POPULAR = [
  'how-much-does-executive-coaching-cost-in-india',
  'what-is-the-difference-between-acc-pcc-and-mcc',
  'what-is-the-70-30-rule-in-coaching',
  'how-do-you-measure-the-effectiveness-and-roi-of-coaching',
  'what-is-the-difference-between-coaching-mentoring-consulting-and-training',
];
const EXAMPLES = ['executive coaching cost', 'ACC vs PCC vs MCC', 'the 70/30 rule', 'measuring coaching ROI', '360-degree feedback', 'first-time managers'];

const ALL_ITEMS = FAQ_CATEGORIES.flatMap((c) => c.items.map((it) => ({ ...it, cat: c.id })));
const BY_ID = Object.fromEntries(ALL_ITEMS.map((it) => [it.id, it]));
const VIZ_COUNT = ALL_ITEMS.filter((it) => it.viz).length;

const plain = (it) => [it.q, it.short, it.help, ...it.body.flatMap((b) => (typeof b === 'string' ? [b] : b.bullets || (b.table ? b.table.rows.flat() : [])))].join(' ').toLowerCase();
const SEARCH_TEXT = Object.fromEntries(ALL_ITEMS.map((it) => [it.id, plain(it)]));
const words = (q) => q.toLowerCase().replace(/[^a-z0-9/&+-]+/g, ' ').trim().split(/\s+/).filter(Boolean);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const answerHtml = (it) => [
  `<p>${esc(it.short)}</p>`,
  ...it.body.map((b) => {
    if (typeof b === 'string') return `<p>${esc(b)}</p>`;
    if (b.bullets) return `<ul>${b.bullets.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    if (b.table) return `<ul>${b.table.rows.map((r) => `<li>${esc(r.join(': '))}</li>`).join('')}</ul>`;
    return '';
  }),
].join('');

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Highlight({ text, terms }) {
  if (!terms.length) return text;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).join('|')})`, 'gi');
  return text.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

/* Search placeholder that types out example questions while the box is empty. */
function useTypedPlaceholder(active) {
  const [text, setText] = useState('Search the questions');
  useEffect(() => {
    if (!active || reduced()) return undefined;
    let ex = 0; let i = 0; let dir = 1; let timer;
    const tick = () => {
      const word = EXAMPLES[ex];
      i += dir;
      setText(`Try “${word.slice(0, i)}”`);
      let wait = dir > 0 ? 70 : 30;
      if (dir > 0 && i >= word.length) { dir = -1; wait = 1600; }
      else if (dir < 0 && i <= 0) { dir = 1; ex = (ex + 1) % EXAMPLES.length; wait = 350; }
      timer = setTimeout(tick, wait);
    };
    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, [active]);
  return active && !reduced() ? text : 'Search the questions';
}

function ProgressRing({ done, total }) {
  const r = 15; const C = 2 * Math.PI * r;
  const p = total ? done / total : 0;
  const complete = done >= total;
  return (
    <div className={`faq-ring ${complete ? 'complete' : ''}`} title={`${done} of ${total} answers opened`}>
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r={r} className="track" />
        <circle cx="18" cy="18" r={r} className="bar" style={{ strokeDasharray: C, strokeDashoffset: C * (1 - p) }} />
      </svg>
      <span className="faq-ring-n">{complete ? <Check size={14} aria-hidden="true" /> : done}</span>
      <span className="faq-ring-label"><b>{done}</b> of {total} explored</span>
    </div>
  );
}

function CopyLink({ id }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const url = `${SITE.url}/faq#${id}`;
    try { await navigator.clipboard.writeText(url); } catch { window.prompt('Copy this link', url); return; }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button type="button" className={`faq-copy ${copied ? 'copied' : ''}`} onClick={copy}>
      {copied ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Link copied' : 'Copy link to this answer'}</span>
    </button>
  );
}

function FaqItem({ item, num, open, onToggle, terms }) {
  const panelId = `${item.id}-answer`;
  const skip = REPLACES[item.viz];
  let skipped = false;
  return (
    <article id={item.id} className={`faq-item ${open ? 'open' : ''}`}>
      <h3 className="faq-q">
        <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => onToggle(item.id)}>
          <span className="faq-num" aria-hidden="true">{num}</span>
          <span className="faq-q-text"><Highlight text={item.q} terms={terms} /></span>
          <span className="faq-chev" aria-hidden="true"><ChevronDown /></span>
        </button>
      </h3>
      <div className="faq-panel" id={panelId} role="region" aria-label={item.q} inert={!open}>
        <div className="faq-panel-inner">
          <div className="faq-answer">
            <p className="faq-short"><span className="faq-short-label">In short</span>{item.short}</p>
            {item.viz && <FaqVisual kind={item.viz} item={item} />}
            {item.body.map((b, i) => {
              if (typeof b === 'string') {
                if (skip === 'bullets' && !skipped && /:$/.test(b)) return null; // lead-in to a list the diagram replaces
                return <p key={i}>{b}</p>;
              }
              if (b.bullets) {
                if (skip === 'bullets' && !skipped) { skipped = true; return null; }
                return <ul key={i} className="faq-bullets">{b.bullets.map((x, j) => <li key={x} style={{ '--i': j }}>{x}</li>)}</ul>;
              }
              if (b.table) {
                if (skip === 'table') return null;
                return (
                  <div key={i} className="faq-table-wrap">
                    <table className="faq-table">
                      <thead><tr>{b.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                      <tbody>{b.table.rows.map((r) => <tr key={r[0]}>{r.map((c, k) => (k ? <td key={k}>{c}</td> : <th key={k} scope="row">{c}</th>))}</tr>)}</tbody>
                    </table>
                  </div>
                );
              }
              return null;
            })}
            <aside className="faq-help" aria-label="How Radiant Best helps">
              <p className="faq-help-label"><Sparkles aria-hidden="true" />How <span className="bw">Radiant</span> <span className="bw">Best</span> helps</p>
              <p>{brandify(item.help)}</p>
              <div className="faq-help-actions">
                <Link to="/free-discovery-session" className="text-link">Request a free discovery session <ArrowRight /></Link>
                <CopyLink id={item.id} />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Faq() {
  const { hash } = useLocation();
  const [open, setOpen] = useState(() => new Set());
  const [explored, setExplored] = useState(() => new Set());
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(FAQ_CATEGORIES[0].id);
  const chipsRef = useRef(null);
  const placeholder = useTypedPlaceholder(!query && !focused);

  const terms = useMemo(() => words(query), [query]);
  const visible = useMemo(() => {
    if (!terms.length) return null;
    return new Set(ALL_ITEMS.filter((it) => terms.every((t) => SEARCH_TEXT[it.id].includes(t))).map((it) => it.id));
  }, [terms]);
  const matchCount = visible ? visible.size : FAQ_COUNT;

  const openItem = useCallback((id, { toggle = false } = {}) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (toggle && next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
    setExplored((prev) => {
      if (prev.has(id)) return prev;
      trackEvent('faq_open', { faq_question: BY_ID[id]?.q || id });
      return new Set(prev).add(id);
    });
  }, []);
  const toggle = useCallback((id) => openItem(id, { toggle: true }), [openItem]);

  const jumpTo = (id, { openIt = false } = {}) => {
    if (openIt) openItem(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  };

  // /faq#question-id opens that answer (the app's scroll manager brings it into view).
  useEffect(() => {
    const id = decodeURIComponent((hash || '').slice(1));
    if (BY_ID[id]) openItem(id);
  }, [hash, openItem]);

  // Topic chips follow the section you're reading.
  useEffect(() => {
    if (visible) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.4; // the topic whose section crosses 40% down the screen
      let current = FAQ_CATEGORIES[0].id;
      FAQ_CATEGORIES.forEach((c) => {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= line) current = c.id;
      });
      setActive(current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, [visible]);

  // While searching, bring the top of the results into view if the shorter list left it above the screen.
  useEffect(() => {
    if (!terms.length) return;
    const body = document.querySelector('.faq-body');
    const bar = document.querySelector('.faq-bar');
    if (!body || !bar) return;
    const barBottom = bar.getBoundingClientRect().bottom;
    if (body.getBoundingClientRect().top < barBottom - 4) {
      window.scrollTo({ top: body.getBoundingClientRect().top + window.scrollY - barBottom + 8, behavior: 'instant' });
    }
  }, [terms]);

  // Keep the active chip in view in the horizontally scrolling row (without moving the page).
  useEffect(() => {
    const row = chipsRef.current;
    const chip = row?.querySelector(`[data-cat="${active}"]`);
    if (!row || !chip) return;
    const rowBox = row.getBoundingClientRect();
    const chipBox = chip.getBoundingClientRect();
    const left = row.scrollLeft + (chipBox.left - rowBox.left) - rowBox.width / 2 + chipBox.width / 2;
    row.scrollTo({ left, behavior: reduced() ? 'auto' : 'smooth' });
  }, [active]);

  const shownIds = visible ? [...visible] : ALL_ITEMS.map((it) => it.id);
  const allOpen = shownIds.length > 0 && shownIds.every((id) => open.has(id));
  const toggleAll = () => {
    if (allOpen) setOpen(new Set());
    else shownIds.forEach((id) => openItem(id));
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    name: 'Leadership coaching: frequently asked questions',
    url: `${SITE.url}/faq`,
    mainEntity: ALL_ITEMS.map((it) => ({
      '@type': 'Question',
      name: it.q,
      url: `${SITE.url}/faq#${it.id}`,
      acceptedAnswer: { '@type': 'Answer', text: answerHtml(it) },
    })),
  };

  return (
    <>
      <Seo
        title="Leadership Coaching FAQs"
        description="Answers to the questions leaders, HR and L&D teams ask about leadership coaching: cost, ROI, ICF credentials, choosing a coach and more."
        jsonLd={[faqLd, breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'FAQs', path: '/faq' }])]}
      />

      <header className="page-hero faq-hero">
        <div className="container faq-hero-grid">
          <div>
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span><span aria-hidden="true">/ </span><span aria-current="page">FAQs</span></span>
            </nav>
            <p className="eyebrow">Questions leaders ask</p>
            <h1 className="h-xl">Leadership coaching, <span className="accent-mint">answered</span>.</h1>
            <p className="lead">Clear answers for leaders, founders, HR and L&amp;D teams: what coaching is, what it costs, how to measure it and how to choose the right coach.</p>
            <ul className="faq-stats" aria-label="At a glance">
              <li><b>{FAQ_COUNT}</b> answers</li>
              <li><b>{FAQ_CATEGORIES.length}</b> topics</li>
              <li><b>{VIZ_COUNT}</b> animated guides</li>
            </ul>
            <div className="faq-popular">
              <p>Most asked</p>
              <ul>
                {POPULAR.map((id, i) => (
                  <li key={id} style={{ '--i': i }}>
                    <a href={`#${id}`} onClick={(e) => { e.preventDefault(); setQuery(''); jumpTo(id, { openIt: true }); }}>{BY_ID[id].q}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="faq-orbit" aria-hidden="true">
            <span className="ring r1" /><span className="ring r2" /><span className="ring r3" />
            <span className="core">?</span>
            {['Cost', 'ROI', 'PCC', '360°', '70/30', 'Trust'].map((w, i) => <span key={w} className="sat" style={{ '--i': i }}>{w}</span>)}
          </div>
        </div>
      </header>

      <div className="faq-bar">
        <div className="container faq-bar-inner">
          <label className="faq-search">
            <Search aria-hidden="true" />
            <span className="visually-hidden">Search the questions</span>
            <input
              type="search" value={query} placeholder={placeholder} autoComplete="off" enterKeyHint="search"
              onChange={(e) => setQuery(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
            />
            {query && <button type="button" className="faq-clear" aria-label="Clear search" onClick={() => setQuery('')}><X /></button>}
          </label>
          <nav className="faq-chips" aria-label="FAQ topics" ref={chipsRef}>
            {FAQ_CATEGORIES.map((c) => {
              const Ic = CAT_ICONS[c.icon] || Compass;
              const n = visible ? c.items.filter((it) => visible.has(it.id)).length : c.items.length;
              const isActive = !visible && active === c.id;
              return (
                <button
                  key={c.id} type="button" data-cat={c.id} className={`faq-chip ${isActive ? 'active' : ''}`}
                  disabled={visible && !n} aria-current={isActive ? 'true' : undefined}
                  onClick={() => { setActive(c.id); jumpTo(c.id); }}
                >
                  {isActive && <motion.span layoutId="faq-chip-pill" className="faq-chip-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                  <Ic aria-hidden="true" />
                  <span>{c.label}</span>
                  <em>{n}</em>
                </button>
              );
            })}
          </nav>
          <div className="faq-bar-end">
            <ProgressRing done={explored.size} total={FAQ_COUNT} />
            <button type="button" className="faq-toggle-all" onClick={toggleAll} disabled={!shownIds.length}>
              {allOpen ? <ChevronsDownUp aria-hidden="true" /> : <ChevronsUpDown aria-hidden="true" />}
              <span>{allOpen ? 'Collapse all' : 'Expand all'}</span>
            </button>
          </div>
        </div>
      </div>

      <section className="section faq-body" aria-label="Frequently asked questions">
        <div className="container faq-container">
          <p className="faq-result" aria-live="polite">
            {visible ? (matchCount ? <>Showing <b>{matchCount}</b> {matchCount === 1 ? 'answer' : 'answers'} for “{query.trim()}”</> : null) : null}
          </p>

          {visible && !matchCount && (
            <div className="faq-empty card">
              <Search aria-hidden="true" />
              <h2 className="h-md">No answers match “{query.trim()}” yet</h2>
              <p>Ask Rohini directly. Every question helps us improve this page.</p>
              <div className="faq-empty-actions">
                <button type="button" className="btn btn-outline-mint btn-sm" onClick={() => setQuery('')}>Show all questions</button>
                <Link to="/inquiry" className="btn btn-discovery btn-sm">Ask your question</Link>
              </div>
            </div>
          )}

          {FAQ_CATEGORIES.map((c, ci) => {
            const items = visible ? c.items.filter((it) => visible.has(it.id)) : c.items;
            if (!items.length) return null;
            const Ic = CAT_ICONS[c.icon] || Compass;
            return (
              <section key={c.id} id={c.id} className="faq-cat" aria-labelledby={`${c.id}-h`}>
                <Reveal className="faq-cat-head">
                  <span className="faq-cat-icon"><Ic aria-hidden="true" /></span>
                  <div>
                    <p className="faq-cat-kicker">Topic {String(ci + 1).padStart(2, '0')} · {c.items.length} questions</p>
                    <h2 id={`${c.id}-h`} className="h-lg">{c.title}</h2>
                    {!visible && <p className="faq-cat-intro">{c.intro}</p>}
                  </div>
                </Reveal>
                <div className="faq-list">
                  {items.map((it) => (
                    <FaqItem
                      key={it.id} item={it} open={open.has(it.id)} onToggle={toggle} terms={terms}
                      num={`${ci + 1}.${c.items.indexOf(it) + 1}`}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      <CtaBand
        title="Still have a question about coaching?"
        text="Ask Rohini directly in a free, no-obligation discovery session. You’ll leave with clarity on your goals and whether coaching is right for you."
      />
    </>
  );
}
