import { useEffect, useRef } from 'react';
import { ADSENSE } from '../config.js';

/**
 * Google AdSense unit. Renders nothing until ADSENSE.client and the slot id are set in src/config.js
 * (and the AdSense script tag in index.html is uncommented), so the site never shows empty ad boxes.
 */
export default function AdSlot({ slot = 'inArticle', format = 'fluid', layout = 'in-article' }) {
  const ref = useRef(null);
  const id = ADSENSE.slots[slot];
  useEffect(() => {
    if (!ADSENSE.client || !id) return;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch { /* blocked */ }
  }, [id]);
  if (!ADSENSE.client || !id) return null;
  return (
    <div className="ad-slot" aria-label="Advertisement">
      <div className="ad-label">Advertisement</div>
      <ins ref={ref} className="adsbygoogle" style={{ display: 'block', textAlign: 'center' }}
        data-ad-client={ADSENSE.client} data-ad-slot={id} data-ad-format={format} data-ad-layout={layout} data-full-width-responsive="true" />
    </div>
  );
}
