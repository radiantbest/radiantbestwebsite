import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Video } from 'lucide-react';
import { SITE, SOCIAL } from '../config.js';
import { SERVICES } from '../data/services.js';
import { BrandIcon } from './BrandIcons.jsx';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/images/logo-light.png" alt="Radiant Best" width="120" height="92" loading="lazy" />
          <p style={{ maxWidth: 340 }}>Leadership coaching for high-potential individuals, leaders and entrepreneurs. In person in Mumbai, and by video conferencing worldwide.</p>
          <div className="footer-social" aria-label="Social media">
            {[['whatsapp', 'WhatsApp'], ['instagram', 'Instagram'], ['linkedin', 'LinkedIn'], ['youtube', 'YouTube']].filter(([k]) => SOCIAL[k]).map(([k, label]) => (
              <a key={k} href={SOCIAL[k]} target="_blank" rel="noopener noreferrer" aria-label={label}><BrandIcon name={k} /></a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="footer-h">Services</h2>
          <ul>
            {SERVICES.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="footer-h">Explore</h2>
          <ul>
            <li><Link to="/about">About the Coach</Link></li>
            <li><Link to="/what-sets-us-apart">What Sets Us Apart</Link></li>
            <li><Link to="/ai-smart-coaching">AI Smart Coaching</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
            <li><Link to="/blog">Blog: Coaching Nuggets</Link></li>
            <li><Link to="/faq">FAQs</Link></li>
            <li><Link to="/socials">Socials</Link></li>
            <li><Link to="/inquiry">Inquiry</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer-h">Get in touch</h2>
          <div className="footer-contact">
            <a href={`tel:${SITE.phoneE164}`}><Phone aria-hidden="true" />{SITE.phoneDisplay}</a>
            <a href={`mailto:${SITE.email}`}><Mail aria-hidden="true" />{SITE.email}</a>
            <span style={{ display: 'inline-flex', gap: 10, alignItems: 'center' }}><MapPin size={17} color="var(--mint)" aria-hidden="true" />In person: Mumbai, India</span>
            <span style={{ display: 'inline-flex', gap: 10, alignItems: 'center' }}><Video size={17} color="var(--mint)" aria-hidden="true" />Online: worldwide</span>
          </div>
          <Link to="/free-discovery-session" className="btn btn-discovery btn-sm" style={{ marginTop: 20 }}>Request Free Discovery Session</Link>
        </div>
      </div>
      <div className="container">
        <div className="footer-bottom">
          <span>© {year} <span className="bw">Radiant</span> <span className="bw">Best</span>. All rights reserved.</span>
          <nav aria-label="Legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
            <a href="/sitemap.xml">Sitemap</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
