import { vai } from '../scripts/scorri.js';

// Su telefono la demo scorre insieme alla pagina: niente riquadro che scorre dentro a un'altra pagina.
const q = '(max-width: 760px), (max-height: 500px)';
export const flow = () => matchMedia(q).matches;
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const guideH = () => (flow() ? document.querySelector('.dv-guide')?.offsetHeight || 0 : 0);
export const getY = (box) => (flow() ? scrollY : box?.scrollTop || 0);
export const setY = (box, top) => (flow() ? vai(top, { subito: true }) : box?.scrollTo({ top }));
export const frameTop = () => { const f = document.querySelector('.dv-frame'); return f ? Math.round(f.getBoundingClientRect().top + scrollY - guideH()) : 0; };
// Porta in vista un elemento muovendo solo ciò che deve muoversi: la pagina sul telefono, il riquadro sul computer
export const bring = (el, box, block = 'start') => {
  if (!el) return; const r = el.getBoundingClientRect();
  if (flow()) { // mai oltre il fondo della demo, così i comandi restano appoggiati in basso
    const end = document.querySelector('.dv-frame').getBoundingClientRect().bottom + scrollY - innerHeight;
    return vai(Math.min(end, block === 'center' ? scrollY + r.top - (innerHeight - r.height) / 2 : scrollY + r.top - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)));
  }
  box?.scrollTo({ top: block === 'start' ? box.scrollTop + r.top - box.getBoundingClientRect().top - 78 : box.scrollHeight, behavior: calm() ? 'auto' : 'smooth' });
};
export const toTop = (box) => setY(box, flow() ? frameTop() : 0);
