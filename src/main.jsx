import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/figtree';
import './styles/base.css';
import './styles/components.css';
import './styles/pages.css';
import './styles/infographics.css';
import './styles/faq.css';
import App from './App.jsx';
import { initTracking } from './lib/tracking.js';

initTracking(); // campaign capture + Google tag (only when ids are set in src/config.js)

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const root = document.getElementById('root');
if (root.firstElementChild) {
  // The build prerendered this page to static HTML (scripts/prerender.mjs): take it over in place.
  // Its <head> tags are dropped first; React adds the same ones back as it renders.
  document.querySelectorAll('head [data-prerendered]').forEach((el) => el.remove());
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app); // dev server
}
