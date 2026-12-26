import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));

/** Isi senarai fail dan versi ke dalam dist/sw.js selepas binaan. */
const serviceWorker = (): Plugin => ({
  name: 'hareez360-sw',
  apply: 'build',
  closeBundle() {
    const list = files('dist').filter((f) => !f.endsWith('sw.js')).sort();
    const hash = createHash('sha256');
    list.forEach((f) => hash.update(f).update(readFileSync(f)));
    const urls = ['./', ...list.map((f) => './' + relative('dist', f).split('\\').join('/')).filter((u) => u !== './index.html')];
    const sw = readFileSync('public/sw.js', 'utf8').replace("'__VERSION__'", JSON.stringify(hash.digest('hex').slice(0, 12))).replace('/* __FILES__ */ []', JSON.stringify(urls));
    writeFileSync('dist/sw.js', sw);
  },
});

/** Pratonton satu fail tiada manifest atau ikon berasingan. */
const stripPwa = (): Plugin => ({ name: 'hareez360-strip-pwa', transformIndexHtml: { order: 'pre', handler: (html) => html.replace(/\s*<!-- PWA -->[\s\S]*<!-- \/PWA -->/, '') } });

// `npm run build` = binaan untuk hosting (PWA). `npm run build:single` = satu fail HTML untuk pratonton.
export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    base: './',
    publicDir: single ? false : 'public',
    plugins: [react(), tailwindcss(), ...(single ? [stripPwa(), viteSingleFile()] : [serviceWorker()])],
    build: single ? { outDir: 'dist-single', assetsInlineLimit: 10_000_000 } : {},
  };
});
