import { avvia, scorri } from './scorri.js';
import { startAmbient } from './ambient.js';
import { consenso } from './consenso.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
let ambient, head, tracks = [], sizes = new ResizeObserver(() => measure());

let vw = innerWidth, vh = innerHeight; const coarse = matchMedia('(hover: none)');
const clamp = (v) => Math.min(1, Math.max(0, v));
// data-progress="pin": avanza mentre il contenitore scorre dietro alla scena ferma
// data-progress="passi": come pin, ma avvisa soltanto la pagina, senza toccare gli stili a ogni fotogramma
// data-progress="enter": avanza mentre l'elemento sale dal bordo basso verso il centro
function measure() {
  const y = scrollY; head = document.querySelector('.head');
  tracks = [...document.querySelectorAll('[data-progress]')].map((el) => { const r = el.getBoundingClientRect(); return { el, kind: el.dataset.progress, top: r.top + y, h: r.height, last: -1 }; });
  update();
}
function update() {
  const y = scrollY;
  if (head && head.classList.contains('scrolled') !== y > 40) head.classList.toggle('scrolled', y > 40);
  for (const t of tracks) {
    if (reduce.matches) { if (t.last !== 1) { t.last = 1; t.el.style.setProperty('--p', 1); t.el.dispatchEvent(new CustomEvent('progress', { detail: 1 })); } continue; }
    const p = t.kind !== 'enter' ? clamp((y - t.top) / Math.max(1, t.h - vh)) : clamp((y + vh * 0.94 - t.top) / (vh * 0.52));
    if (Math.abs(p - t.last) < 0.0008) continue;
    t.last = p; if (t.kind !== 'passi') t.el.style.setProperty('--p', p.toFixed(4)); t.el.dispatchEvent(new CustomEvent('progress', { detail: p }));
  }
}

function boot() {
  if (!ambient) {
    const canvas = document.querySelector('.ambient'), ground = document.querySelector('.ground');
    try { ambient = startAmbient(canvas, ground); } catch (err) { console.warn('Ambiente non disponibile', err); root.classList.remove('ambient-on'); ambient = { beforeSwap() {}, afterSwap() {}, measure() {} }; }
    avvia();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', () => { if (coarse.matches && innerWidth === vw) return; vw = innerWidth; vh = innerHeight; measure(); });
    document.fonts?.ready.then(measure);
  }
  sizes.disconnect(); sizes.observe(document.body);
  measure();

  const btn = document.querySelector('.menu-btn');
  const toggle = (open) => { root.classList.toggle('menu-open', open); btn?.setAttribute('aria-expanded', String(open)); if (btn) btn.textContent = open ? 'Chiudi' : 'Menu'; open ? scorri()?.stop() : scorri()?.start(); };
  toggle(false);
  btn?.addEventListener('click', () => toggle(!root.classList.contains('menu-open')));
  document.querySelector('.nav')?.addEventListener('keydown', (e) => { if (e.key === 'Escape') { toggle(false); btn.focus(); } });

  const dlg = document.querySelector('dialog.cookie');
  consenso(dlg);
  dlg?.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
}

document.addEventListener('astro:page-load', boot);
document.addEventListener('astro:before-swap', () => ambient?.beforeSwap());
document.addEventListener('astro:after-swap', () => { scorri()?.resize(); scorri()?.scrollTo(scrollY, { immediate: true, force: true }); ambient?.afterSwap(); });
