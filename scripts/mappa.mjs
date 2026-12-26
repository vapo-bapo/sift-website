// L'Europa come griglia di trattini (Natural Earth, pubblico dominio). Sfondo della home e delle chiusure.
import { readFileSync, writeFileSync } from 'node:fs';
import { geoConicConformal, geoContains } from 'd3-geo';
import { feature } from 'topojson-client';
const topo = JSON.parse(readFileSync('node_modules/world-atlas/countries-50m.json'));
const no = new Set(['Morocco', 'Algeria', 'Tunisia', 'Libya', 'Egypt', 'Iceland', 'Greenland', 'Syria', 'Iraq', 'Lebanon', 'Israel', 'Jordan', 'Cyprus', 'N. Cyprus', 'Georgia', 'Kazakhstan']);
const land = feature(topo, topo.objects.countries).features.filter((f) => !no.has(f.properties.name));
const pr = geoConicConformal().rotate([-12, 0]).parallels([40, 58]).center([0, 49.5]).scale(8.2 / 0.5).translate([0, 0]);
const step = [0.115, 0.098], pts = [];
for (let y = 4.6; y > -4.4; y -= step[1]) for (let x = -5.4; x < 5.4; x += step[0]) {
  const g = pr.invert([x, -y]); if (!g || g[0] < -11 || g[0] > 38 || g[1] < 34.5 || g[1] > 64) continue;
  if (land.some((f) => geoContains(f, g))) pts.push([+x.toFixed(2), +y.toFixed(2)]);
}
const citta = [[9.19, 45.46], [11.88, 45.41], [7.69, 45.07], [4.84, 45.76], [2.35, 48.86], [8.54, 47.37], [9.18, 48.78], [11.58, 48.14], [13.4, 52.52], [16.37, 48.21], [4.9, 52.37], [21, 52.23], [2.17, 41.39], [-3.7, 40.42], [-0.12, 51.5], [12.57, 55.68], [19.04, 47.5], [14.42, 50.09], [12.5, 41.9], [23.73, 37.98], [26.1, 44.43], [18.07, 59.33]];
const caldi = [...new Set(citta.map((c) => { const [x, y] = pr(c); let b = 0, d = 9; pts.forEach((p, i) => { const e = Math.hypot(p[0] - x, p[1] + y); if (e < d) { d = e; b = i; } }); return b; }))];
writeFileSync('src/data/mappa.json', JSON.stringify({ step, pts: pts.flat(), caldi }));
console.log(pts.length, 'trattini', caldi.length, 'punti', Math.min(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[1])));
