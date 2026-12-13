import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV } from '../data/nav.js';
import { COACH } from '../data/content.js';

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Radiant Best home">
      <img src="/images/monogram-light.png" alt="" width="40" height="40" />
      <span className="brand-text">
        <span className="brand-name">Radiant <b>Best</b></span>
        <span className="brand-tag">Leadership Coaching</span>
      </span>
    </Link>
  );
}

export function PanelNav({ onNavigate, labelKey = 'label' }) {
  return (
    <ul className="panel-nav">
      {NAV.map(({ to, label, panelLabel, icon: I, isNew }) => (
        <li key={to}>
          <NavLink to={to} end={to === '/'} onClick={onNavigate} className={({ isActive }) => (isActive ? 'active' : '')}>
            <I aria-hidden="true" />
            <span>{labelKey === 'panelLabel' ? panelLabel || label : label}</span>
            {isNew && <span className="badge-new">New</span>}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [mounted, setMounted] = useState(false); // the drawer portal needs document.body (absent while prerendering)
  const { pathname } = useLocation();
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setDrawer(false), [pathname]);
  useEffect(() => {
    if (!drawer) return;
    const onKey = (e) => e.key === 'Escape' && setDrawer(false);
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.documentElement.style.overflow = ''; };
  }, [drawer]);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-inner">
        <Brand />
        <nav className="main-nav" aria-label="Main">
          <ul>
            {NAV.filter((n) => n.to !== '/').map(({ to, label, isNew }) => (
              <li key={to}>
                <NavLink to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
                  {label}{isNew && <span className="badge-new">New</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header-actions">
          <Link to="/free-discovery-session" className="btn btn-discovery">
            <span className="discovery-full">Request Free Discovery Session</span>
            <span className="discovery-short">Free Discovery</span>
          </Link>
          <button type="button" className="menu-toggle" aria-label="Open menu" aria-expanded={drawer} aria-controls="mobile-drawer" onClick={() => setDrawer(true)}>
            <Menu />
          </button>
        </div>
      </div>

      {/* Portalled to <body>: the header's backdrop-filter makes it the containing block for
          position:fixed children, which squashed the drawer into the 64px header bar on phones. */}
      {mounted && createPortal(<AnimatePresence>
        {drawer && (
          <>
            <motion.div className="drawer-backdrop" onClick={() => setDrawer(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.aside
              id="mobile-drawer" className="drawer" role="dialog" aria-modal="true" aria-label="Site navigation"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="drawer-top">
                <Brand />
                <button type="button" className="menu-toggle" style={{ display: 'grid' }} aria-label="Close menu" onClick={() => setDrawer(false)}><X /></button>
              </div>
              <PanelNav labelKey="panelLabel" onNavigate={() => setDrawer(false)} />
              <Link to="/free-discovery-session" className="btn btn-discovery btn-block" style={{ marginTop: 22 }}>Request Free Discovery Session</Link>
              <div className="panel-profile">
                <img src={COACH.portrait} alt="" />
                <div><strong>{COACH.name}</strong><span>Lead Coach · ICF PCC</span></div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>, document.body)}
    </header>
  );
}
