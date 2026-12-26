import { useEffect, useRef, useState } from 'preact/hooks';
import ArgusApp from './ArgusApp.jsx';
import { calm, flow, frameTop } from './flow.js';
import { vai } from '../scripts/scorri.js';
import { Icon } from './Icon.jsx';
import '@fontsource-variable/urbanist/wght.css';
import '@fontsource-variable/geist/wght.css';
import './art.css';
import './argus.css';
import './lynx.css';
import './divein.css';

const TASKS = {
  argus: [['cerca', 'Invia una ricerca'], ['scheda', 'Apri la scheda di un’azienda'], ['giudica', 'Conferma o scarta, poi riordina'], ['report', 'Prepara il report']],
  lynx: [['lista', 'Apri una lista'], ['dossier', 'Apri un dossier'], ['fonte', 'Tocca il numero di una fonte'], ['domanda', 'Fai una domanda'], ['report', 'Genera il report']],
};
const parse = () => { const h = location.hash.slice(1); const [app, ...r] = h.split('-'); return { app: app === 'lynx' ? 'lynx' : 'argus', start: r.join('-') || null }; };

export default function DiveIn() {
  const [s, setS] = useState({ app: 'argus', start: null });
  const [done, setDone] = useState({ argus: {}, lynx: {} });
  const [Lynx, setLynx] = useState(null);
  const [seen, setSeen] = useState({ argus: true, lynx: false });
  useEffect(() => { const f = () => { const p = parse(); setS(p); setSeen((o) => ({ ...o, [p.app]: true })); if (p.start) setTimeout(() => vai(flow() ? frameTop() : 0, { subito: true }), 120); }; f(); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  const pick = (app) => { setS({ app, start: null }); setSeen((o) => ({ ...o, [app]: true })); history.replaceState(history.state, '', `#${app}`); };
  // Lynx si scarica quando serve, o appena il telefono è libero
  const load = () => import('./LynxApp.jsx').then((m) => setLynx(() => m.default)).catch(() => {});
  useEffect(() => { if (seen.lynx) { load(); return; } const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1)); const t = setTimeout(() => idle(load, { timeout: 3000 }), 1800); return () => clearTimeout(t); }, [seen.lynx]);
  // La demo sta sempre intera nello schermo: se la pagina si ferma poco fuori posto, ci torna da sola
  const root = useRef();
  useEffect(() => {
    let t, prev = scrollY, dir = 0, touch = false;
    const rest = () => {
      if (touch || calm() || document.documentElement.classList.contains('menu-open')) return;
      if (flow()) { const d = scrollY - frameTop(); if (dir > 0 && d < -1 && d > innerHeight * -0.2 && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) vai(frameTop()); } else if (scrollY > 1 && scrollY < innerHeight * (dir < 0 ? 0.5 : 0.2)) vai(0);
    };
    const later = () => { clearTimeout(t); t = setTimeout(rest, 180); };
    const on = () => { dir = Math.sign(scrollY - prev) || dir; prev = scrollY; later(); };
    const down = () => { touch = true; }, up = () => { touch = false; later(); };
    const click = () => { if (!flow() && scrollY > 1) vai(0); };
    const el = root.current; addEventListener('scroll', on, { passive: true }); addEventListener('touchstart', down, { passive: true }); addEventListener('touchend', up, { passive: true }); addEventListener('touchcancel', up, { passive: true }); el.addEventListener('click', click);
    return () => { clearTimeout(t); removeEventListener('scroll', on); removeEventListener('touchstart', down); removeEventListener('touchend', up); removeEventListener('touchcancel', up); el.removeEventListener('click', click); };
  }, []);
  // Tasto indietro del telefono: prima torna indietro dentro alla demo, poi esce dalla pagina
  const backs = { argus: useRef(null), lynx: useRef(null) }, armed = useRef(false), app = useRef('argus'); app.current = s.app;
  const deep = () => { if (armed.current) return; armed.current = true; if (!history.state?.demo) history.pushState({ ...history.state, demo: true }, '', location.href); };
  useEffect(() => {
    const here = location.pathname; armed.current = !!history.state?.demo;
    const f = (e) => {
      if (location.pathname !== here) return;
      if (e.state?.demo) { armed.current = true; e.stopImmediatePropagation(); return; }
      if (!armed.current) return;
      armed.current = false; e.stopImmediatePropagation(); history.replaceState(history.state, '', `#${app.current}`);
      const r = backs[app.current].current?.() || 'fuori';
      if (r === 'dentro') setTimeout(deep); else if (r === 'fuori') history.back();
    };
    window.siftIndietro = f; return () => { if (window.siftIndietro === f) window.siftIndietro = null; };
  }, []);
  const swap = (a) => { pick(a); if (flow()) requestAnimationFrame(() => vai(frameTop(), { subito: true })); };
  const mark = (app) => (id) => setDone((d) => (d[app][id] ? d : { ...d, [app]: { ...d[app], [id]: true } }));
  const list = TASKS[s.app], n = list.filter(([id]) => done[s.app][id]).length, next = list.find(([id]) => !done[s.app][id]);
  const otherApp = s.app === 'argus' ? 'lynx' : 'argus', other = TASKS[otherApp].some(([id]) => !done[otherApp][id]);
  return (
    <div class="dv" ref={root} data-app={s.app} style={{ '--n': n / list.length }}>
      <div class="dv-top">
        <div class="dv-tabs" role="tablist" aria-label="Prodotto da provare">
          {[['argus', 'Argus', 'Trova le aziende'], ['lynx', 'Lynx', 'Leggile a fondo']].map(([k, t, d]) => <button type="button" role="tab" key={k} id={`dv-${k}`} aria-controls={`dvp-${k}`} aria-selected={s.app === k} onClick={() => pick(k)} onPointerEnter={k === 'lynx' ? load : undefined} onKeyDown={(e) => { if (/Arrow(Left|Right)/.test(e.key)) { const o = k === 'argus' ? 'lynx' : 'argus'; pick(o); document.getElementById(`dv-${o}`)?.focus(); } }}><img src={`${import.meta.env.BASE_URL}${k}-logo.webp`} width="40" height="40" decoding="async" alt="" /><span><b>{t}</b>{d}</span></button>)}
        </div>
        <div class="dv-guide">
          <p aria-live="polite">{next ? <><span class="pre">Prova così: </span><b>{next[1].toLowerCase()}</b></> : other ? <>Fatto. <button type="button" class="dv-go" onClick={() => swap(otherApp)}>Ora prova {otherApp === 'lynx' ? 'Lynx' : 'Argus'}</button></> : <>Hai provato tutto. <a href={`${import.meta.env.BASE_URL}contatti/`}>Parla con noi</a></>}</p>
          <span class="dv-n" aria-hidden="true">{n} di {list.length}</span>
          <ol>{list.map(([id, t]) => <li key={id} class={done[s.app][id] ? 'ok' : ''}>{done[s.app][id] && <Icon n="check" s={16} />}<span>{t}</span>{done[s.app][id] && <span class="sr">, fatto</span>}</li>)}</ol>
          <span class="sr">{n} di {list.length} passi fatti</span>
        </div>
      </div>
      <div class="dv-frame">
        <div id="dvp-argus" role="tabpanel" aria-labelledby="dv-argus" hidden={s.app !== 'argus'}><ArgusApp start={s.app === 'argus' ? s.start : null} onTask={mark('argus')} onDeep={deep} back={backs.argus} /></div>
        <div id="dvp-lynx" role="tabpanel" aria-labelledby="dv-lynx" hidden={s.app !== 'lynx'}>{seen.lynx && (Lynx ? <Lynx start={s.app === 'lynx' ? s.start : null} onTask={mark('lynx')} onDeep={deep} back={backs.lynx} /> : <p class="dv-wait" role="status"><i />Apro Lynx</p>)}</div>
      </div>
    </div>
  );
}
