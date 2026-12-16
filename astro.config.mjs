// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Hosted on GitHub Pages as a "project site":
//   https://lhtests.github.io/lynda-learns/
// If you later add a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://lhtests.github.io',
  base: '/lynda-learns',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});
