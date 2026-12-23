/* avvia il motore grafico e lo scorrimento */
import './motore.js';
import {r as vai} from './scorri.js';
window.siftGo = (y) => vai(y);
document.dispatchEvent(new Event('astro:page-load'));
if (location.hash) addEventListener('load', () => { const e = document.getElementById(location.hash.slice(1)); if (e) setTimeout(() => vai(e.getBoundingClientRect().top + scrollY - 72, {subito: true}), 60); });
