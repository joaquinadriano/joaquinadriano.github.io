import type { APIRoute } from 'astro';
import { site } from '../site.config';

export const GET: APIRoute = () =>
  Response.json({
    name: site.title,
    short_name: site.title,
    description: site.tagline,
    start_url: '/',
    display: 'browser',
    background_color: '#1a1d23',
    theme_color: site.accent.dark,
    icons: [
      { src: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/favicon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  });
