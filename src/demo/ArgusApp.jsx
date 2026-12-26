import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Icon } from './Icon.jsx';
import { ART } from './art.js';
import { bring, flow, frameTop, getY, setY, toTop } from './flow.js';
import { SCENARIOS, ORDER, PARTS, score, learn, matchScenario } from './argus-data.js';

const num = (v) => v.toFixed(2).replace('.', ',');
const grade = (s) => (s >= 85 ? 'Eccellente' : s >= 75 ? 'Buona' : s >= 65 ? 'Discreta' : 'Parziale');
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function Status({ c }) { return c.ok ? <span class="ax-tag ok">In linea</span> : <span class="ax-tag warn">Da verificare</span>; }
function Vote({ c, votes, vote, big }) {
  const v = votes[c.id];
  return (
    <span class={big ? 'ax-votes big' : 'ax-votes'}>
      <button type="button" class="yes" aria-pressed={v === 1} aria-label={`Conferma ${c.name}`} title="Conferma" onClick={() => vote(c.id, 1)}><Icon n="check" /><span class="lb">{v === 1 ? 'Confermata' : 'Conferma'}</span></button>
      <button type="button" class="no" aria-pressed={v === -1} aria-label={`Scarta ${c.name}`} title="Scarta" onClick={() => vote(c.id, -1)}><Icon n="x" /><span class="lb">{v === -1 ? 'Scartata' : 'Scarta'}</span></button>
    </span>
  );
}

export default function ArgusApp({ start, onTask = () => {}, onDeep = () => {}, back }) {
  const [view, setView] = useState({ n: 'home' });
  const [key, setKey] = useState(null);
  const [text, setText] = useState('');
  const [step, setStep] = useState(0);
  const [more, setMore] = useState(false);
  const [all, setAll] = useState(false);
  const [votes, setVotes] = useState({});
  const [weights, setWeights] = useState(PARTS.map((p) => p[1]));
  const [judged, setJudged] = useState(0);
  const [min, setMin] = useState(0);
  const [params, setParams] = useState(false);
  const [notes, setNotes] = useState([]);
  const [cmd, setCmd] = useState('');
  const [near, setNear] = useState(false);
  const [asked, setAsked] = useState('');
  const [past, setPast] = useState([]);
  const [toast, setToast] = useState('');
  const places = useRef(null), spots = useRef({}), found = useRef(), lista = useRef();
  const body = useRef(), end = useRef(), timers = useRef([]), field = useRef();
  const sc = key && SCENARIOS[key];
  const steps = sc ? ['Leggo la richiesta e fisso i criteri', `Cerco in registri, siti e notizie`, `Leggo ${sc.read} aziende`, 'Controllo identità e fonti', 'Calcolo l’affinità'] : [];

  const pool = useMemo(() => (sc ? sc.companies.slice(0, more ? 7 : 6) : []), [sc, more]);
  const ranked = useMemo(() => pool.map((c) => ({ ...c, s: score(c.parts, weights) })).sort((a, b) => (judged ? (votes[a.id] === -1) - (votes[b.id] === -1) : 0) || b.s - a.s), [pool, weights, judged]);
  const live = ranked.filter((c) => c.s >= min);
  const nVotes = Object.values(votes).filter(Boolean).length;

  // keep: torna al punto in cui si era; quiet: arrivo da un link, il tasto indietro deve uscire dalla pagina
  const go = (v, { keep, quiet } = {}) => { spots.current[view.n] = getY(body.current); setView(v); if (v.n !== 'home' && !quiet) onDeep(); requestAnimationFrame(() => { const y = spots.current[v.n]; keep && y != null ? setY(body.current, y) : toTop(body.current); body.current?.focus({ preventScroll: true }); }); };
  const toRun = () => go({ n: 'run' }, { keep: true });
  if (back) back.current = () => { if (view.n === 'home') return 'fuori'; if (view.n === 'company' || (view.n === 'report' && sc && step >= 5)) { toRun(); return 'dentro'; } go({ n: 'home' }); return 'inizio'; };
  const say = (t) => { setToast(t); clearTimeout(timers.toast); timers.toast = setTimeout(() => setToast(''), 2600); };

  function run(k, q, exact, quiet) {
    timers.current.forEach(clearTimeout); timers.current = [];
    setKey(k); setAsked(q); setNear(!exact); setStep(0); setMore(false); setAll(false); setVotes({}); setWeights(PARTS.map((p) => p[1])); setJudged(0); setMin(0); setParams(false); setNotes([]);
    setPast((p) => [{ k, q }, ...p.filter((x) => x.q !== q)].slice(0, 6));
    go({ n: 'run' }, { quiet }); onTask('cerca');
    const pace = reduce() ? 60 : 720;
    for (let i = 1; i <= 5; i++) timers.current.push(setTimeout(() => setStep(i), pace * i));
  }
  const submit = (e) => { e?.preventDefault(); const q = text.trim(); if (!q) return; const m = matchScenario(q); run(m.key, q, m.exact); };
  useEffect(() => { if (start && SCENARIOS[start]) { let q = null; try { q = sessionStorage.getItem('sift-q'); sessionStorage.removeItem('sift-q'); } catch {} q = q || SCENARIOS[start].query; setText(q); run(start, q, matchScenario(q).exact, true); } }, [start]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  // Quando la lista è pronta la si porta in vista, se intanto non si è già scorso altrove
  useEffect(() => { if (step === 5 && view.n === 'run' && (flow() ? Math.abs(scrollY - frameTop()) < 220 : body.current.scrollTop < 60)) bring(found.current, body.current); }, [step]);
  useEffect(() => { if (view.n === 'run' && notes.length) bring(end.current?.previousElementSibling, body.current, flow() ? 'center' : 'end'); }, [notes]);
  // Quando la lista cambia ordine ogni riga scivola dal posto di prima a quello nuovo
  useLayoutEffect(() => { const rows = [...(lista.current?.children || [])], old = places.current; places.current = rows.length ? new Map(rows.map((li) => [li.dataset.id, li.offsetTop])) : null; if (!old || reduce()) return; rows.forEach((li) => { const d = old.get(li.dataset.id) - li.offsetTop; if (d) li.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.16, 1, .3, 1)' }); }); }, [ranked, all, min, view.n, step]);

  const vote = (id, v) => { setVotes((o) => { const n = { ...o, [id]: o[id] === v ? 0 : v }; return n; }); };
  const reorder = () => { setWeights(learn(pool, votes)); setJudged(nVotes); say('Lista riordinata con i tuoi giudizi'); onTask('giudica'); if (flow()) requestAnimationFrame(toList); };
  const open = (c) => { go({ n: 'company', id: c.id }); onTask('scheda'); };
  const report = () => { go({ n: 'report' }); if (sc && step >= 5) onTask('report'); };
  const reply = (q, a, link) => setNotes((n) => [...n, { q, a, link }]);
  const toList = () => bring(lista.current, body.current);

  function command(e) {
    e?.preventDefault(); const q = cmd.trim(); if (!q) return; setCmd(''); exec(q);
  }
  function exec(q) {
    const t = q.toLowerCase(); const hit = ranked.find((c) => t.includes(c.name.toLowerCase().split(' ')[0])); const n = t.match(/\b([1-9]\d)\b/);
    if (/report/.test(t)) return report();
    if (/(scarta|togli)/.test(t) && hit) { setVotes((o) => ({ ...o, [hit.id]: -1 })); return reply(q, `Ho scartato ${hit.name}. Premi “Riordina” per aggiornare la lista.`, true); }
    if (/apri/.test(t)) return open(hit || live[0]);
    if (n) { const m = +n[1], k = ranked.filter((c) => c.s >= m).length; setMin(m); setAll(true); return reply(q, `Mostro solo le aziende con affinità da ${m} in su: ${k === 1 ? 'ne resta una' : `ne restano ${k}`}.`, true); }
    if (/tutt/.test(t)) { setMin(0); setAll(true); return reply(q, 'Ho tolto il filtro: vedi di nuovo tutta la lista.', true); }
    reply(q, 'In questa demo so filtrare per affinità, aprire o scartare un’azienda e preparare il report. Prova con “Solo da 80 in su”.');
  }

  const cur = view.n === 'company' && ranked.find((c) => c.id === view.id); const at = cur ? ranked.indexOf(cur) : -1;
  const copyCrm = async (c) => { const t = `${c.name}\nSede: ${c.city}, ${c.region}\nSettore: ${c.sector}\nAffinità: ${c.s}/100\nPerché: ${c.why}\nCome proporsi: ${c.angle}`; try { await navigator.clipboard.writeText(t); say('Scheda copiata negli appunti'); } catch { say('Il browser non permette di copiare'); } };
  const confirmed = ranked.filter((c) => votes[c.id] !== -1).slice(0, 5);

  return (
    <div class="ax">
      <nav class="ax-side" aria-label="Argus">
        <img src={`${import.meta.env.BASE_URL}argus-logo.webp`} width="30" height="30" alt="Argus" />
        <div>
          <button type="button" class="new" aria-label="Nuova ricerca" title="Nuova ricerca" aria-current={view.n === 'home' ? 'page' : undefined} onClick={() => { setText(''); go({ n: 'home' }); }}><Icon n="plus" /><span class="lb">Nuova</span></button>
          <button type="button" aria-label="Le tue ricerche" title="Le tue ricerche" aria-current={view.n === 'past' ? 'page' : undefined} onClick={() => go({ n: 'past' })}><Icon n="search" /><span class="lb">Ricerche</span></button>
          <button type="button" aria-label="Report" title="Report" aria-current={view.n === 'report' ? 'page' : undefined} onClick={report}><Icon n="doc" /><span class="lb">Report</span></button>
        </div>
      </nav>
      <div class="ax-main" ref={body} tabIndex={-1} data-scorre>
        {view.n === 'home' && (
          <div class="ax-home">
            <h2>Che cosa <mark>cerchi?</mark></h2>
            <p>Descrivi con parole tue l’azienda ideale: la trasformo in una ricerca.</p>
            <form class="ax-box" onSubmit={submit}>
              <label class="sr" for="ax-q">Descrivi l’azienda che cerchi</label>
              <textarea id="ax-q" ref={field} rows={3} value={text} onInput={(e) => setText(e.currentTarget.value)} enterkeyhint="search" onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.currentTarget.blur(); submit(e); } }} placeholder="Per esempio: produttori di imballaggi compostabili nel Nord Italia, con fatturato tra 2 e 10 milioni…" />
              <div class="ax-row end"><button class="ax-btn" disabled={!text.trim()}>Invia <Icon n="send" s={18} /></button></div>
            </form>
            <h3>Oppure parti da qui</h3>
            <div class="ax-starts">
              {ORDER.map((k) => <button type="button" key={k} onClick={() => { setText(SCENARIOS[k].query); if (flow()) run(k, SCENARIOS[k].query, true); else field.current?.focus({ preventScroll: true }); }}><span class="ax-art" dangerouslySetInnerHTML={{ __html: ART[k] }} /><b>{SCENARIOS[k].label}</b><span>{SCENARIOS[k].hint}</span></button>)}
            </div>
          </div>
        )}

        {view.n === 'run' && sc && (
          <div class="ax-run">
            <header class="ax-top"><button type="button" class="ax-ic" aria-label="Torna all’inizio" onClick={() => go({ n: 'home' })}><Icon n="back" /></button><h2>{sc.title}</h2>{step >= 5 && <button type="button" class="ax-btn line" onClick={report}><Icon n="doc" s={18} /> Report</button>}</header>
            <div class="ax-chat">
              <p class="ax-me">{asked}</p>
              <div class="ax-say"><b>Argus</b>
                {near && <p class="ax-note">Questa demo usa ricerche già pronte: ti mostro la più vicina alla tua.</p>}
                <blockquote>Ho capito così: {sc.got}</blockquote>
                <button type="button" class="ax-text" aria-expanded={params} onClick={() => setParams(!params)}><Icon n="sliders" s={18} /> {params ? 'Chiudi i parametri' : 'Apri i parametri'}</button>
                {params && <dl class="ax-params">{sc.params.map(([k, v, o]) => <div key={k}><dt>{k}</dt><dd>{v}</dd><span>{o === 'tu' ? 'detto da te' : 'dedotto da Argus'}</span></div>)}</dl>}
              </div>
              {step < 5 ? (
                <ol class="ax-steps" aria-live="polite">{steps.slice(0, step + 1).map((t, i) => <li key={t} class={i < step ? 'done' : 'now'}>{i < step ? <Icon n="check" s={16} /> : <i />}{t}</li>)}</ol>
              ) : (
                <div class="ax-say res" ref={found}><b>Argus</b>
                  <p>Ho trovato {pool.length} aziende, {pool.filter((c) => c.ok).length} in linea con i criteri. Per le altre ti segnalo che cosa verificare.</p>
                  <ul class="ax-list" ref={lista}>
                    {(all ? live : live.slice(0, 5)).map((c, i) => (
                      <li key={c.id} data-id={c.id} data-v={votes[c.id] || 0}>
                        <button type="button" class="ax-open" onClick={() => open(c)} aria-label={`Apri la scheda di ${c.name}`}>
                          <span class="pos">{String(i + 1).padStart(2, '0')}</span>
                          <span class="who"><span><b>{c.name}</b> <i>{c.city}, {c.land}</i></span><span class="why"><Status c={c} /><em>{c.why}</em></span></span>
                          <span class="pt" title={`Affinità ${c.s} su 100`}><b>{c.s}</b><s style={{ '--s': c.s / 100 }} /></span>
                        </button>
                        <Vote c={c} votes={votes} vote={vote} />
                      </li>
                    ))}
                    {!live.length && <li class="none">Nessuna azienda con affinità da {min} in su. <button type="button" class="ax-text" onClick={() => setMin(0)}>Togli il filtro</button></li>}
                  </ul>
                  <div class={nVotes > 0 && nVotes !== judged ? 'ax-bar wait' : 'ax-bar'}>
                    {nVotes > 0 && nVotes !== judged ? <><span>{nVotes === 1 ? '1 giudizio' : `${nVotes} giudizi`}</span><button type="button" class="ax-btn" onClick={reorder}>Riordina</button></> : <span>{judged ? `Pesi adattati ai tuoi giudizi (${judged})` : 'Conferma o scarta: la lista impara da te'}</span>}
                    <span class="sp" />
                    {!more && <button type="button" class="ax-btn line" onClick={() => { setMore(true); setAll(true); say(`${sc.companies[6].name} aggiunta alla lista`); }}>Trova altre aziende</button>}
                    {live.length > 5 && <button type="button" class="ax-text" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Mostra le prime 5' : `Mostra tutte (${live.length})`}</button>}
                  </div>
                </div>
              )}
              {notes.map((m, i) => <div key={i}><p class="ax-me">{m.q}</p><div class="ax-say"><b>Argus</b><p>{m.a}</p>{m.link && <button type="button" class="ax-text link" onClick={toList}><Icon n="up" s={18} /> Vai alla lista</button>}</div></div>)}
              <div ref={end} />
            </div>
            {step >= 5 && (
              <form class="ax-dock" onSubmit={command}>
                <div class="ax-chips">{['Solo da 80 in su', 'Apri la prima', 'Prepara il report'].map((t) => <button type="button" key={t} onClick={() => exec(t)}>{t}</button>)}</div>
                <div class="ax-box row"><label class="sr" for="ax-c">Scrivi ad Argus</label><input id="ax-c" enterkeyhint="send" autocomplete="off" value={cmd} onInput={(e) => setCmd(e.currentTarget.value)} placeholder="Chiedi ad Argus: filtra, apri una scheda, prepara il report…" /><button class="ax-btn" disabled={!cmd.trim()} aria-label="Invia"><Icon n="send" s={18} /></button></div>
              </form>
            )}
          </div>
        )}

        {cur && (
          <article class="ax-co">
            <header>
              <div class="ax-row tit"><button type="button" class="ax-ic" aria-label="Torna alla lista" onClick={toRun}><Icon n="back" /></button><h2>{cur.name}</h2></div>
              <p>{cur.angle}</p>
              <div class="ax-row act"><button type="button" class="ax-ic" disabled={at === 0} aria-label="Azienda precedente" onClick={() => open(ranked[at - 1])}><Icon n="up" /></button><button type="button" class="ax-ic" disabled={at === ranked.length - 1} aria-label="Azienda successiva" onClick={() => open(ranked[at + 1])}><Icon n="down" /></button><span class="ax-at">{at + 1} di {ranked.length}</span><Vote c={cur} votes={votes} vote={vote} big /></div>
            </header>
            <div class="ax-cols">
              <div>
                <p class="ax-meta"><Status c={cur} /> {cur.city}, {cur.region} <span class="ax-url">{cur.site}</span></p>
                <h3>Perché è in lista</h3><p>{cur.why}</p>
                <h3>Profilo dell’azienda</h3><p>{cur.profile}</p>
                <dl class="ax-facts">{[['Settore', cur.sector], ['Sede', `${cur.city}, ${cur.region}`], ['Dipendenti', cur.emp], ['Fatturato', cur.rev], ['Fondata', cur.year], ['Modello di business', cur.model]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
                <p><b>Prodotti e servizi:</b> {cur.prod}</p>
                <p><b>Esigenza probabile:</b> {cur.need}</p>
                <h3>Segnali</h3>
                {cur.signals.length ? <ul class="ax-sig">{cur.signals.map((x) => <li key={x.t}><time>{x.d}</time><span>{x.t}<small>Fonte: {x.src}</small></span></li>)}</ul> : <p>Nessun segnale negli ultimi dodici mesi.</p>}
                <h3>Da verificare</h3>
                {cur.check.length ? <ul class="ax-check">{cur.check.map((x) => <li key={x}>{x}</li>)}</ul> : <p>Niente da verificare.</p>}
              </div>
              <aside>
                <section><h3>Quanto è in linea</h3>
                  <div class="ax-score"><b>{cur.s}</b><span>/100</span><p>Affinità con la ricerca<strong>{grade(cur.s)}</strong></p></div>
                  {judged > 0 && <p class="ax-learn">Pesi adattati ai tuoi giudizi ({judged})</p>}
                  <ul class="ax-parts">{PARTS.map(([l], i) => <li key={l}><span>{l}</span><s style={{ '--s': cur.parts[i] }} /><b>{num(cur.parts[i])}</b></li>)}</ul>
                </section>
                <section><h3>Contatti e decisori</h3>
                  <dl class="ax-cont"><dt>Direzione acquisti</dt><dd>acquisti@{cur.site}</dd><dt>Centralino</dt><dd>+39 000 000 0101</dd></dl>
                  <button type="button" class="ax-btn line" onClick={() => copyCrm(cur)}><Icon n="copy" s={18} /> Copia per CRM</button>
                </section>
              </aside>
            </div>
          </article>
        )}

        {view.n === 'past' && (
          <div class="ax-page"><h2>Le tue ricerche</h2>
            {past.length ? <ul class="ax-past">{past.map((p) => <li key={p.q}><button type="button" onClick={() => { if (p.k === key && p.q === asked) toRun(); else run(p.k, p.q, matchScenario(p.q).exact); }}><b>{SCENARIOS[p.k].title}</b><span>{p.q}</span></button></li>)}</ul> : <p>Qui trovi le ricerche che fai. Per ora non ce ne sono.</p>}
            {!past.length && <button type="button" class="ax-btn" onClick={() => go({ n: 'home' })}>Inizia una ricerca</button>}
          </div>
        )}

        {view.n === 'report' && (
          <div class="ax-page rep">
            {sc && step >= 5 ? (<>
              <div class="ax-row"><button type="button" class="ax-ic" aria-label="Torna alla lista" onClick={toRun}><Icon n="back" /></button><span class="sp" /><button type="button" class="ax-btn line" onClick={() => say('Nella demo l’esportazione è disattivata')}>Esporta in Word o PDF</button></div>
              <article class="ax-doc">
                <h2>{sc.title}</h2><p class="q">“{asked}”</p>
                <dl><div><dt>Aziende lette</dt><dd>{sc.read}</dd></div><div><dt>In lista</dt><dd>{pool.length}</dd></div><div><dt>In linea</dt><dd>{pool.filter((c) => c.ok).length}</dd></div><div><dt>Affinità media</dt><dd>{Math.round(ranked.reduce((a, c) => a + c.s, 0) / ranked.length)}</dd></div></dl>
                <h3>In sintesi</h3><p>L’azienda più vicina alla richiesta è {confirmed[0]?.name}, con affinità {confirmed[0]?.s}. {confirmed[0]?.why}</p>
                <h3>Da dove partire</h3>
                <ol>{confirmed.map((c) => <li key={c.id}><b>{c.name}, {c.s}</b><p>{c.angle}</p></li>)}</ol>
                <h3>Da verificare prima di scrivere</h3><ul>{pool.filter((c) => c.check.length && votes[c.id] !== -1).map((c) => <li key={c.id}>{c.name}: {c.check[0]}</li>)}</ul>
              </article></>) : (<><h2>Report</h2><p>Il report nasce da una ricerca. Fanne una e poi torna qui.</p><button type="button" class="ax-btn" onClick={() => go({ n: 'home' })}>Inizia una ricerca</button></>)}
          </div>
        )}
      </div>
      <div class={toast ? 'ax-toast on' : 'ax-toast'} role="status">{toast}</div>
    </div>
  );
}
