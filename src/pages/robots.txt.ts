import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const isPreview =
    import.meta.env.PUBLIC_IS_PREVIEW === 'true' ||
    (Boolean(process.env.CF_PAGES_BRANCH) && process.env.CF_PAGES_BRANCH !== 'main');

  if (isPreview) {
    return new Response('User-agent: *\nDisallow: /\n', {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const origin = site?.toString().replace(/\/$/, '') || 'https://kakatiya-family-restaurant.pages.dev';
  return new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap-index.xml\n`,
    {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    }
  );
};
