import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Canonical origin. SITE_URL wins when set; on Vercel, use the project's
// production domain automatically so canonicals never point at a placeholder.
// Keep trailingSlash: 'always' so canonicals, internal links, and the sitemap agree.
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site =
  process.env.SITE_URL ??
  (vercelProductionUrl ? `https://${vercelProductionUrl}` : 'https://empyreanclub.com');

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'vesper',
    },
  },
  build: {
    format: 'directory',
  },
  devToolbar: {
    enabled: false,
  },
});
