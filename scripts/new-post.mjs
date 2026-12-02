#!/usr/bin/env node
// Scaffold a new draft post: pnpm new "My Post Title"
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const title = process.argv.slice(2).join(' ').trim();
if (!title) {
  console.error('Usage: pnpm new "My Post Title"');
  process.exit(1);
}

const slug = title
  .normalize('NFKD')
  .replace(/[̀-ͯ]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const dir = path.join('src', 'content', 'blog', slug);
const file = path.join(dir, 'index.mdx');
if (existsSync(file)) {
  console.error(`✗ ${file} already exists`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const escaped = title.replace(/'/g, "''");

await mkdir(dir, { recursive: true });
await writeFile(
  file,
  `---
title: '${escaped}'
description: 'TODO: one or two sentences for cards, RSS, and search results (max ~160 chars).'
pubDate: ${today}
tags: []
draft: true
# heroImage: ./hero.jpg
# heroAlt: 'Describe the image'
# series: 'Series name'
---

Start writing here. <Callout>, <Figure>, <YouTube> and <Kbd> are available without imports.
`,
);

console.log(`✓ Created ${file}`);
console.log('  It is a draft: visible in `pnpm dev`, hidden in production until you set draft: false.');
