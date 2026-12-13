import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import vue from '@vitejs/plugin-vue';

// React drives the site (routing, pages, layout); Vue powers interactive widgets
// (inquiry / discovery forms and the socials grid), mounted inside React via <VueIsland>.
export default defineConfig({
  plugins: [
    react({ include: /\.(jsx|js)$/ }),
    vue({ include: /\.vue$/ }),
  ],
  define: {
    __VUE_OPTIONS_API__: false,
    __VUE_PROD_DEVTOOLS__: false,
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
  },
  build: {
    target: ['es2020', 'safari14'],
    cssTarget: ['chrome90', 'safari14'],
    chunkSizeWarningLimit: 700, // core = React + Vue + router + motion; every page is its own lazy chunk
  },
  server: { port: 5173 },
});
