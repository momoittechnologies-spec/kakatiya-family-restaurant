import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const rawSiteUrl =
  process.env.SITE_URL ||
  process.env.PUBLIC_SITE_URL ||
  process.env.CF_PAGES_URL ||
  'https://kakatiya-family-restaurant.momoit-technologies.workers.dev';

const siteUrl = rawSiteUrl.startsWith('http') ? rawSiteUrl : `https://${rawSiteUrl}`;
const isPreviewBuild =
  process.env.PUBLIC_IS_PREVIEW === 'true' ||
  (Boolean(process.env.CF_PAGES_BRANCH) && process.env.CF_PAGES_BRANCH !== 'main');

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'always',
  integrations: isPreviewBuild ? [] : [sitemap()],
  image: {
    domains: [],
  },
});
