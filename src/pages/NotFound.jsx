import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <Seo title="Page not found" noindex />
      <div className="container narrow">
        <p className="eyebrow" style={{ justifyContent: 'center' }}>404</p>
        <h1 className="h-xl">We couldn’t find that page.</h1>
        <p className="lead">It may have moved, or the link may have a typo.</p>
        <div className="cta-pair" style={{ justifyContent: 'center', marginTop: 24 }}>
          <Link to="/" className="btn btn-mint">Go home</Link>
          <Link to="/services" className="btn btn-ghost">See our services</Link>
        </div>
      </div>
    </section>
  );
}
