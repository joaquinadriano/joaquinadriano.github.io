/**
 * Every personal setting for the site lives here. Components read from this
 * object — nothing personal should be hardcoded anywhere else.
 */

export interface SocialLink {
  label: string;
  href: string;
  /** Key into the icon set in `src/components/Icon.astro`. */
  icon: 'github' | 'linkedin' | 'mail' | 'x' | 'bluesky' | 'rss';
}

export interface NavLink {
  label: string;
  href: string;
}

export const site = {
  /** Shown in the header, <title> template, RSS and OG images. */
  title: 'joaquinadriano.dev', // [[placeholder]] — pick a final name/domain
  /** One-liner used as the default meta description and home intro. */
  tagline: 'Notes on cloud, data, and the side projects in between.', // [[placeholder]]
  /** Production origin, no trailing slash. Used for canonical URLs, RSS, sitemap, OG. */
  url: 'https://joaquinadriano.pages.dev', // [[placeholder]] — your Cloudflare Pages URL or custom domain
  lang: 'en',
  locale: 'en_US',

  author: {
    name: 'Joaquin Adriano',
    /** Short bio used on the home page and in JSON-LD. */
    bio: 'I write about cloud infrastructure, data, and the side projects I build to learn how things work.',
    email: 'joaquinmigueladriano@gmail.com',
  },

  /**
   * Accent color — the single place to rebrand. Two shades so both themes
   * keep WCAG AA contrast on text. Also used in generated OG images.
   */
  accent: {
    light: '#002fa7', // International Klein Blue — 10.4:1 on the light background
    dark: '#7b93ff', // lifted Klein Blue — 6:1 on the dark background
  },

  nav: [
    { label: 'Blog', href: '/blog' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
  ] satisfies NavLink[],

  socials: [
    { label: 'GitHub', href: 'https://github.com/joaquinadriano', icon: 'github' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/joaquinadriano', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:joaquinmigueladriano@gmail.com', icon: 'mail' },
    // { label: 'Bluesky', href: 'https://bsky.app/profile/[[handle]]', icon: 'bluesky' },
  ] satisfies SocialLink[],

  postsPerPage: 10,
  homeLatestPosts: 5,

  /**
   * Comments via Giscus (GitHub Discussions). Get the IDs from https://giscus.app.
   * Comments only render when `enabled` is true AND the IDs are filled in.
   */
  giscus: {
    enabled: false,
    repo: 'joaquinadriano/blog', // [[placeholder]]
    repoId: '', // [[placeholder]]
    category: 'Comments',
    categoryId: '', // [[placeholder]]
    mapping: 'pathname',
    reactionsEnabled: true,
    lang: 'en',
  },
} as const;

export type SiteConfig = typeof site;
