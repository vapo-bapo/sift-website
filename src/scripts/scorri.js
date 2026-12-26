// Scorrimento condiviso fra le pagine e la demo.
import Lenis from 'lenis';

export const calmo = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)') ?? { matches: false };
let lenis = null;
export const scorri = () => lenis;

// Un gesto di rotella appartiene a chi l'ha iniziato: se parte dentro a un riquadro che può scorrere
// resta lì, anche arrivato in fondo; altrimenti muove la pagina. Per uscire dal riquadro basta una breve pausa.
let dentro = null, ultimo = -1e9, casa = null, uscita = -1e9;
const puo = (n, dy) => n.scrollHeight - n.clientHeight > 1 && (dy > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 1);
function gesto(e) {
  const box = e.target.closest?.('[data-scorre]');
  const t = e.timeStamp;
  if (t - ultimo > 180 || (dentro && dentro !== box)) dentro = box && (Math.abs(e.deltaX) > Math.abs(e.deltaY) || puo(box, e.deltaY) || (box === casa && t - uscita < 900)) ? box : null;
  if (dentro) { casa = dentro; uscita = t; }
  ultimo = t;
}

export function avvia() {
  addEventListener('wheel', gesto, { capture: true, passive: true });
  lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: { offset: -80 }, prevent: (n) => n === dentro });
  if (calmo.matches) lenis.destroy();
  return lenis;
}

const dolce = (t) => 1 - Math.pow(1 - t, 4);
// Porta la pagina a un punto preciso, con un movimento unico anche sui tratti lunghi
export function vai(top, { subito = false } = {}) {
  lenis?.resize(); // le schermate cambiano altezza: si parte sempre dalle misure di adesso
  top = Math.max(0, Math.min(Math.round(top), document.documentElement.scrollHeight - innerHeight));
  if (Math.abs(scrollY - top) < 1) return;
  if (subito || calmo.matches || !lenis) { lenis && !calmo.matches ? lenis.scrollTo(top, { immediate: true, force: true }) : scrollTo({ top, behavior: 'instant' }); return; }
  lenis.scrollTo(top, { duration: Math.min(1.5, 0.75 + Math.abs(scrollY - top) / 4200), easing: dolce });
}
