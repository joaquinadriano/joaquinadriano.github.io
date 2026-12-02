// Components available in every blog post without an import.
import Callout from './Callout.astro';
import Figure from './Figure.astro';
import Kbd from './Kbd.astro';
import YouTube from './YouTube.astro';

export const mdxComponents = { Callout, Figure, Kbd, YouTube };
export { Callout, Figure, Kbd, YouTube };
