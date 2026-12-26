// Genera la favicon in tutti i formati: simbolo SIFT bianco su nero. Uso: node scripts/favicon.mjs
import sharp from 'sharp'; import { writeFileSync } from 'node:fs';
const svg = (tratto, raggio) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192" fill="none"><rect width="192" height="192" rx="${raggio}" fill="#000"/><g transform="translate(96 96) scale(1.1) translate(-96 -96)" stroke="#fff" stroke-width="${tratto}" stroke-linecap="round" stroke-linejoin="round"><circle cx="96" cy="96" r="50"/><path d="M56 44 25.500 96 56 148M136 44 166.500 96 136 148"/></g></svg>`;
const png = (n, tratto, raggio) => sharp(Buffer.from(svg(tratto, raggio)), { density: 72 * Math.max(1, n / 48) }).resize(n, n).png().toBuffer();
writeFileSync('public/favicon.svg', svg(8, 36) + '\n');
const grande = await png(180, 6, 0); // il telefono arrotonda da solo
writeFileSync('public/apple-touch-icon.png', grande); writeFileSync('da-conservare/assets/favicon.png', grande);
// Nelle misure piccole il tratto è più spesso, così il simbolo resta leggibile
const misure = [[16, 13], [32, 10], [48, 9]], img = await Promise.all(misure.map(([n, t]) => png(n, t, 36)));
const testa = Buffer.alloc(6 + 16 * img.length); testa.writeUInt16LE(1, 2); testa.writeUInt16LE(img.length, 4); let pos = testa.length;
img.forEach((b, i) => { const o = 6 + 16 * i; testa[o] = testa[o + 1] = misure[i][0]; testa.writeUInt16LE(1, o + 4); testa.writeUInt16LE(32, o + 6); testa.writeUInt32LE(b.length, o + 8); testa.writeUInt32LE(pos, o + 12); pos += b.length; });
writeFileSync('public/favicon.ico', Buffer.concat([testa, ...img]));
