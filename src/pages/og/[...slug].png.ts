import type { APIRoute, GetStaticPaths } from 'astro';
import { renderOgImage, type OgOptions } from '../../lib/og';
import { formatDate, getPublishedPosts } from '../../lib/posts';
import { site } from '../../site.config';

// One image per post at /og/<post-id>.png, plus /og/default.png for every other page.
export const getStaticPaths = (async () => {
  const posts = await getPublishedPosts();
  return [
    { params: { slug: 'default' }, props: { title: site.tagline } satisfies OgOptions },
    ...posts.map((post) => ({
      params: { slug: post.id },
      props: {
        title: post.data.title,
        eyebrow: formatDate(post.data.pubDate),
        tags: post.data.tags,
      } satisfies OgOptions,
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute<OgOptions> = async ({ props }) => {
  const png = await renderOgImage(props);
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
};
