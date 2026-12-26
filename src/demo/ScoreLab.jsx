import { useMemo, useRef, useState } from 'preact/hooks';
import { SCENARIOS, PARTS, score, learn } from './argus-data.js';
import { Icon } from './Icon.jsx';
import './scorelab.css';

const items = SCENARIOS.fornitori.companies;
const base = PARTS.map((p) => p[1]);
// Chi viene scartato scende in fondo, gli altri si riordinano con i pesi nuovi
const rank = (w, v = {}) => items.map((c) => ({ id: c.id, s: score(c.parts, w) })).sort((a, b) => (v[a.id] === -1) - (v[b.id] === -1) || b.s - a.s);
const tag = { vernalia: 'La linea più nuova', fibralta: 'Lavora su disegno', 'adda-bio': 'Dati meno solidi, molti segnali', 'cartesia-verde': 'Bilanci solidi, pochi segnali', 'monviso-pack': 'Piccola, da confermare', lagunare: 'In parte rivende', 'brenta-fibre': 'Ha capacità libera' };

export default function ScoreLab() {
  const [votes, setVotes] = useState({});
  const w = useMemo(() => learn(items, votes), [votes]);
  const now = useMemo(() => rank(w, votes), [w, votes]), first = useRef(rank(base));
  const n = Object.values(votes).filter(Boolean).length;
  const vote = (id, v) => setVotes((o) => ({ ...o, [id]: o[id] === v ? 0 : v }));
  const top = w.map((v, i) => [v - base[i], i]).sort((a, b) => b[0] - a[0])[0];
  return (
    <div class="sl">
      <ul class="sl-list" style={{ '--n': items.length }}>
        {items.map((c) => {
          const at = now.findIndex((r) => r.id === c.id), was = first.current.findIndex((r) => r.id === c.id), d = was - at, v = votes[c.id] || 0;
          return (
            <li key={c.id} style={{ '--y': at }} data-v={v}>
              <span class="sl-s">{now[at].s}</span>
              <span class="sl-t"><b>{c.name}</b><span>{tag[c.id]}</span></span>
              <span class="sl-d" aria-label={d ? `${d > 0 ? 'salita' : 'scesa'} di ${Math.abs(d)}` : undefined}>{d ? (d > 0 ? `+${d}` : `−${-d}`) : ''}</span>
              <span class="sl-b">
                <button type="button" aria-pressed={v === 1} aria-label={`Conferma ${c.name}`} onClick={() => vote(c.id, 1)}><Icon n="check" /></button>
                <button type="button" aria-pressed={v === -1} aria-label={`Scarta ${c.name}`} onClick={() => vote(c.id, -1)}><Icon n="x" /></button>
              </span>
            </li>
          );
        })}
      </ul>
      <div class="sl-w">
        <h3>Che cosa conta per te</h3>
        <dl>{PARTS.map(([l], i) => <div key={l}><dt>{l}</dt><dd><i style={{ '--v': w[i] / 0.5 }}><s style={{ left: `${(base[i] / 0.5) * 100}%` }} /></i><b>{Math.round(w[i] * 100)}%</b></dd></div>)}</dl>
        <p aria-live="polite">{n ? <>Dai tuoi giudizi, per te pesa di più: <b>{PARTS[top[1]][0].toLowerCase()}</b>. <button type="button" onClick={() => setVotes({})}>Ricomincia</button></> : 'Tocca la spunta o la croce accanto a un’azienda. La tacca segna il peso di partenza.'}</p>
      </div>
    </div>
  );
}
