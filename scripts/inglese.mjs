// Prepara .en-src: una copia di src con i testi in inglese (inglese/testi.mjs) e i dati della demo in inglese (inglese/demo/).
// Se un testo italiano è cambiato e qui non si trova più, la build si ferma e dice quale.
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { TESTI, CITTA } from '../inglese/testi.mjs';
const DST = '.en-src'; rmSync(DST, { recursive: true, force: true }); cpSync('src', DST, { recursive: true });
const manca = [];
for (const [f, coppie] of Object.entries(TESTI)) {
  let s = readFileSync(`${DST}/${f}`, 'utf8');
  // Prima i testi lunghi; ogni testo tradotto resta fuori dalle sostituzioni successive
  const fatti = [];
  for (const [i, e] of [...coppie].sort((a, b) => b[0].length - a[0].length)) { if (!s.includes(i)) { manca.push(`${f}: ${i}`); continue; } s = s.split(i).join(`\u0001${fatti.push(e) - 1}\u0002`); }
  for (let g = 0; g < 3; g++) s = s.replace(/\u0001(\d+)\u0002/g, (_, n) => fatti[n]);
  writeFileSync(`${DST}/${f}`, s);
}
if (manca.length) { console.error('Testi italiani cambiati, da aggiornare in inglese/testi.mjs:\n' + manca.join('\n')); process.exit(1); }
cpSync('inglese/demo', `${DST}/demo`, { recursive: true });
const g = JSON.parse(readFileSync(`${DST}/data/geo.json`, 'utf8'));
for (const [i, e] of Object.entries(CITTA)) g.cities[e] = g.cities[i];
writeFileSync(`${DST}/data/geo.json`, JSON.stringify(g));
