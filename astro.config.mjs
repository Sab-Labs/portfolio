// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // One small page: CSS in the HTML saves a blocking request.
  build: { inlineStylesheets: 'always' },
  vite: {
    // Keep font subsets as files, so browsers only fetch the ones they need.
    build: { assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined) },
  },
});
