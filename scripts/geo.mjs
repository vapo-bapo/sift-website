// Genera la cartina d'Europa (Natural Earth, pubblico dominio) e le posizioni delle città della demo.
import { readFileSync, writeFileSync } from 'node:fs';
import { geoConicConformal, geoPath } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
const topo = JSON.parse(readFileSync('node_modules/world-atlas/countries-50m.json'));
const W = 1200, H = 640;
const projection = geoConicConformal().rotate([-11, 0]).parallels([40, 52]).center([0, 46.6]).scale(2350).translate([W / 2, H / 2]).clipExtent([[-60, -60], [W + 60, H + 60]]);
const path = geoPath(projection).digits(1);
const land = path(feature(topo, topo.objects.countries));
const borders = path(mesh(topo, topo.objects.countries, (a, b) => a !== b));
const italy = path(feature(topo, topo.objects.countries.geometries.find((g) => g.properties.name === 'Italy')));
const cities = { Schio: [11.36, 45.71], Padova: [11.88, 45.41], Milano: [9.19, 45.46], Torino: [7.69, 45.07], Bologna: [11.34, 44.49], Trento: [11.12, 46.07], Lione: [4.84, 45.76], Monaco: [11.58, 48.14], Zurigo: [8.54, 47.37], Vienna: [16.37, 48.21], Lubiana: [14.51, 46.05], Trieste: [13.77, 45.65], Parma: [10.33, 44.8], Stoccarda: [9.18, 48.78], Ancona: [13.51, 43.61], Brescia: [10.22, 45.54], Firenze: [11.25, 43.77], Roma: [12.5, 41.9] };
const xy = Object.fromEntries(Object.entries(cities).map(([k, v]) => [k, projection(v).map((n) => +n.toFixed(1))]));
writeFileSync('src/data/geo.json', JSON.stringify({ w: W, h: H, land, borders, italy, cities: xy }));
console.log((JSON.stringify({ land, borders }).length / 1024).toFixed(0) + ' KB', xy);
writeFileSync('public/europa.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path d="${land}" fill="#ebe7d8"/><path d="${italy}" fill="#fffdf4"/><path d="${borders}" fill="none" stroke="#c9c1a9" stroke-width=".8"/></svg>`);
