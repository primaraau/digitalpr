// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Type: Urbane throughout (licensed for web, Robert 14 Dec 2026).
// digitalpr.com.au: one page and the privacy policy, static HTML, served by Netlify.
// The canonical host stays www.digitalpr.com.au, as it was on Webflow, so rankings carry over.
export default defineConfig({
  site: 'https://www.digitalpr.com.au',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Urbane',
      cssVariable: '--font-urbane',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/Urbane-Light.woff2'], weight: '300 400', style: 'normal', display: 'swap' },
          { src: ['./src/assets/fonts/Urbane-Medium.woff2'], weight: 500, style: 'normal', display: 'swap' },
          { src: ['./src/assets/fonts/Urbane-Demi-Bold.woff2'], weight: 600, style: 'normal', display: 'swap' },
          { src: ['./src/assets/fonts/Urbane-Bold.woff2'], weight: 700, style: 'normal', display: 'swap' },
          { src: ['./src/assets/fonts/Urbane-Heavy.woff2'], weight: 800, style: 'normal', display: 'swap' },
        ],
      },
    },
  ],
});
