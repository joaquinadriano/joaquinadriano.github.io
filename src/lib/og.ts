import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '../site.config';

const require = createRequire(import.meta.url);

// Satori can't read woff2, so OG images use the static .woff builds.
const fontFile = (pkg: string, file: string) => readFile(require.resolve(`${pkg}/files/${file}`));

let fontsPromise: Promise<Parameters<typeof satori>[1]['fonts']> | undefined;
function loadFonts() {
  fontsPromise ??= Promise.all([
    fontFile('@fontsource/inter', 'inter-latin-400-normal.woff'),
    fontFile('@fontsource/inter', 'inter-latin-700-normal.woff'),
    fontFile('@fontsource/jetbrains-mono', 'jetbrains-mono-latin-400-normal.woff'),
  ]).then(([inter400, inter700, mono]) => [
    { name: 'Inter', data: inter400, weight: 400, style: 'normal' },
    { name: 'Inter', data: inter700, weight: 700, style: 'normal' },
    { name: 'Mono', data: mono, weight: 400, style: 'normal' },
  ]);
  return fontsPromise;
}

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

export interface OgOptions {
  title: string;
  /** Small line above the title, e.g. a date. */
  eyebrow?: string;
  tags?: string[];
}

export async function renderOgImage({ title, eyebrow, tags = [] }: OgOptions): Promise<Buffer> {
  const accent = site.accent.dark;
  const fg = '#e4e6ea';
  const muted = '#9ca3af';
  const titleSize = title.length > 70 ? 54 : title.length > 40 ? 64 : 76;

  const tree = h(
    'div',
    {
      width: '100%',
      height: '100%',
      display: 'flex',
      // Content sits in an absolutely-inset box: padding on a 100%-sized root overflows in satori.
      position: 'relative',
      backgroundColor: '#1a1d23',
      borderLeft: `16px solid ${accent}`,
      fontFamily: 'Inter',
      color: fg,
    },
    h(
      'div',
      {
        position: 'absolute',
        top: 72,
        bottom: 72,
        left: 80,
        right: 80,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      },
      [
        h('div', { display: 'flex', fontFamily: 'Mono', fontSize: 30, color: muted }, [
          h('span', {}, site.title),
        ]),
        h(
          'div',
          { display: 'flex', flexDirection: 'column' },
          [
            eyebrow
              ? h('div', { fontFamily: 'Mono', fontSize: 26, color: accent, marginBottom: 20 }, eyebrow)
              : null,
            h(
              'div',
              {
                fontSize: titleSize,
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                display: 'flex',
              },
              title,
            ),
          ].filter(Boolean),
        ),
        h(
          'div',
          {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: 'Mono',
            fontSize: 24,
          },
          [
            h(
              'div',
              { display: 'flex', gap: 16, color: muted },
              tags.slice(0, 4).map((t) => h('span', {}, `#${t}`)),
            ),
            h('span', { color: muted }, new URL(site.url).host),
          ],
        ),
      ],
    ),
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: await loadFonts(),
  });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
