import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://veselytomas.com',
  output: 'static',
  // Only the checked-in social wordmark is rasterized. No remote image sources.
  image: { dangerouslyProcessSVG: true },
  build: { inlineStylesheets: 'never' },
});
