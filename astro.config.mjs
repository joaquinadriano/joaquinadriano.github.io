// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import expressiveCode from 'astro-expressive-code';
import tailwindcss from '@tailwindcss/vite';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeTaskListLabels from './src/lib/rehype-task-list-labels.mjs';
import { site } from './src/site.config.ts';

// https://astro.build/config
export default defineConfig({
  site: site.url,
  output: 'static',
  trailingSlash: 'ignore',

  markdown: {
    // Astro 7 defaults to the Sätteri processor; rehype plugins (and Expressive Code)
    // need the unified/remark pipeline.
    processor: unified({
      rehypePlugins: [
        rehypeSlug,
        rehypeTaskListLabels,
        [
          rehypeAutolinkHeadings,
          {
            behavior: 'append',
            properties: {
              className: ['heading-anchor'],
              ariaHidden: 'true',
              tabIndex: -1,
              dataPagefindIgnore: '',
            },
            // Glyph comes from CSS so it doesn't leak into heading text (TOC, search, RSS).
            content: [],
          },
        ],
      ],
    }),
  },

  integrations: [
    // Must come before mdx() so it can process code blocks inside MDX.
    expressiveCode({
      themes: ['github-light', 'github-dark'],
      // Theme follows the `.dark` class set by our inline head script, not the OS media query.
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => (theme.type === 'dark' ? '.dark' : false),
      styleOverrides: {
        codeFontFamily: "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace",
        codeFontSize: '0.875rem',
        uiFontFamily: "'Inter Variable', ui-sans-serif, system-ui, sans-serif",
        borderRadius: '0.375rem',
        frames: { shadowColor: 'transparent' },
      },
      defaultProps: { wrap: false },
    }),
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
