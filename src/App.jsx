import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { InquiryProvider } from './components/InquiryContext.jsx';
import { trackPageView } from './lib/tracking.js';
import Home from './pages/Home.jsx';

// Each page is its own route (no single-scroll site) and its own code-split chunk.
const About = lazy(() => import('./pages/About.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const ServicePage = lazy(() => import('./pages/ServicePage.jsx'));
const WhatSetsUsApart = lazy(() => import('./pages/WhatSetsUsApart.jsx'));
const AiSmartCoaching = lazy(() => import('./pages/AiSmartCoaching.jsx'));
const Testimonials = lazy(() => import('./pages/Testimonials.jsx'));
const Blog = lazy(() => import('./pages/Blog.jsx'));
const BlogPost = lazy(() => import('./pages/BlogPost.jsx'));
const Faq = lazy(() => import('./pages/Faq.jsx'));
const Socials = lazy(() => import('./pages/Socials.jsx'));
const Inquiry = lazy(() => import('./pages/Inquiry.jsx'));
const Discovery = lazy(() => import('./pages/Discovery.jsx'));
const Legal = lazy(() => import('./pages/Legal.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));
const ThankYou = lazy(() => import('./pages/ThankYou.jsx'));
const LandingPage = lazy(() => import('./pages/LandingPage.jsx'));

function ScrollManager() {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // wait for lazy page to render, then scroll to the anchor
      let tries = 0;
      const find = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else if (tries++ < 20) setTimeout(find, 60);
      };
      find();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  useEffect(() => { trackPageView(); }, [pathname, search]);
  return null;
}

function PageFallback() {
  return <div style={{ minHeight: '70vh' }} aria-busy="true" />;
}

export default function App() {
  return (
    <InquiryProvider>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollManager />
      <Header />
      <main id="main">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/what-sets-us-apart" element={<WhatSetsUsApart />} />
            <Route path="/ai-smart-coaching" element={<AiSmartCoaching />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/socials" element={<Socials />} />
            <Route path="/inquiry" element={<Inquiry />} />
            <Route path="/free-discovery-session" element={<Discovery />} />
            <Route path="/lp/leadership-coaching" element={<LandingPage />} />
            <Route path="/thank-you/inquiry" element={<ThankYou kind="inquiry" />} />
            <Route path="/thank-you/discovery-session" element={<ThankYou kind="discovery" />} />
            <Route path="/privacy-policy" element={<Legal kind="privacy" />} />
            <Route path="/terms" element={<Legal kind="terms" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </InquiryProvider>
  );
}
