import type { APIRoute } from 'astro';
import { site } from '../site.config';

// Generated so the sitemap URL always matches `site.url`.
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site.url)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
