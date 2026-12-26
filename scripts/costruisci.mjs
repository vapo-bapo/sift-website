// Costruisce il sito intero: italiano in dist/, inglese in dist/en/, una sola sitemap.
import { execFileSync } from 'node:child_process';
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
const astro = (env) => execFileSync('npx', ['astro', 'build'], { stdio: 'inherit', env: { ...process.env, ...env } });
const out = process.env.SITO_BASE ? 'dist-pages' : 'dist';
execFileSync('node', ['scripts/inglese.mjs'], { stdio: 'inherit' });
astro({ SITO_LINGUA: '' });
astro({ SITO_LINGUA: 'en' });
const en = readFileSync('dist-en/sitemap-0.xml', 'utf8').match(/<url>[\s\S]*<\/url>/)[0];
for (const f of ['sitemap-0.xml', 'sitemap-index.xml', '404.html', 'og.png']) rmSync(`dist-en/${f}`, { force: true });
cpSync('dist-en', `${out}/en`, { recursive: true });
writeFileSync(`${out}/sitemap-0.xml`, readFileSync(`${out}/sitemap-0.xml`, 'utf8').replace('</urlset>', `${en}</urlset>`));
cpSync(`${out}/sitemap-index.xml`, `${out}/sitemap.xml`);
rmSync('dist-en', { recursive: true });
console.log(`Sito pronto in ${out}/`);
