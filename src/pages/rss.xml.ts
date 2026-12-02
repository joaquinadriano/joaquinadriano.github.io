import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { render } from 'astro:content';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
import { getContainerRenderer as mdxRenderer } from '@astrojs/mdx/container-renderer';
import { mdxComponents } from '../components/mdx';
import { getPublishedPosts, postUrl } from '../lib/posts';
import { site } from '../site.config';

/** Make root-relative URLs absolute and drop scripts/styles so feed readers get clean HTML. */
function cleanHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<link[^>]*>/gi, '')
    .replace(/(\s(?:href|src|srcset)=")\/(?!\/)/g, `$1${site.url}/`)
    .replace(/(,\s*)\/(?!\/)(?=[^\s"]+\s+\d+w)/g, `$1${site.url}/`);
}

export const GET: APIRoute = async () => {
  const posts = (await getPublishedPosts()).filter((p) => !p.data.draft);
  const container = await AstroContainer.create({
    renderers: await loadRenderers([mdxRenderer()]),
  });

  const items = await Promise.all(
    posts.map(async (post) => {
      const { Content } = await render(post);
      const html = await container.renderToString(Content, {
        props: { components: mdxComponents },
      });
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.pubDate,
        link: postUrl(post),
        categories: post.data.tags,
        content: cleanHtml(html),
      };
    }),
  );

  return rss({
    title: site.title,
    description: site.tagline,
    site: site.url,
    items,
    customData: `<language>${site.lang}</language>`,
    trailingSlash: true,
  });
};
