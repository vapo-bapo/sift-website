import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Icon } from './Icon.jsx';
import { vai } from '../scripts/scorri.js';
import { flow, getY, guideH, setY, toTop } from './flow.js';
import geo from '../data/geo.json';
import { COMPANIES, EXTRA, LISTS, CHAPTERS } from './lynx-data.js';

const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const it = (v) => String(v).replace('.', ',');
const cap = (s) => s[0].toUpperCase() + s.slice(1);

function Building() {
  const o = 'M51 .75H46.5Q43.5.75 43.5 3.75V4Q43.5 6.75 40.5 6.75H19Q15.5 6.75 15.5 10V33.5Q15.5 36.75 12.5 36.75H6Q1.5 36.75 1.5 41V87.25Q1.5 91.25 5.5 91.25H51';
  return <svg class="lx-bld" width="51" height="92" viewBox="0 0 51 92" aria-hidden="true"><path class="f" d={`${o}V.75Z`} /><path class="l" d={o} />{[[21, 12], [32, 12], [21, 22], [32, 22], [21, 32], [32, 32], [6, 46], [6, 57]].map(([x, y]) => <rect key={x + '-' + y} x={x} y={y} width="6" height="6" rx="1.5" />)}</svg>;
}
function Company({ c, open }) {
  return <button type="button" class="lx-co" onClick={() => open(c.id)}><Building /><span class="av">{c.initials}</span><span class="tx"><b>{c.name}</b><span>{cap(c.sector)}</span></span></button>;
}
function Folder({ l, n, open }) {
  const w = 300, h = 178, a = 102, b = 132, t = 24;
  const body = `M.5 ${h - 16.5}V14.5A14 14 0 0 1 14.5 .5H${a}C${a + 15} .5 ${b - 15} ${t} ${b} ${t}H${w - 16.5}A16 16 0 0 1 ${w - 0.5} ${t + 16}V${h - 16.5}A16 16 0 0 1 ${w - 16.5} ${h - 0.5}H16.5A16 16 0 0 1 .5 ${h - 16.5}Z`;
  return <button type="button" class="lx-fold" onClick={() => open(l.id)}><svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true"><path d={`M${a + 12} 44V13H${w - 28}A25 19 0 0 1 ${w - 3.5} 32V44Z`} fill={l.color} /><path class="b" d={body} /></svg><span class="in"><b>{l.name}</b><span><i>{n} aziende</i><i>{l.when}</i></span></span></button>;
}
// Mappa: una unità di scala per pixel, così etichette e punti restano della stessa misura a ogni ingrandimento.
// Un dito sposta di lato (in verticale scorre la pagina), due dita ingrandiscono, il mouse trascina.
function EuroMap({ items, open }) {
  const box = useRef(), pts = useRef(new Map()), drag = useRef(0);
  const [size, setSize] = useState(null), [v, setV] = useState(null);
  const pins = items.map((c) => ({ c, p: geo.cities[c.city] })).filter((x) => x.p);
  const lim = (n, s = size) => { const max = Math.min(geo.w / s.w, geo.h / s.h), k = Math.min(max, Math.max(max / 5, n.k)), hw = (s.w * k) / 2, hh = (s.h * k) / 2; return { k, x: Math.min(geo.w - hw, Math.max(hw, n.x)), y: Math.min(geo.h - hh, Math.max(hh, n.y)) }; };
  const fit = (s) => { const xs = pins.map((o) => o.p[0]), ys = pins.map((o) => o.p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); return lim({ k: Math.max((x1 - x0) / Math.max(80, s.w - 130), (y1 - y0) / Math.max(80, s.h - 110), 0.32), x: (x0 + x1) / 2, y: (y0 + y1) / 2 }, s); };
  useEffect(() => { const o = new ResizeObserver(([e]) => { const s = { w: e.contentRect.width, h: e.contentRect.height }; if (s.w) { setSize(s); setV((c) => (c ? lim(c, s) : fit(s))); } }); o.observe(box.current); return () => o.disconnect(); }, []);
  const zoom = (f) => setV((c) => lim({ ...c, k: c.k * f }));
  const down = (e) => { pts.current.set(e.pointerId, [e.clientX, e.clientY]); if (pts.current.size === 1) drag.current = 0; };
  const move = (e) => {
    const m = pts.current, was = m.get(e.pointerId); if (!was || !v) return; const now = [e.clientX, e.clientY], other = [...m].find(([id]) => id !== e.pointerId)?.[1];
    const dx = now[0] - was[0], dy = now[1] - was[1]; m.set(e.pointerId, now); drag.current += Math.abs(dx) + Math.abs(dy);
    if (drag.current > 6 && !box.current.hasPointerCapture?.(e.pointerId)) try { box.current.setPointerCapture(e.pointerId); } catch {}
    if (other) { const d = (p) => Math.hypot(p[0] - other[0], p[1] - other[1]) || 1, f = d(was) / d(now); setV((c) => lim({ k: c.k * f, x: c.x - (dx / 2) * c.k, y: c.y - (dy / 2) * c.k })); } else setV((c) => lim({ ...c, x: c.x - dx * c.k, y: c.y - dy * c.k }));
  };
  const up = (e) => { pts.current.delete(e.pointerId); };
  const tap = (id) => { if (drag.current <= 6) open(id); };
  // Etichette: si prova a destra, sinistra, sotto e sopra; se non c'è posto resta il punto
  const labels = {};
  if (v && size) {
    const at = pins.map(({ c, p }) => ({ id: c.id, n: c.name, x: (p[0] - v.x) / v.k + size.w / 2, y: (p[1] - v.y) / v.k + size.h / 2 })), used = at.map((o) => [o.x - 9, o.y - 9, o.x + 9, o.y + 9]);
    used.push(flow() ? [size.w - 154, size.h - 62, size.w, size.h] : [size.w - 62, 0, size.w, 156]);
    for (const o of at) { const w = o.n.length * 7.7 + 4; const own = at.indexOf(o);
      for (const [dx, dy, an] of [[14, 5, 'start'], [-14, 5, 'end'], [0, 27, 'middle'], [0, -16, 'middle'], [-9, 27, 'start'], [9, 27, 'end'], [-9, -16, 'start'], [9, -16, 'end']]) { const l = o.x + dx - (an === 'end' ? w : an === 'middle' ? w / 2 : 0), r = [l, o.y + dy - 13, l + w, o.y + dy + 4]; if (l < 4 || r[2] > size.w - 4 || r[1] < 4 || r[3] > size.h - 4) continue; if (used.some((u, i) => i !== own && r[0] < u[2] && r[2] > u[0] && r[1] < u[3] && r[3] > u[1])) continue; used.push(r); labels[o.id] = [dx, dy, an]; break; } }
  }
  return (
    <div class="lx-map" ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}>
      {v && size && <svg viewBox={`${v.x - (size.w * v.k) / 2} ${v.y - (size.h * v.k) / 2} ${size.w * v.k} ${size.h * v.k}`} role="group" aria-label="Mappa delle aziende">
        <path d={geo.land} class="land" /><path d={geo.italy} class="italy" /><path d={geo.borders} class="bord" />
        {pins.map(({ c, p }) => { const l = labels[c.id]; return <g key={c.id} class="pin" role="button" tabIndex={0} aria-label={`Apri ${c.name}, ${c.city}`} transform={`translate(${p[0]} ${p[1]}) scale(${v.k})`} onClick={() => tap(c.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(c.id); } }}><circle r="22" class="hit" /><circle r="8" class="dot" />{l && <text x={l[0]} y={l[1]} text-anchor={l[2]}>{c.name}</text>}</g>; })}
      </svg>}
      <div class="lx-zoom" onPointerDown={(e) => e.stopPropagation()}><button type="button" aria-label="Ingrandisci" onClick={() => zoom(1 / 1.5)}><Icon n="plus" /></button><button type="button" aria-label="Riduci" onClick={() => zoom(1.5)}><Icon n="minus" /></button><button type="button" aria-label="Mostra tutte le aziende" onClick={() => setV(fit(size))}><Icon n="focus" /></button></div>
    </div>
  );
}

export default function LynxApp({ start, onTask = () => {}, onDeep = () => {}, back }) {
  const [view, setView] = useState({ n: 'home' });
  const [mine, setMine] = useState(COMPANIES);
  const [src, setSrc] = useState(null);
  const [chap, setChap] = useState('breve');
  const [chat, setChat] = useState({});
  const [q, setQ] = useState('');
  const [find, setFind] = useState('');
  const [adding, setAdding] = useState(0);
  const [toast, setToast] = useState('');
  const spots = useRef({});
  const body = useRef(), tm = useRef([]), tt = useRef(), srcBtn = useRef();
  const c = view.id && view.n !== 'list' && mine.find((x) => x.id === view.id);
  const list = view.n === 'list' && LISTS.find((l) => l.id === view.id);

  const id = (v) => `${v.n}-${v.id || ''}`;
  // keep: torna al punto in cui si era; quiet: arrivo da un link, il tasto indietro deve uscire dalla pagina
  const go = (v, { keep, quiet } = {}) => { spots.current[id(view)] = getY(body.current); setView(v); setSrc(null); if (v.n !== 'home' && !quiet) onDeep(); requestAnimationFrame(() => { const y = spots.current[id(v)]; keep && y != null ? setY(body.current, y) : toTop(body.current); body.current?.focus({ preventScroll: true }); }); };
  const up = () => { if (view.n === 'rep') return go({ n: 'co', id: view.id, from: view.from }, { keep: true }); if (view.n === 'co' && view.from) return go({ n: 'list', id: view.from }, { keep: true }); go({ n: 'home' }, { keep: true }); };
  if (back) back.current = () => { if (view.n === 'home') return 'fuori'; if (src) { setSrc(null); return 'dentro'; } const last = view.n === 'list' || view.n === 'find' || (view.n === 'co' && !view.from); up(); return last ? 'inizio' : 'dentro'; };
  const open = (id, quiet) => { setChap('breve'); setQ(''); go({ n: 'co', id, from: view.n === 'list' ? view.id : view.n === 'co' ? view.from : undefined }, { quiet: quiet === true }); onTask('dossier'); };
  const openList = (id) => { go({ n: 'list', id }); onTask('lista'); };
  const report = () => { go({ n: 'rep', id: c.id, from: view.from }); onTask('report'); };
  const say = (t) => { setToast(t); clearTimeout(tt.current); tt.current = setTimeout(() => setToast(''), 2600); };
  useEffect(() => { if (start) open(start, true); }, [start]);
  useEffect(() => () => { tm.current.forEach(clearTimeout); clearTimeout(tt.current); }, []);

  const cite = (n, e) => { const b = e?.currentTarget; srcBtn.current = b; setSrc(src === n ? null : n); onTask('fonte'); if (b && flow()) { const over = b.getBoundingClientRect().bottom - (innerHeight - 260); if (over > 0) vai(scrollY + over); } };
  const closeSrc = () => { setSrc(null); srcBtn.current?.focus?.(); };
  const Ref = ({ n }) => <button type="button" class={src === n ? 'lx-ref on' : 'lx-ref'} aria-label={`Fonte ${n}`} onClick={(e) => cite(n, e)}>[{n}]</button>;
  const rich = (t) => t.split(/(\[\d+\])/).map((p, i) => { const m = p.match(/^\[(\d+)\]$/); return m ? <Ref key={i} n={+m[1]} /> : p; });

  function onScroll() {
    if (view.n !== 'co') return; const box = body.current, fl = flow(), top = fl ? guideH() : box.getBoundingClientRect().top; let cur = 'breve';
    box.querySelectorAll('[data-ch]').forEach((s) => { if (s.getBoundingClientRect().top - top < 190) cur = s.dataset.ch; });
    if (fl ? box.getBoundingClientRect().bottom < innerHeight : box.scrollTop + box.clientHeight > box.scrollHeight - 8) cur = 'deep';
    if (cur !== chap) setChap(cur);
  }
  const jump = (id) => { const box = body.current, s = box.querySelector(`[data-ch=${id}]`); if (flow()) return vai(scrollY + s.getBoundingClientRect().top - guideH() - 112); box.scrollTo({ top: box.scrollTop + s.getBoundingClientRect().top - box.getBoundingClientRect().top - 118, behavior: reduce() ? 'auto' : 'smooth' }); };
  useEffect(() => { if (view.n !== 'co') return; const f = () => flow() && onScroll(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); });
  useEffect(() => { const n = body.current?.querySelector('.lx-chaps'); const a = n?.querySelector('[aria-current]'); if (a) n.scrollTo({ left: a.offsetLeft - 40, behavior: reduce() ? 'auto' : 'smooth' }); }, [chap]);

  function ask(text) {
    const t = text.trim(); if (!t) return; setQ(''); setSrc(null);
    const words = t.toLowerCase().match(/[a-zà-ú]{5,}/g) || [];
    const best = c.deep.map((d) => ({ d, n: words.filter((w) => d.q.toLowerCase().includes(w.slice(0, 6))).length })).sort((a, b) => b.n - a.n)[0];
    const a = best?.n ? best.d.a : 'In questa demo rispondo solo alle domande già pronte qui sopra. Nel prodotto la risposta parte dal dossier e dalle sue fonti.';
    setChat((o) => ({ ...o, [c.id]: [...(o[c.id] || []), { q: t, a }] })); onTask('domanda');
  }
  function add() {
    setAdding(1); const pace = reduce() ? 60 : 800;
    [2, 3, 4].forEach((s, i) => tm.current.push(setTimeout(() => setAdding(s), pace * (i + 1))));
    tm.current.push(setTimeout(() => { setMine((m) => [...EXTRA, ...m]); setAdding(0); say('Il dossier di Reno Silos è pronto'); }, pace * 4));
  }
  const canAdd = mine.length === COMPANIES.length;
  const Add = () => adding ? <div class="lx-add busy" role="status"><i style={{ '--s': adding / 4 }} /><span>{['', 'Cerco Reno Silos nei registri', 'Leggo sito e notizie', 'Collego dati e fonti', 'Scrivo il dossier'][adding]}</span></div>
    : canAdd ? <button type="button" class="lx-add" onClick={add}><Icon n="plus" /> Aggiungi Reno Silos</button> : null;

  const hits = useMemo(() => { const f = find.toLowerCase().trim(); return f ? mine.filter((x) => `${x.name} ${x.sector} ${x.city} ${x.land}`.toLowerCase().includes(f)) : mine; }, [find, mine]);
  const Ch = ({ id, children }) => { const i = CHAPTERS.findIndex((x) => x[0] === id); return <section data-ch={id} class="lx-ch"><h3><span>{String(i + 1).padStart(2, '0')}</span> {CHAPTERS[i][1]}</h3><p class="ld">{CHAPTERS[i][2]}</p>{children}</section>; };
  const chart = (data, unit) => { const m = Math.max(...data.map((r) => r.v)); return <div class="lx-chart" role="img" aria-label={data.map((r) => `${r.y}: ${it(r.v)} ${unit}`).join(', ')}>{data.map((r) => <div key={r.y}><b>{it(r.v)}</b><i style={{ '--v': r.v / m }} /><small>{r.y}</small></div>)}</div>; };
  const S = c && src && c.sources.find((s) => s.n === src);

  return (
    <div class="lx">
      <nav class="lx-side" aria-label="Lynx">
        <img src={`${import.meta.env.BASE_URL}lynx-logo.webp`} width="30" height="30" alt="Lynx" />
        <div>
          <button type="button" aria-label="Il tuo spazio" title="Il tuo spazio" aria-current={view.n === 'home' ? 'page' : undefined} onClick={() => go({ n: 'home' })}><Icon n="grid" /><span class="lb">Spazio</span></button>
          <button type="button" aria-label="Cerca" title="Cerca" aria-current={view.n === 'find' ? 'page' : undefined} onClick={() => go({ n: 'find' })}><Icon n="search" /><span class="lb">Cerca</span></button>
        </div>
      </nav>
      <div class="lx-main" ref={body} tabIndex={-1} onScroll={onScroll} data-scorre>
        {view.n === 'home' && <div class="lx-pad grid">
          <h2>Lynx, il tuo spazio di lavoro</h2><p class="sub">Organizza aziende in liste, poi apri un dossier per approfondire.</p>
          <h3>Liste <em>{LISTS.length}</em></h3><div class="lx-folds">{LISTS.map((l) => <Folder key={l.id} l={l} n={l.ids.length} open={openList} />)}</div>
          <h3>Aziende <em>{mine.length}</em></h3><div class="lx-cos">{Add()}{mine.map((x) => <Company key={x.id} c={x} open={open} />)}</div>
        </div>}

        {list && <div class="lx-pad grid">
          <div class="lx-hd"><button type="button" class="lx-ic" aria-label="Torna allo spazio di lavoro" onClick={up}><Icon n="back" /></button><i style={{ background: list.dot }} /><h2>{list.name}</h2></div>
          <h3>Mappa <em>{list.ids.length}</em></h3><EuroMap items={mine.filter((x) => list.ids.includes(x.id))} open={open} />
          <h3>Aziende <em>{list.ids.length}</em></h3><div class="lx-cos">{mine.filter((x) => list.ids.includes(x.id)).map((x) => <Company key={x.id} c={x} open={open} />)}</div>
        </div>}

        {view.n === 'find' && <div class="lx-pad grid"><h2>Cerca</h2><label class="sr" for="lx-f">Cerca per nome, settore o città</label><input id="lx-f" type="search" enterkeyhint="search" autocomplete="off" class="lx-in" value={find} onInput={(e) => setFind(e.currentTarget.value)} placeholder="Nome, settore o città" /><div class="lx-cos" style={{ marginTop: '1.25rem' }}>{hits.map((x) => <Company key={x.id} c={x} open={open} />)}</div>{!hits.length && <p class="sub">Nessuna azienda corrisponde a “{find}”. Prova con una città, per esempio Vienna.</p>}</div>}

        {view.n === 'co' && c && <article class="lx-dos">
          <div class="lx-hd bar"><button type="button" class="lx-ic" aria-label="Torna indietro" onClick={up}><Icon n="back" /></button><h2>{view.from && <span>{LISTS.find((l) => l.id === view.from).name} / </span>}{c.name}</h2><button type="button" class="lx-btn" onClick={report}><Icon n="doc" s={18} /> Report</button></div>
          <header class="lx-hero">
            <div class="id"><span class="av big">{c.initials}</span><div><strong>{c.name}</strong><p>P.IVA {c.vat} <mark>confermata dal registro</mark></p><p>{c.city}, {c.land}. {cap(c.sector)}. <u>{c.site}</u></p></div></div>
            <dl>{c.kpi.map((k) => <div key={k.l}><dt>{k.l}</dt><dd>{k.v}<Ref n={k.n} /></dd><small>{k.note}</small></div>)}</dl>
          </header>
          <nav class="lx-chaps" aria-label="Capitoli del dossier">{CHAPTERS.map(([id, t], i) => <button type="button" key={id} aria-current={chap === id ? 'true' : undefined} onClick={() => jump(id)}><span>{String(i + 1).padStart(2, '0')}</span> {t}</button>)}</nav>
          <div class="lx-body">
            {Ch({ id: 'breve', children: <><p class="big">{c.brief}<Ref n={2} /></p><div class="two"><div><h4>Chi è</h4>{c.who.map((x) => <p key={x}>{x}<Ref n={2} /></p>)}</div><div><h4>Direzione</h4>{c.lead.map((x) => <p key={x}>{x}<Ref n={1} /></p>)}</div></div></> })}
            {Ch({ id: 'camerali', children: <dl class="lx-kv"><div><dt>Ragione sociale</dt><dd>{c.legal}</dd></div>{c.registry.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}<p>Dati dalla visura<Ref n={1} /></p></dl> })}
            {Ch({ id: 'vende', children: <><div class="two"><div><h4>A favore</h4><ul class="yes">{c.sell.good.map((x) => <li key={x}>{x}</li>)}</ul></div><div><h4>Attenzione</h4><ul class="care">{c.sell.care.map((x) => <li key={x}>{x}</li>)}</ul></div></div><p class="when"><b>Il momento giusto.</b> {c.sell.when}</p></> })}
            {Ch({ id: 'numeri', children: <><div class="two"><div><h4>Fatturato, milioni di euro<Ref n={1} /></h4>{chart(c.revenue, 'milioni')}</div><div><h4>Dipendenti<Ref n={1} /></h4>{chart(c.staff, 'persone')}</div></div><p>{c.figures}</p></> })}
            {Ch({ id: 'estero', children: <><p>Quota di vendite fuori dal paese di origine: {c.exp.share}%<Ref n={3} /></p><ul class="lx-exp">{c.exp.rows.map(([k, v]) => <li key={k}><span>{k}</span><i style={{ '--v': v / Math.max(...c.exp.rows.map((r) => r[1])) }} /><b>{v}%</b></li>)}</ul></> })}
            {Ch({ id: 'cosa', children: <dl class="lx-kv">{c.products.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}<p>Dal sito aziendale<Ref n={2} /></p></dl> })}
            {Ch({ id: 'forte', children: <dl class="lx-kv">{c.where.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl> })}
            {Ch({ id: 'relazioni', children: <ul class="lx-rel">{c.relations.map(([k, v]) => { const m = mine.find((x) => v.startsWith(x.name) && x.id !== c.id); return <li key={v}><span>{k}</span>{m ? <button type="button" onClick={() => open(m.id)}>{v}</button> : <b>{v}</b>}</li>; })}</ul> })}
            {Ch({ id: 'segnali', children: <ul class="lx-sig">{c.signals.map((s) => <li key={s.t}><time>{s.d}</time><span>{s.t}<Ref n={s.n} /></span></li>)}</ul> })}
            {Ch({ id: 'deep', children: <div class="lx-chat">
              <div class="qs">{c.deep.map((d) => <button type="button" key={d.q} onClick={() => ask(d.q)}>{d.q}</button>)}</div>
              <div aria-live="polite">{(chat[c.id] || []).map((m, i) => <div class="turn" key={i}><b>{m.q}</b><p>{rich(m.a)}</p></div>)}</div>
              <form onSubmit={(e) => { e.preventDefault(); ask(q); }}><label class="sr" for="lx-q">Fai una domanda su {c.name}</label><input id="lx-q" enterkeyhint="send" autocomplete="off" class="lx-in" value={q} onInput={(e) => setQ(e.currentTarget.value)} placeholder={`Chiedi qualcosa su ${c.name}`} /><button class="lx-btn dark" disabled={!q.trim()}>Chiedi</button></form>
            </div> })}
            <section class="lx-miss"><h4>Cosa manca</h4><ul>{c.missing.map((x) => <li key={x}>{x}</li>)}</ul></section>
          </div>
        </article>}

        {view.n === 'rep' && c && <div class="lx-pad"><div class="lx-hd"><button type="button" class="lx-ic" aria-label="Torna al dossier" onClick={up}><Icon n="back" /></button><h2>Report</h2><button type="button" class="lx-btn" onClick={() => say('Nella demo l’esportazione è disattivata')}>Esporta in Word o PDF</button></div>
          <article class="lx-paper"><h2>{c.name}</h2><p class="sub">{cap(c.sector)}, {c.city}</p><p class="big">{c.brief}</p><dl>{c.kpi.map((k) => <div key={k.l}><dt>{k.l}</dt><dd>{k.v}</dd><small>{k.note}</small></div>)}</dl><h3>Il momento giusto</h3><p>{c.sell.when}</p><h3>Segnali recenti</h3><ul>{c.signals.map((s) => <li key={s.t}>{s.d}: {s.t} [{s.n}]</li>)}</ul><h3>Cosa manca</h3><ul>{c.missing.map((x) => <li key={x}>{x}</li>)}</ul><h3>Fonti</h3><ol>{c.sources.map((s) => <li key={s.n}>[{s.n}] {s.t}. {s.d}, {s.when}</li>)}</ol></article></div>}
      </div>
      {S && <aside class="lx-src" role="dialog" aria-label={`Fonte ${S.n}`} onKeyDown={(e) => e.key === 'Escape' && closeSrc()}><div><b>Fonte {S.n}: {S.t}</b><button type="button" class="lx-ic" aria-label="Chiudi la fonte" onClick={closeSrc}><Icon n="x" /></button></div><p>{S.d}</p><p class="d">{S.when}</p></aside>}
      <div class={toast ? 'ax-toast on' : 'ax-toast'} role="status">{toast}</div>
    </div>
  );
}
