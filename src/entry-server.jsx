// Build-time renderer: scripts/prerender.mjs calls render(url) for every route and writes the HTML
// to dist/, so search engines and the AdSense crawler get each page's full content and metadata
// without running JavaScript.
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import { POSTS } from './data/blog.js';
import { SERVICES } from './data/services.js';

export { POSTS, SERVICES };

export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    // Never split large sections out behind a client-side swap script: crawlers should get the page
    // body inline, in reading order.
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER },
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}
