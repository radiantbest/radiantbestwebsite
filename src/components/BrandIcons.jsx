import { BRAND_PATHS } from '../data/brands.js';

export function BrandIcon({ name, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d={BRAND_PATHS[name]} />
    </svg>
  );
}
