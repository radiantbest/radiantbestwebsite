import { createContext, lazy, Suspense, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { POPUP } from '../config.js';

// Loaded on demand (see PopupForm.jsx). loadPopupForm() is also called when the page goes idle,
// so the form is already there by the time the pop-up opens.
const loadPopupForm = () => import('./PopupForm.jsx');
const PopupForm = lazy(loadPopupForm);

const Ctx = createContext({ open: () => {}, close: () => {} });
export const useInquiry = () => useContext(Ctx);

const SUBMITTED_KEY = 'rb_inquiry_submitted_at';
const ENTRY_KEY = 'rb_popup_entry_shown';
const BOTTOM_KEY = 'rb_popup_bottom_pages';

const ss = {
  get: (k) => { try { return sessionStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* private mode */ } },
};
function recentlySubmitted() {
  try {
    const t = Number(localStorage.getItem(SUBMITTED_KEY));
    return t && Date.now() - t < POPUP.afterSubmitDays * 864e5;
  } catch { return false; }
}

/* ---- Pop-up motion: a calm "bloom" rather than a jump ----
   The page dims slowly, two soft rings ripple out from the centre, the card unfolds from a
   small pill into the full panel, then its contents drift up one line at a time. */
const SOFT = [0.16, 1, 0.3, 1];
const ROOT = { hidden: {}, show: {}, exit: {} };
const FADE = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};
const BACKDROP = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: 'easeOut' } },
  exit: { opacity: 0, transition: { duration: 0.55, delay: 0.1, ease: 'easeInOut' } },
};
const RIPPLE = {
  hidden: { scale: 0.2, opacity: 0 },
  show: (i) => ({
    scale: [0.2, 1.7], opacity: [0, 0.5, 0],
    transition: { duration: 2, delay: 0.1 + i * 0.4, ease: 'easeOut', times: [0, 0.3, 1] },
  }),
  exit: { opacity: 0, transition: { duration: 0.2 } },
};
const CARD = {
  hidden: { opacity: 0, y: 26, clipPath: 'inset(40% 24% 40% 24% round 999px)' },
  show: {
    opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 26px)',
    transitionEnd: { clipPath: 'none' }, // un-clip afterwards so the shadow and focus rings show
    transition: {
      // Ease-in-out with a long, soft landing: starts gently instead of snapping open.
      delay: 0.2, duration: 1.25, ease: [0.5, 0, 0.15, 1], opacity: { duration: 0.6, delay: 0.2, ease: 'easeOut' },
      delayChildren: 0.8, staggerChildren: 0.08,
    },
  },
  exit: { opacity: 0, y: 18, scale: 0.97, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } },
};
const ITEM = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: SOFT } },
};
const KEN_BURNS = {
  hidden: { scale: 1.16 },
  show: { scale: 1, transition: { duration: 2.6, ease: SOFT } },
};

// No automatic pop-ups on pages that already show a form, or on legal pages.
const NO_AUTO = ['/inquiry', '/free-discovery-session', '/lp/leadership-coaching', '/thank-you/inquiry', '/thank-you/discovery-session', '/privacy-policy', '/terms'];

export function InquiryProvider({ children }) {
  const [isOpen, setOpen] = useState(false);
  const [source, setSource] = useState('');
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const lastFocus = useRef(null);
  const reduce = useReducedMotion();

  // Warm the cache for the pop-up's photo so it is ready before the card unfolds.
  // Also fetch the form's code once the page is idle, well before the entry pop-up timer fires.
  useEffect(() => {
    const warm = () => { const img = new Image(); img.src = '/images/coach-stage.jpg'; loadPopupForm(); };
    if ('requestIdleCallback' in window) { const id = requestIdleCallback(warm, { timeout: 4000 }); return () => cancelIdleCallback(id); }
    const t = setTimeout(warm, 2500); return () => clearTimeout(t);
  }, []);

  const open = useCallback((src = 'button') => {
    lastFocus.current = document.activeElement;
    setSource(src);
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  // 1) Pop-up shortly after a visitor enters the site (once per visit).
  useEffect(() => {
    if (ss.get(ENTRY_KEY) || recentlySubmitted()) return;
    // Google treats a full-screen pop-up soon after arriving on a phone as an "intrusive interstitial"
    // (a mobile ranking signal), so the timed entry pop-up is desktop/tablet only by default.
    if (!POPUP.entryOnPhones && window.matchMedia('(max-width: 767px)').matches) return;
    const t = setTimeout(() => {
      if (NO_AUTO.includes(window.location.pathname) || recentlySubmitted()) return;
      ss.set(ENTRY_KEY, '1');
      open('entry');
    }, POPUP.entryDelayMs);
    return () => clearTimeout(t);
  }, [open]);

  // 2) Pop-up when the visitor reaches the bottom of any page (once per page per visit).
  useEffect(() => {
    if (NO_AUTO.includes(pathname)) return;
    let fired = false;
    let timer;
    const onScroll = () => {
      if (fired || isOpen) return;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable < 400) return; // very short pages: don't nag
      if (window.scrollY >= scrollable - 4) {
        const seen = JSON.parse(ss.get(BOTTOM_KEY) || '[]');
        if (seen.includes(pathname) || recentlySubmitted()) { fired = true; return; }
        fired = true;
        ss.set(BOTTOM_KEY, JSON.stringify([...seen, pathname]));
        // A short pause so the visitor can settle on the footer before the card blooms in.
        timer = setTimeout(() => open('page-bottom'), POPUP.bottomDelayMs);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(timer); };
  }, [pathname, isOpen, open]);

  // Close on route change; lock body scroll and support Escape while open.
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); html.style.overflow = prev; };
  }, [isOpen, close]);

  const onSubmitted = useCallback(() => {
    try { localStorage.setItem(SUBMITTED_KEY, String(Date.now())); } catch { /* ignore */ }
  }, []);

  return (
    <Ctx.Provider value={{ open, close }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div className="modal-root" initial="hidden" animate="show" exit="exit" variants={ROOT}>
            <motion.div className="modal-backdrop" onClick={close} variants={reduce ? FADE : BACKDROP} />
            {!reduce && (
              <div className="modal-aura" aria-hidden="true">
                <motion.span variants={RIPPLE} custom={0} />
                <motion.span variants={RIPPLE} custom={1} />
              </div>
            )}
            <motion.div
              className="modal" role="dialog" aria-modal="true" aria-labelledby="popup-title"
              variants={reduce ? FADE : CARD}
            >
              <motion.button type="button" className="modal-close" aria-label="Close inquiry form" onClick={close} autoFocus variants={reduce ? undefined : ITEM}><X size={20} /></motion.button>
              <div className="modal-form">
                <motion.p className="eyebrow magenta" variants={reduce ? undefined : ITEM}>Let’s talk</motion.p>
                <motion.h2 id="popup-title" className="rb-heading" style={{ fontSize: 'clamp(26px,3vw,36px)' }} variants={reduce ? undefined : ITEM}>Let’s work <span className="accent-gold">together</span>.</motion.h2>
                <motion.p className="muted" style={{ marginBottom: 20 }} variants={reduce ? undefined : ITEM}>Share a few details and we’ll reach out within one working day.</motion.p>
                <motion.div variants={reduce ? undefined : ITEM}>
                  <Suspense fallback={<div style={{ minHeight: 420 }} aria-busy="true" />}>
                    <PopupForm variant="inquiry" compact source={`popup:${source}:${pathname}`} onSubmitted={onSubmitted} onNavigate={(p) => { close(); navigate(p); }} />
                  </Suspense>
                </motion.div>
              </div>
              <aside className="modal-aside" aria-hidden="true">
                <motion.img src="/images/coach-stage.jpg" alt="" variants={reduce ? undefined : KEN_BURNS} />
                <motion.div className="overlay" variants={reduce ? undefined : ITEM}><p>“I can help you make the innermost shift to become your <span className="bw">Radiant Best</span>.”<br /><small className="muted" style={{ fontFamily: 'var(--font-sans)', fontSize: 14 }}>Rohini Basangar, Lead Coach</small></p></motion.div>
              </aside>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
