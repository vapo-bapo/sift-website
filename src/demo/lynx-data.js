// Dati della demo di Lynx. Aziende, numeri e fonti sono inventati.
const initials = (n) => n.split(' ').filter((w) => w.length > 2).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const it = (v) => String(v).replace('.', ',');
const rev = (from, ...v) => v.map((x, i) => ({ y: from + i, v: x }));

function mk(o) {
  const r = o.revenue, s = o.staff, a = r.at(-1), b = r.at(-2), sa = s.at(-1), sb = s.at(-2);
  const d = (x, y) => { const k = ((x - y) / y) * 100; return `${k >= 0 ? '+' : '−'}${it(Math.abs(k).toFixed(1))}%`; };
  return {
    initials: initials(o.name), id: o.id, ...o,
    kpi: [
      { l: 'Fatturato', v: `${it(a.v)} M€`, n: 1, note: `${a.y}, ${d(a.v, b.v)} sul ${b.y}` },
      { l: 'Dipendenti', v: String(sa.v), n: 1, note: `${sa.y}, ${d(sa.v, sb.v)} sul ${sb.y}` },
      { l: 'Vendite all’estero', v: `${o.exp.share}%`, n: 3, note: 'valore dichiarato' },
      { l: 'Attiva dal', v: String(o.year), n: 1, note: `${2026 - o.year} anni di attività` },
    ],
    sources: [
      { n: 1, t: 'Registro imprese', d: `Bilancio ${a.y} e visura camerale`, when: '30 set 2026' },
      { n: 2, t: o.site, d: 'Pagine “Azienda” e “Prodotti”', when: '12 dic 2026' },
      { n: 3, t: 'Presentazione aziendale', d: 'Documento pubblico, sezione mercati', when: '15 giu 2026' },
      ...o.signals.map((x, i) => ({ n: i + 4, t: x.src, d: x.t, when: x.d })),
    ],
    signals: o.signals.map((x, i) => ({ ...x, n: i + 4 })),
  };
}

const list = [
  mk({ id: 'tramonte', name: 'Officine Tramonte', legal: 'Officine Tramonte S.r.l.', city: 'Schio', prov: 'Vicenza', land: 'Italia', sector: 'macchine per la tostatura del caffè', site: 'tramonte.example', year: 1978, vat: '00000000101', hot: true,
    brief: 'Costruisce tostatrici industriali da 15 a 240 chili per ciclo. Vende soprattutto all’estero e nel 2025 ha superato i 18 milioni di fatturato.',
    who: ['Due linee di prodotto: tostatrici a tamburo e impianti completi, dal caffè verde al silo.', 'Progetta e monta tutto nello stabilimento di Schio. Le lavorazioni meccaniche sono in parte affidate a officine della zona.'],
    lead: ['Nel 2024 la seconda generazione è entrata nel consiglio di amministrazione.', 'La direzione commerciale è divisa in due: Europa e resto del mondo.'],
    registry: [['Forma giuridica', 'Società a responsabilità limitata'], ['Capitale sociale', '500.000 €'], ['Sede legale', 'Schio (VI)'], ['Unità locali', '2'], ['Stato', 'Attiva'], ['Attività', 'Macchine per l’industria alimentare']],
    sell: { good: ['Cresce da quattro anni di fila', 'Investe: magazzino automatico in costruzione', 'Usa ancora quadri elettrici di un solo fornitore'], care: ['Decisioni lente: servono due firme oltre i 50.000 €', 'Molto legata ai fornitori della zona'], when: 'Entro febbraio: il magazzino apre in primavera e i contratti si chiudono prima.' },
    revenue: rev(2021, 9.8, 11.4, 12.9, 14.2, 18.3), staff: rev(2022, 51, 55, 58, 64),
    figures: 'Il salto del 2025 arriva da due impianti completi consegnati in Asia. Senza quei due ordini la crescita sarebbe stata intorno all’11%.',
    exp: { share: 78, rows: [['Germania', 21], ['Stati Uniti', 17], ['Corea del Sud', 14], ['Francia', 11], ['Altri paesi', 15]] },
    products: [['Tostatrici a tamburo', 'Da 15 a 240 kg per ciclo, a gas o elettriche'], ['Impianti completi', 'Pulitura, tostatura, silo e trasporto'], ['Ricambi e assistenza', 'Contratti annuali con visita programmata']],
    where: [['Punto forte', 'Medie torrefazioni europee, dove la concorrenza è soprattutto tedesca'], ['Punto debole', 'Piccole tostatrici da negozio: gamma assente'], ['Certificazioni', 'Qualità e sicurezza macchine, rinnovate nel 2025']],
    relations: [['Fornitore', 'Bassi Quadri, automazione'], ['Fornitore', 'Fonderia Leogra, tamburi in ghisa'], ['Distributore', 'Kaffeetechnik Nord, Germania'], ['Concorrente', 'Rosterwerk, Stoccarda']],
    signals: [{ d: '9 dic 2026', t: 'Cerca un responsabile automazione', src: 'Annuncio di lavoro' }, { d: '21 nov 2026', t: 'Avviati i lavori del magazzino automatico', src: 'Stampa locale' }, { d: '8 ott 2026', t: 'Consegnato un impianto completo a Seul', src: 'Sito aziendale' }, { d: '14 lug 2026', t: 'Ottenuto un credito per macchinari 4.0', src: 'Registro degli aiuti' }],
    deep: [
      { q: 'Quando conviene contattarli?', a: 'Entro febbraio 2027. Il magazzino automatico è in costruzione da novembre [5] e stanno cercando un responsabile automazione [4]: le scelte sui fornitori si fanno in queste settimane.' },
      { q: 'Quanto dipendono dall’Asia?', a: 'Corea del Sud vale il 14% delle vendite dichiarate [3]. Il peso reale nel 2025 è probabilmente più alto, perché due impianti completi sono andati in Asia [6]. Il dato per paese del 2025 non è pubblico.' },
      { q: 'Chi firma le spese importanti?', a: 'Dallo statuto risultano due firme oltre i 50.000 € [1]. Non ho trovato fonti pubbliche sul ruolo dell’ufficio acquisti.' },
    ],
    missing: ['Vendite 2025 divise per paese: il dato più recente è del 2024.', 'Nome del responsabile acquisti: nessuna fonte pubblica.'],
  }),
  mk({ id: 'rosterwerk', name: 'Rosterwerk', legal: 'Rosterwerk GmbH', city: 'Stoccarda', prov: 'Baden-Württemberg', land: 'Germania', sector: 'tostatrici industriali', site: 'rosterwerk.example', year: 1959, vat: 'DE 000000102',
    brief: 'È il nome più noto in Europa per gli impianti di grande capacità. Dal 2024 cresce più nell’assistenza che nella vendita di macchine.',
    who: ['Impianti da 200 a 600 chili per ciclo per grandi torrefazioni.', 'Tre stabilimenti, di cui uno dedicato ai ricambi.'], lead: ['Controllata da una fondazione familiare dal 2011.'],
    registry: [['Forma giuridica', 'GmbH'], ['Sede legale', 'Stoccarda'], ['Unità locali', '3'], ['Stato', 'Attiva'], ['Attività', 'Impianti per alimentari']],
    sell: { good: ['Budget di manutenzione alto', 'Apre a fornitori esteri per la prima volta'], care: ['Gare formali e tempi lunghi'], when: 'Dopo marzo, quando chiude il bando per i nuovi fornitori.' },
    revenue: rev(2021, 58, 61, 63.5, 66.2, 67.9), staff: rev(2022, 282, 288, 295, 301), figures: 'Crescita stabile fra il 2% e il 5% l’anno. L’assistenza vale ormai un terzo dei ricavi.',
    exp: { share: 64, rows: [['Stati Uniti', 19], ['Italia', 12], ['Brasile', 11], ['Altri paesi', 22]] },
    products: [['Impianti di grande capacità', 'Da 200 a 600 kg per ciclo'], ['Assistenza', 'Contratti pluriennali']], where: [['Punto forte', 'Grandi torrefazioni'], ['Punto debole', 'Consegne oltre i dodici mesi']],
    relations: [['Concorrente', 'Officine Tramonte, Schio'], ['Cliente', 'Tre gruppi europei del caffè']],
    signals: [{ d: '2 dic 2026', t: 'Aperto il bando per nuovi fornitori', src: 'Sito aziendale' }, { d: '17 set 2026', t: 'Nuovo centro ricambi a Trieste', src: 'Stampa di settore' }],
    deep: [{ q: 'Che cosa cercano i nuovi fornitori?', a: 'Il bando cita automazione e carpenteria [4]. I requisiti completi si scaricano dopo la registrazione.' }], missing: ['Utile 2025: bilancio completo non ancora pubblicato.'] }),
  mk({ id: 'caffe-sorgente', name: 'Torrefazione Sorgente', legal: 'Sorgente S.p.A.', city: 'Trieste', prov: 'Trieste', land: 'Italia', sector: 'caffè tostato', site: 'sorgente.example', year: 1948, vat: '00000000103',
    brief: 'Torrefazione con marchio proprio, forte nei bar del Nord Est. Sta spostando le vendite verso le capsule.',
    who: ['Vende a circa 2.600 bar e a tre catene di supermercati.', 'Tosta nel porto di Trieste, vicino ai magazzini del caffè verde.'], lead: ['Terza generazione alla guida dal 2019.'],
    registry: [['Forma giuridica', 'Società per azioni'], ['Capitale sociale', '2.000.000 €'], ['Sede legale', 'Trieste'], ['Stato', 'Attiva'], ['Attività', 'Lavorazione del caffè']],
    sell: { good: ['Nuova linea capsule in valutazione'], care: ['Margini in calo per il prezzo del caffè verde'], when: 'Nel primo trimestre, prima del nuovo listino.' },
    revenue: rev(2021, 24.1, 27.8, 30.2, 31, 33.4), staff: rev(2022, 98, 101, 103, 104), figures: 'I ricavi salgono con i prezzi, i volumi sono quasi fermi.',
    exp: { share: 29, rows: [['Austria', 12], ['Slovenia', 9], ['Altri paesi', 8]] },
    products: [['Caffè per bar', 'Miscele in grani'], ['Capsule', 'Compatibili, prodotte da terzi']], where: [['Punto forte', 'Bar del Nord Est'], ['Punto debole', 'Vendita online']],
    relations: [['Fornitore', 'Officine Tramonte, tostatrici']], signals: [{ d: '27 nov 2026', t: 'Cerca un tecnico per linea capsule', src: 'Annuncio di lavoro' }, { d: '5 ott 2026', t: 'Aumento di listino del 6%', src: 'Stampa di settore' }],
    deep: [{ q: 'Produrranno le capsule in casa?', a: 'È probabile ma non confermato: cercano un tecnico per una linea capsule [4], mentre oggi il sito parla di produzione esterna [2].' }], missing: ['Volumi in tonnellate dopo il 2023.'] }),
  mk({ id: 'lyon-torref', name: 'Atelier Torréfact', legal: 'Atelier Torréfact SAS', city: 'Lione', prov: 'Rodano', land: 'Francia', sector: 'tostatrici da laboratorio', site: 'torrefact.example', year: 2012, vat: 'FR 000000104',
    brief: 'Costruisce piccole tostatrici elettriche per laboratori e scuole. Cresce in fretta, partendo da numeri piccoli.',
    who: ['Macchine da 1 a 10 chili, tutte elettriche.'], lead: ['Due fondatori, ancora alla guida.'], registry: [['Forma giuridica', 'SAS'], ['Sede legale', 'Lione'], ['Stato', 'Attiva'], ['Attività', 'Macchine per alimentari']],
    sell: { good: ['Raccolta di capitale chiusa in ottobre'], care: ['Poca struttura per grandi forniture'], when: 'Subito: stanno scegliendo i fornitori per il 2027.' },
    revenue: rev(2021, 1.1, 1.9, 2.8, 3.7, 5.2), staff: rev(2022, 12, 17, 22, 29), figures: 'Ricavi quasi quintuplicati in quattro anni.', exp: { share: 41, rows: [['Belgio', 14], ['Svizzera', 13], ['Italia', 8], ['Altri paesi', 6]] },
    products: [['Tostatrici elettriche', 'Da 1 a 10 kg']], where: [['Punto forte', 'Scuole e laboratori']], relations: [['Investitore', 'Fondo regionale']],
    signals: [{ d: '19 ott 2026', t: 'Raccolti 2,5 milioni di capitale', src: 'Stampa di settore' }], deep: [{ q: 'Come useranno il capitale?', a: 'Dichiarano una macchina da 20 chili e una rete di assistenza [4]. Non ci sono date pubbliche.' }], missing: ['Bilancio 2025 in forma abbreviata: margini non visibili.'] }),
  mk({ id: 'quadri-bassi', name: 'Bassi Quadri', legal: 'Bassi Quadri S.r.l.', city: 'Brescia', prov: 'Brescia', land: 'Italia', sector: 'quadri elettrici', site: 'bassiquadri.example', year: 1991, vat: '00000000105',
    brief: 'Quadri elettrici e software di controllo per costruttori di macchine. Il primo cliente vale quasi un quarto dei ricavi.', who: ['Progetta e cabla quadri su disegno del cliente.'], lead: ['Un solo socio di maggioranza.'], registry: [['Forma giuridica', 'S.r.l.'], ['Sede legale', 'Brescia'], ['Stato', 'Attiva'], ['Attività', 'Apparecchi elettrici']],
    sell: { good: ['Cerca nuovi settori'], care: ['Dipende da pochi clienti'], when: 'Prima dell’estate.' }, revenue: rev(2021, 6.2, 6.9, 7.1, 7, 7.4), staff: rev(2022, 39, 40, 41, 41), figures: 'Ricavi stabili, margine in lieve calo.', exp: { share: 12, rows: [['Germania', 8], ['Altri paesi', 4]] },
    products: [['Quadri su misura', 'Fino a 630 A']], where: [['Punto forte', 'Macchine alimentari']], relations: [['Cliente', 'Officine Tramonte, Schio']], signals: [{ d: '11 set 2026', t: 'Rinnovata la certificazione di qualità', src: 'Ente certificatore' }], deep: [{ q: 'Quanto pesa il primo cliente?', a: 'La nota integrativa indica il 23% dei ricavi [1], senza farne il nome.' }], missing: ['Elenco clienti non pubblico.'] }),
  mk({ id: 'alpenkaffee', name: 'Alpenkaffee', legal: 'Alpenkaffee AG', city: 'Zurigo', prov: 'Zurigo', land: 'Svizzera', sector: 'caffè tostato', site: 'alpenkaffee.example', year: 1983, vat: 'CHE 000.000.106',
    brief: 'Torrefazione svizzera che rifornisce uffici e hotel. Ha annunciato il passaggio a tostatrici elettriche entro il 2028.', who: ['Vende soprattutto con abbonamenti alle aziende.'], lead: ['Direzione esterna alla famiglia dal 2021.'], registry: [['Forma giuridica', 'AG'], ['Sede legale', 'Zurigo'], ['Stato', 'Attiva'], ['Attività', 'Lavorazione del caffè']],
    sell: { good: ['Piano di elettrificazione pubblico'], care: ['Fornitori scelti ogni tre anni'], when: 'Nel 2027: la gara è attesa in autunno.' }, revenue: rev(2021, 19, 20.6, 22, 23.1, 23.9), staff: rev(2022, 66, 68, 71, 72), figures: 'Crescita regolare, sostenuta dagli abbonamenti.', exp: { share: 8, rows: [['Austria', 5], ['Germania', 3]] },
    products: [['Abbonamenti per uffici', 'Macchina e caffè inclusi']], where: [['Punto forte', 'Uffici e hotel']], relations: [['Fornitore', 'Rosterwerk, Stoccarda']], signals: [{ d: '6 nov 2026', t: 'Piano per tostatrici elettriche entro il 2028', src: 'Rapporto annuale' }], deep: [{ q: 'Quante macchine cambieranno?', a: 'Il rapporto parla di quattro tostatrici [4]. Modelli e fornitori non sono indicati.' }], missing: ['Importo previsto per il piano.'] }),
  mk({ id: 'donau-roest', name: 'Donau Rösterei', legal: 'Donau Rösterei GmbH', city: 'Vienna', prov: 'Vienna', land: 'Austria', sector: 'caffè tostato', site: 'donauroest.example', year: 2004, vat: 'ATU 00000107',
    brief: 'Torrefazione viennese di media dimensione, con dodici caffetterie proprie.', who: ['Vende metà del caffè nelle proprie caffetterie.'], lead: ['Fondatrice ancora alla guida.'], registry: [['Forma giuridica', 'GmbH'], ['Sede legale', 'Vienna'], ['Stato', 'Attiva'], ['Attività', 'Lavorazione del caffè']],
    sell: { good: ['Due aperture previste nel 2027'], care: ['Preferisce fornitori austriaci'], when: 'In primavera.' }, revenue: rev(2021, 7.1, 8.8, 9.6, 10.4, 11.2), staff: rev(2022, 84, 92, 101, 110), figures: 'Cresce con le aperture.', exp: { share: 6, rows: [['Germania', 6]] },
    products: [['Miscele e monorigine', 'In grani']], where: [['Punto forte', 'Caffetterie a Vienna']], relations: [['Fornitore', 'Atelier Torréfact, Lione']], signals: [{ d: '30 ott 2026', t: 'Affittati due nuovi locali', src: 'Stampa locale' }], deep: [{ q: 'Serviranno nuove tostatrici?', a: 'Con due aperture [4] la capacità attuale potrebbe non bastare, ma non ci sono fonti che lo confermino.' }], missing: ['Capacità di tostatura installata.'] }),
  mk({ id: 'fonderia-leogra', name: 'Fonderia Leogra', legal: 'Fonderia Leogra S.r.l.', city: 'Padova', prov: 'Padova', land: 'Italia', sector: 'fusioni in ghisa', site: 'leogra.example', year: 1966, vat: '00000000108',
    brief: 'Fusioni in ghisa per macchine alimentari e agricole. Ha un forno nuovo dal 2025.', who: ['Lotti piccoli e medi, da 20 a 900 chili.'], lead: ['Gestione familiare.'], registry: [['Forma giuridica', 'S.r.l.'], ['Sede legale', 'Padova'], ['Stato', 'Attiva'], ['Attività', 'Fusione di ghisa']],
    sell: { good: ['Capacità libera dopo il nuovo forno'], care: ['Costo dell’energia'], when: 'In qualsiasi momento.' }, revenue: rev(2021, 8.8, 10.1, 9.7, 9.2, 10.6), staff: rev(2022, 57, 56, 55, 58), figures: 'Ricavi tornati a crescere nel 2025.', exp: { share: 18, rows: [['Austria', 10], ['Germania', 8]] },
    products: [['Tamburi e basamenti', 'Ghisa grigia e sferoidale']], where: [['Punto forte', 'Lotti piccoli']], relations: [['Cliente', 'Officine Tramonte, Schio']], signals: [{ d: '3 mar 2026', t: 'In funzione il nuovo forno elettrico', src: 'Stampa locale' }], deep: [{ q: 'Quanta capacità hanno libera?', a: 'Non è dichiarata. Il nuovo forno [4] aumenta la capacità, ma i dipendenti sono cresciuti di poco [1].' }], missing: ['Tonnellate prodotte nel 2025.'] }),
];
const extra = [
  mk({ id: 'silos-reno', name: 'Reno Silos', legal: 'Reno Silos S.r.l.', city: 'Bologna', prov: 'Bologna', land: 'Italia', sector: 'silo e trasporto granaglie', site: 'renosilos.example', year: 1987, vat: '00000000109',
    brief: 'Silo e trasportatori per caffè, cereali e legumi. Lavora spesso insieme ai costruttori di tostatrici.', who: ['Progetta, costruisce e monta in Italia e all’estero.'], lead: ['Due soci operativi.'], registry: [['Forma giuridica', 'S.r.l.'], ['Sede legale', 'Bologna'], ['Stato', 'Attiva'], ['Attività', 'Carpenteria metallica']],
    sell: { good: ['Cerca accordi con costruttori'], care: ['Agenda piena fino a maggio'], when: 'Da giugno.' }, revenue: rev(2021, 11.2, 12, 12.4, 13.3, 14.1), staff: rev(2022, 61, 62, 64, 66), figures: 'Crescita costante.', exp: { share: 37, rows: [['Francia', 15], ['Spagna', 12], ['Altri paesi', 10]] },
    products: [['Silo modulari', 'Da 2 a 80 tonnellate']], where: [['Punto forte', 'Impianti medi']], relations: [['Partner', 'Officine Tramonte, Schio']], signals: [{ d: '16 nov 2026', t: 'Ordini coperti fino a maggio 2027', src: 'Intervista' }], deep: [{ q: 'Con chi lavorano nel caffè?', a: 'Il sito cita costruttori di tostatrici del Veneto [2], senza nomi.' }], missing: ['Referenze nel settore caffè.'] }),
];
export const COMPANIES = list;
export const EXTRA = extra;
export const DOSSIER = list[0];
export const LISTS = [
  { id: 'caffe', name: 'Filiera del caffè', color: '#e9a9a2', dot: '#c96a60', ids: ['tramonte', 'rosterwerk', 'caffe-sorgente', 'lyon-torref', 'alpenkaffee', 'donau-roest'], when: '2 g fa' },
  { id: 'fornitori', name: 'Fornitori da rivedere', color: '#a9cdb9', dot: '#3f8a6a', ids: ['quadri-bassi', 'fonderia-leogra'], when: '6 g fa' },
];
export const CHAPTERS = [
  ['breve', 'In breve', 'Chi è e che cosa fa'], ['camerali', 'Dati camerali', 'Come è registrata'], ['vende', 'Per chi vende', 'Punti a favore, attenzioni e momento giusto'], ['numeri', 'Numeri', 'Bilanci e persone'],
  ['estero', 'Commercio estero', 'Dove finiscono le vendite'], ['cosa', 'Cosa vende', 'Prodotti e servizi'], ['forte', 'Dove è forte', 'Posizione rispetto agli altri'], ['relazioni', 'Relazioni', 'Con chi lavora'], ['segnali', 'Segnali', 'Fatti recenti, con la data'], ['deep', 'Approfondimenti', 'Domande e risposte sul dossier'],
];
