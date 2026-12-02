import { site } from '../site.config';

/** Resolve a site-relative path against the production origin. */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString();
}
