// Lynx demo data, English version. Same companies and figures as src/demo/lynx-data.js: change both together. Everything is invented.
const initials = (n) => n.split(' ').filter((w) => w.length > 2).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const rev = (from, ...v) => v.map((x, i) => ({ y: from + i, v: x }));

function mk(o) {
  const r = o.revenue, s = o.staff, a = r.at(-1), b = r.at(-2), sa = s.at(-1), sb = s.at(-2);
  const d = (x, y) => { const k = ((x - y) / y) * 100; return `${k >= 0 ? '+' : '−'}${Math.abs(k).toFixed(1)}%`; };
  return {
    initials: initials(o.name), id: o.id, ...o,
    kpi: [
      { l: 'Revenue', v: `€${a.v}M`, n: 1, note: `${a.y}, ${d(a.v, b.v)} on ${b.y}` },
      { l: 'Employees', v: String(sa.v), n: 1, note: `${sa.y}, ${d(sa.v, sb.v)} on ${sb.y}` },
      { l: 'Sales abroad', v: `${o.exp.share}%`, n: 3, note: 'declared value' },
      { l: 'Active since', v: String(o.year), n: 1, note: `${2026 - o.year} years in business` },
    ],
    sources: [
      { n: 1, t: 'Business register', d: `${a.y} accounts and register extract`, when: '30 Sep 2026' },
      { n: 2, t: o.site, d: '“Company” and “Products” pages', when: '12 Dec 2026' },
      { n: 3, t: 'Company presentation', d: 'Public document, markets section', when: '15 Jun 2026' },
      ...o.signals.map((x, i) => ({ n: i + 4, t: x.src, d: x.t, when: x.d })),
    ],
    signals: o.signals.map((x, i) => ({ ...x, n: i + 4 })),
  };
}

const list = [
  mk({ id: 'tramonte', name: 'Officine Tramonte', legal: 'Officine Tramonte S.r.l.', city: 'Schio', prov: 'Vicenza', land: 'Italy', sector: 'coffee roasting machines', site: 'tramonte.example', year: 1978, vat: '00000000101', hot: true,
    brief: 'Builds industrial roasters from 15 to 240 kilos per batch. Sells mostly abroad and passed 18 million in revenue in 2025.',
    who: ['Two product lines: drum roasters and complete plants, from green coffee to the silo.', 'Designs and assembles everything in the Schio plant. Part of the machining is given to workshops in the area.'],
    lead: ['In 2024 the second generation joined the board.', 'Sales management is split in two: Europe and the rest of the world.'],
    registry: [['Legal form', 'Limited liability company'], ['Share capital', '€500,000'], ['Registered office', 'Schio (VI)'], ['Local units', '2'], ['Status', 'Active'], ['Business', 'Machinery for the food industry']],
    sell: { good: ['Has grown four years in a row', 'Is investing: automated warehouse under construction', 'Still uses control panels from a single supplier'], care: ['Slow decisions: two signatures needed above €50,000', 'Close ties with local suppliers'], when: 'By February: the warehouse opens in spring and contracts close before then.' },
    revenue: rev(2021, 9.8, 11.4, 12.9, 14.2, 18.3), staff: rev(2022, 51, 55, 58, 64),
    figures: 'The 2025 jump comes from two complete plants delivered in Asia. Without those two orders, growth would have been around 11%.',
    exp: { share: 78, rows: [['Germany', 21], ['United States', 17], ['South Korea', 14], ['France', 11], ['Other countries', 15]] },
    products: [['Drum roasters', 'From 15 to 240 kg per batch, gas or electric'], ['Complete plants', 'Cleaning, roasting, silo and conveying'], ['Parts and service', 'Yearly contracts with a scheduled visit']],
    where: [['Strong point', 'Mid-sized European roasters, where competition is mostly German'], ['Weak point', 'Small shop roasters: no range'], ['Certificates', 'Quality and machine safety, renewed in 2025']],
    relations: [['Supplier', 'Bassi Quadri, automation'], ['Supplier', 'Fonderia Leogra, cast iron drums'], ['Distributor', 'Kaffeetechnik Nord, Germany'], ['Competitor', 'Rosterwerk, Stuttgart']],
    signals: [{ d: '9 Dec 2026', t: 'Hiring an automation manager', src: 'Job ad' }, { d: '21 Nov 2026', t: 'Work started on the automated warehouse', src: 'Local press' }, { d: '8 Oct 2026', t: 'Complete plant delivered in Seoul', src: 'Company website' }, { d: '14 Jul 2026', t: 'Obtained a tax credit for 4.0 machinery', src: 'State aid register' }],
    deep: [
      { q: 'When is a good time to contact them?', a: 'By February 2027. The automated warehouse has been under construction since November [5] and they are hiring an automation manager [4]: suppliers are being chosen in these weeks.' },
      { q: 'How much do they depend on Asia?', a: 'South Korea accounts for 14% of declared sales [3]. The real weight in 2025 is probably higher, because two complete plants went to Asia [6]. The 2025 figure by country is not public.' },
      { q: 'Who signs off large expenses?', a: 'The articles of association require two signatures above €50,000 [1]. I found no public source on the role of the purchasing office.' },
    ],
    missing: ['2025 sales by country: the latest figure is from 2024.', 'Name of the purchasing manager: no public source.'],
  }),
  mk({ id: 'rosterwerk', name: 'Rosterwerk', legal: 'Rosterwerk GmbH', city: 'Stuttgart', prov: 'Baden-Württemberg', land: 'Germany', sector: 'industrial roasters', site: 'rosterwerk.example', year: 1959, vat: 'DE 000000102',
    brief: 'The best-known name in Europe for large plants. Since 2024 it has grown more in service than in machine sales.',
    who: ['Plants from 200 to 600 kilos per batch for large roasters.', 'Three sites, one of them for spare parts.'], lead: ['Controlled by a family foundation since 2011.'],
    registry: [['Legal form', 'GmbH'], ['Registered office', 'Stuttgart'], ['Local units', '3'], ['Status', 'Active'], ['Business', 'Food plants']],
    sell: { good: ['Large maintenance budget', 'Opening to foreign suppliers for the first time'], care: ['Formal tenders and long lead times'], when: 'After March, when the call for new suppliers closes.' },
    revenue: rev(2021, 58, 61, 63.5, 66.2, 67.9), staff: rev(2022, 282, 288, 295, 301), figures: 'Steady growth between 2% and 5% a year. Service is now a third of revenue.',
    exp: { share: 64, rows: [['United States', 19], ['Italy', 12], ['Brazil', 11], ['Other countries', 22]] },
    products: [['Large plants', 'From 200 to 600 kg per batch'], ['Service', 'Multi-year contracts']], where: [['Strong point', 'Large roasters'], ['Weak point', 'Deliveries over twelve months']],
    relations: [['Competitor', 'Officine Tramonte, Schio'], ['Client', 'Three European coffee groups']],
    signals: [{ d: '2 Dec 2026', t: 'Call for new suppliers opened', src: 'Company website' }, { d: '17 Sep 2026', t: 'New spare parts centre in Trieste', src: 'Trade press' }],
    deep: [{ q: 'What do they want from new suppliers?', a: 'The call mentions automation and metalwork [4]. The full requirements can be downloaded after registering.' }], missing: ['2025 profit: full accounts not published yet.'] }),
  mk({ id: 'caffe-sorgente', name: 'Torrefazione Sorgente', legal: 'Sorgente S.p.A.', city: 'Trieste', prov: 'Trieste', land: 'Italy', sector: 'roasted coffee', site: 'sorgente.example', year: 1948, vat: '00000000103',
    brief: 'A roaster with its own brand, strong in cafés in north-east Italy. It is moving its sales towards capsules.',
    who: ['Sells to about 2,600 cafés and three supermarket chains.', 'Roasts in the port of Trieste, next to the green coffee warehouses.'], lead: ['Third generation in charge since 2019.'],
    registry: [['Legal form', 'Joint-stock company'], ['Share capital', '€2,000,000'], ['Registered office', 'Trieste'], ['Status', 'Active'], ['Business', 'Coffee processing']],
    sell: { good: ['Considering a new capsule line'], care: ['Margins falling because of green coffee prices'], when: 'In the first quarter, before the new price list.' },
    revenue: rev(2021, 24.1, 27.8, 30.2, 31, 33.4), staff: rev(2022, 98, 101, 103, 104), figures: 'Revenue rises with prices, volumes are almost flat.',
    exp: { share: 29, rows: [['Austria', 12], ['Slovenia', 9], ['Other countries', 8]] },
    products: [['Coffee for cafés', 'Blends in beans'], ['Capsules', 'Compatible, made by third parties']], where: [['Strong point', 'Cafés in the north-east'], ['Weak point', 'Online sales']],
    relations: [['Supplier', 'Officine Tramonte, roasters']], signals: [{ d: '27 Nov 2026', t: 'Hiring a capsule line technician', src: 'Job ad' }, { d: '5 Oct 2026', t: 'Price list raised by 6%', src: 'Trade press' }],
    deep: [{ q: 'Will they make capsules in-house?', a: 'Likely but not confirmed: they are hiring a technician for a capsule line [4], while the website still mentions external production [2].' }], missing: ['Volumes in tonnes after 2023.'] }),
  mk({ id: 'lyon-torref', name: 'Atelier Torréfact', legal: 'Atelier Torréfact SAS', city: 'Lyon', prov: 'Rhône', land: 'France', sector: 'workshop roasters', site: 'torrefact.example', year: 2012, vat: 'FR 000000104',
    brief: 'Builds small electric roasters for workshops and schools. Growing fast, from small numbers.',
    who: ['Machines from 1 to 10 kilos, all electric.'], lead: ['Two founders, still in charge.'], registry: [['Legal form', 'SAS'], ['Registered office', 'Lyon'], ['Status', 'Active'], ['Business', 'Food machinery']],
    sell: { good: ['Funding round closed in October'], care: ['Little structure for large supplies'], when: 'Now: they are choosing suppliers for 2027.' },
    revenue: rev(2021, 1.1, 1.9, 2.8, 3.7, 5.2), staff: rev(2022, 12, 17, 22, 29), figures: 'Revenue up almost fivefold in four years.', exp: { share: 41, rows: [['Belgium', 14], ['Switzerland', 13], ['Italy', 8], ['Other countries', 6]] },
    products: [['Electric roasters', 'From 1 to 10 kg']], where: [['Strong point', 'Schools and workshops']], relations: [['Investor', 'Regional fund']],
    signals: [{ d: '19 Oct 2026', t: 'Raised 2.5 million in funding', src: 'Trade press' }], deep: [{ q: 'How will they use the funding?', a: 'They mention a 20-kilo machine and a service network [4]. There are no public dates.' }], missing: ['2025 accounts in short form: margins not visible.'] }),
  mk({ id: 'quadri-bassi', name: 'Bassi Quadri', legal: 'Bassi Quadri S.r.l.', city: 'Brescia', prov: 'Brescia', land: 'Italy', sector: 'control panels', site: 'bassiquadri.example', year: 1991, vat: '00000000105',
    brief: 'Control panels and software for machine makers. Its first client accounts for almost a quarter of revenue.', who: ['Designs and wires panels to customer drawings.'], lead: ['A single majority shareholder.'], registry: [['Legal form', 'S.r.l.'], ['Registered office', 'Brescia'], ['Status', 'Active'], ['Business', 'Electrical equipment']],
    sell: { good: ['Looking for new sectors'], care: ['Depends on few clients'], when: 'Before the summer.' }, revenue: rev(2021, 6.2, 6.9, 7.1, 7, 7.4), staff: rev(2022, 39, 40, 41, 41), figures: 'Stable revenue, margin slightly down.', exp: { share: 12, rows: [['Germany', 8], ['Other countries', 4]] },
    products: [['Custom panels', 'Up to 630 A']], where: [['Strong point', 'Food machinery']], relations: [['Client', 'Officine Tramonte, Schio']], signals: [{ d: '11 Sep 2026', t: 'Quality certificate renewed', src: 'Certification body' }], deep: [{ q: 'How much does the first client weigh?', a: 'The notes to the accounts state 23% of revenue [1], without naming the client.' }], missing: ['Client list not public.'] }),
  mk({ id: 'alpenkaffee', name: 'Alpenkaffee', legal: 'Alpenkaffee AG', city: 'Zurich', prov: 'Zurich', land: 'Switzerland', sector: 'roasted coffee', site: 'alpenkaffee.example', year: 1983, vat: 'CHE 000.000.106',
    brief: 'A Swiss roaster supplying offices and hotels. It has announced a move to electric roasters by 2028.', who: ['Sells mostly through company subscriptions.'], lead: ['Run by managers from outside the family since 2021.'], registry: [['Legal form', 'AG'], ['Registered office', 'Zurich'], ['Status', 'Active'], ['Business', 'Coffee processing']],
    sell: { good: ['Public electrification plan'], care: ['Suppliers chosen every three years'], when: 'In 2027: the tender is expected in autumn.' }, revenue: rev(2021, 19, 20.6, 22, 23.1, 23.9), staff: rev(2022, 66, 68, 71, 72), figures: 'Steady growth, supported by subscriptions.', exp: { share: 8, rows: [['Austria', 5], ['Germany', 3]] },
    products: [['Office subscriptions', 'Machine and coffee included']], where: [['Strong point', 'Offices and hotels']], relations: [['Supplier', 'Rosterwerk, Stuttgart']], signals: [{ d: '6 Nov 2026', t: 'Plan for electric roasters by 2028', src: 'Annual report' }], deep: [{ q: 'How many machines will they replace?', a: 'The report mentions four roasters [4]. Models and suppliers are not stated.' }], missing: ['Budget for the plan.'] }),
  mk({ id: 'donau-roest', name: 'Donau Rösterei', legal: 'Donau Rösterei GmbH', city: 'Vienna', prov: 'Vienna', land: 'Austria', sector: 'roasted coffee', site: 'donauroest.example', year: 2004, vat: 'ATU 00000107',
    brief: 'A mid-sized roaster in Vienna, with twelve coffee shops of its own.', who: ['Sells half of its coffee in its own shops.'], lead: ['The founder is still in charge.'], registry: [['Legal form', 'GmbH'], ['Registered office', 'Vienna'], ['Status', 'Active'], ['Business', 'Coffee processing']],
    sell: { good: ['Two openings planned in 2027'], care: ['Prefers Austrian suppliers'], when: 'In spring.' }, revenue: rev(2021, 7.1, 8.8, 9.6, 10.4, 11.2), staff: rev(2022, 84, 92, 101, 110), figures: 'It grows with its openings.', exp: { share: 6, rows: [['Germany', 6]] },
    products: [['Blends and single origins', 'In beans']], where: [['Strong point', 'Coffee shops in Vienna']], relations: [['Supplier', 'Atelier Torréfact, Lyon']], signals: [{ d: '30 Oct 2026', t: 'Two new premises rented', src: 'Local press' }], deep: [{ q: 'Will they need new roasters?', a: 'With two openings [4] today’s capacity may not be enough, but no source confirms it.' }], missing: ['Installed roasting capacity.'] }),
  mk({ id: 'fonderia-leogra', name: 'Fonderia Leogra', legal: 'Fonderia Leogra S.r.l.', city: 'Padua', prov: 'Padua', land: 'Italy', sector: 'cast iron castings', site: 'leogra.example', year: 1966, vat: '00000000108',
    brief: 'Cast iron castings for food and farm machinery. It has had a new furnace since 2025.', who: ['Small and medium lots, from 20 to 900 kilos.'], lead: ['Family-run.'], registry: [['Legal form', 'S.r.l.'], ['Registered office', 'Padua'], ['Status', 'Active'], ['Business', 'Iron casting']],
    sell: { good: ['Spare capacity after the new furnace'], care: ['Energy costs'], when: 'At any time.' }, revenue: rev(2021, 8.8, 10.1, 9.7, 9.2, 10.6), staff: rev(2022, 57, 56, 55, 58), figures: 'Revenue growing again in 2025.', exp: { share: 18, rows: [['Austria', 10], ['Germany', 8]] },
    products: [['Drums and bases', 'Grey and ductile iron']], where: [['Strong point', 'Small lots']], relations: [['Client', 'Officine Tramonte, Schio']], signals: [{ d: '3 Mar 2026', t: 'New electric furnace in operation', src: 'Local press' }], deep: [{ q: 'How much spare capacity do they have?', a: 'It is not declared. The new furnace [4] adds capacity, but staff has grown only slightly [1].' }], missing: ['Tonnes produced in 2025.'] }),
];
const extra = [
  mk({ id: 'silos-reno', name: 'Reno Silos', legal: 'Reno Silos S.r.l.', city: 'Bologna', prov: 'Bologna', land: 'Italy', sector: 'silos and grain conveying', site: 'renosilos.example', year: 1987, vat: '00000000109',
    brief: 'Silos and conveyors for coffee, cereals and pulses. It often works alongside roaster makers.', who: ['Designs, builds and installs in Italy and abroad.'], lead: ['Two working partners.'], registry: [['Legal form', 'S.r.l.'], ['Registered office', 'Bologna'], ['Status', 'Active'], ['Business', 'Metalwork']],
    sell: { good: ['Looking for agreements with machine makers'], care: ['Fully booked until May'], when: 'From June.' }, revenue: rev(2021, 11.2, 12, 12.4, 13.3, 14.1), staff: rev(2022, 61, 62, 64, 66), figures: 'Constant growth.', exp: { share: 37, rows: [['France', 15], ['Spain', 12], ['Other countries', 10]] },
    products: [['Modular silos', 'From 2 to 80 tonnes']], where: [['Strong point', 'Mid-sized plants']], relations: [['Partner', 'Officine Tramonte, Schio']], signals: [{ d: '16 Nov 2026', t: 'Orders covered until May 2027', src: 'Interview' }], deep: [{ q: 'Who do they work with in coffee?', a: 'The website mentions roaster makers in Veneto [2], without names.' }], missing: ['References in the coffee sector.'] }),
];
export const COMPANIES = list;
export const EXTRA = extra;
export const DOSSIER = list[0];
export const LISTS = [
  { id: 'caffe', name: 'Coffee supply chain', color: '#e9a9a2', dot: '#c96a60', ids: ['tramonte', 'rosterwerk', 'caffe-sorgente', 'lyon-torref', 'alpenkaffee', 'donau-roest'], when: '2 d ago' },
  { id: 'fornitori', name: 'Suppliers to review', color: '#a9cdb9', dot: '#3f8a6a', ids: ['quadri-bassi', 'fonderia-leogra'], when: '6 d ago' },
];
export const CHAPTERS = [
  ['breve', 'In short', 'Who they are and what they do'], ['camerali', 'Register data', 'How the company is registered'], ['vende', 'For sellers', 'Points in favour, cautions and the right time'], ['numeri', 'Figures', 'Accounts and people'],
  ['estero', 'Foreign trade', 'Where sales go'], ['cosa', 'What they sell', 'Products and services'], ['forte', 'Where they are strong', 'Position against the others'], ['relazioni', 'Relationships', 'Who they work with'], ['segnali', 'Signals', 'Recent facts, with the date'], ['deep', 'In depth', 'Questions and answers on the dossier'],
];
