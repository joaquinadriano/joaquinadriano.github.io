import { getCollection, type CollectionEntry } from 'astro:content';
import readingTime from 'reading-time';
import { slugify } from './slugify';

export type Post = CollectionEntry<'blog'>;

/** Drafts are visible in `astro dev` and excluded from production builds. */
export const showDrafts = import.meta.env.DEV;

const byDateDesc = (a: Post, b: Post) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

/** All posts that should exist in this build, newest first. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => showDrafts || !data.draft);
  return posts.sort(byDateDesc);
}

/** e.g. "6 min read" — computed from the raw Markdown body. */
export function getReadingTime(post: Post): string {
  return readingTime(post.body ?? '').text;
}

export function postUrl(post: Post): string {
  return `/blog/${post.id}/`;
}

export function tagUrl(tag: string): string {
  return `/tags/${slugify(tag)}/`;
}

export function seriesUrl(series: string): string {
  return `/series/${slugify(series)}/`;
}

/** Map of tag slug → { label, posts }. */
export function groupByTag(posts: Post[]) {
  const tags = new Map<string, { label: string; posts: Post[] }>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      const slug = slugify(tag);
      const entry = tags.get(slug) ?? { label: tag, posts: [] };
      entry.posts.push(post);
      tags.set(slug, entry);
    }
  }
  return tags;
}

/** Map of series slug → { label, posts (oldest first) }. */
export function groupBySeries(posts: Post[]) {
  const series = new Map<string, { label: string; posts: Post[] }>();
  for (const post of posts) {
    if (!post.data.series) continue;
    const slug = slugify(post.data.series);
    const entry = series.get(slug) ?? { label: post.data.series, posts: [] };
    entry.posts.push(post);
    series.set(slug, entry);
  }
  for (const entry of series.values()) entry.posts.sort((a, b) => -byDateDesc(a, b));
  return series;
}

/** Group posts by publication year, preserving order. */
export function groupByYear(posts: Post[]): [number, Post[]][] {
  const years = new Map<number, Post[]>();
  for (const post of posts) {
    const year = post.data.pubDate.getFullYear();
    years.set(year, [...(years.get(year) ?? []), post]);
  }
  return [...years.entries()];
}

/** Up to `limit` posts ranked by number of shared tags, then recency. */
export function getRelatedPosts(post: Post, all: Post[], limit = 3): Post[] {
  const tags = new Set(post.data.tags.map(slugify));
  return all
    .filter((p) => p.id !== post.id)
    .map((p) => ({ p, score: p.data.tags.filter((t) => tags.has(slugify(t))).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || byDateDesc(a.p, b.p))
    .slice(0, limit)
    .map(({ p }) => p);
}

/** Neighbours in the chronological list (`all` is newest first). */
export function getPrevNext(post: Post, all: Post[]) {
  const i = all.findIndex((p) => p.id === post.id);
  return {
    newer: i > 0 ? all[i - 1] : undefined,
    older: i >= 0 && i < all.length - 1 ? all[i + 1] : undefined,
  };
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
