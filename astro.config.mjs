import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import { cp, mkdir, readdir, readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// SITO_BASE: anteprima su un indirizzo con sottocartella. SITO_LINGUA=en: versione inglese, sotto /en/ (vedi scripts/costruisci.mjs)
const ANTEPRIMA = process.env.SITO_BASE;
const INGLESE = process.env.SITO_LINGUA === 'en';
const base = `${ANTEPRIMA || '/'}${INGLESE ? 'en/' : ''}`;
const sottocartella = {
  name: 'sottocartella',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (base === '/') return;
      const root = fileURLToPath(dir);
      for (const f of await readdir(root, { recursive: true })) {
        if (!f.endsWith('.html')) continue;
        const s = await readFile(root + f, 'utf8');
        await writeFile(root + f, s.replace(/\b(href|src|action)="\/(?!\/)([^"]*)"/g, (m, a, p) => (`/${p}`.startsWith(base) ? m : `${a}="${base}${p}"`)));
      }
      for (const f of ['CNAME', 'robots.txt']) await rm(root + f, { force: true });
      if (!INGLESE) await writeFile(`${root}.nojekyll`, '');
    },
  },
};

// Vecchi indirizzi .html. Dove esiste una cartella con lo stesso nome la pagina è una copia intera: GitHub Pages confonde i rimandi
const SITO = 'https://www.sifttechnology.com';
const copie = ['argus', 'lynx', 'privacy', 'cookie', 'demo', 'download'];
const rimandi = { 'about.html': '/domande/', 'contact.html': '/contatti/', 'products.html': '/', 'collab.html': '/', 'collab/index.html': '/', 'en/collab/index.html': '/en/' };
const dominio = {
  name: 'dominio',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (base !== '/') return;
      const root = fileURLToPath(dir);
      await cp(fileURLToPath(new URL('./da-conservare/', import.meta.url)), root, { recursive: true });
      for (const n of copie) await cp(`${root}${n}/index.html`, `${root}${n}.html`);
      for (const [f, a] of Object.entries(rimandi)) {
        await mkdir(fileURLToPath(new URL('.', new URL(f, dir))), { recursive: true });
        await writeFile(root + f, `<!doctype html><html lang="it"><head><meta charset="utf-8"><title>SIFT</title><meta http-equiv="refresh" content="0; url=${a}"><link rel="canonical" href="${SITO}${a}"></head><body><a href="${a}">Continua sul sito di SIFT</a></body></html>`);
      }
      await writeFile(`${root}.nojekyll`, ''); // senza, GitHub Pages ignora la cartella _astro
    },
  },
};

export default defineConfig({
  site: process.env.SITO_URL || SITO,
  base,
  srcDir: INGLESE ? './.en-src' : './src',
  outDir: INGLESE ? './dist-en' : ANTEPRIMA ? './dist-pages' : './dist',
  cacheDir: INGLESE ? './node_modules/.astro-en' : './node_modules/.astro',
  trailingSlash: 'always',
  integrations: [preact(), sitemap({ filter: (p) => !/privacy|cookie|404/.test(p) }), sottocartella, dominio],
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  devToolbar: { enabled: false },
});
