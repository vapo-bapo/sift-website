/* SIFT · ARGUS: il blocco interattivo della pagina e le 4 pagine del PDF d'esempio, con gli stessi dati. Aziende, segnali e fonti inventati. Nessuna richiesta di rete. */
(function(){
  var root=document.getElementById('az');if(!root)return;
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}
  function esc(t){return String(t).replace(/'/g,'’').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function n(v,L){return L==='it'?String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'.'):String(v).replace(/\B(?=(\d{3})+(?!\d))/g,',');}

  var ROWS={
    it:[['Nordvia Automazione','Automazione industriale · Vicenza',94,'Ha annunciato una nuova linea automatizzata, confezionamento compreso.','Comunicato aziendale · 18 nov'],
        ['Valmora Meccanica','Lavorazioni di precisione · Treviso',90,'Cerca tre tecnici IT di produzione e un addetto alle macchine confezionatrici.','Pagina “lavora con noi” · 12 nov'],
        ['Aurevex Componenti','Componenti per impianti · Padova',87,'Sta raddoppiando lo stabilimento, con un’area dedicata al packaging automatico.','Notizia locale · 6 nov'],
        ['Ferroviax Sistemi','Sistemi per il ferroviario · Udine',84,'Ha avviato un progetto di tracciabilità dei pezzi, dalla produzione all’imballaggio.','Comunicato aziendale · 30 ott'],
        ['Tecnovela Industrie','Lavorazioni e assemblaggi · Trento',80,'Ha aperto due posizioni per il controllo qualità automatico a fine linea.','Annunci di lavoro · 24 ott'],
        ['Euganea Macchine','Macchine agricole · Padova',76,'Ha annunciato un secondo stabilimento a Rovereto, con magazzino e spedizioni.','Notizia locale · 21 ott'],
        ['Lessinia Impianti','Impianti termici · Verona',71,'Nel bilancio 2025 gli investimenti in macchinari crescono del 40%.','Bilancio 2025'],
        ['Piave Plastiche','Stampaggio · Belluno',64,'Ha aperto un secondo turno e cerca un manutentore per le linee di confezionamento.','Annuncio di lavoro · 15 ott']],
    en:[['Nordvia Automazione','Industrial automation · Vicenza',94,'Announced a new automated line, packaging included.','Company announcement · 18 Nov'],
        ['Valmora Meccanica','Precision machining · Treviso',90,'Hiring three production IT technicians and a packaging machine operator.','Careers page · 12 Nov'],
        ['Aurevex Componenti','Plant components · Padua',87,'Is doubling its plant, with an area for automated packaging.','Local news · 6 Nov'],
        ['Ferroviax Sistemi','Railway systems · Udine',84,'Started a project to trace parts from production to packing.','Company announcement · 30 Oct'],
        ['Tecnovela Industrie','Machining and assembly · Trento',80,'Opened two roles for automated end-of-line quality control.','Job ads · 24 Oct'],
        ['Euganea Macchine','Agricultural machinery · Padua',76,'Announced a second plant in Rovereto, with warehouse and shipping.','Local news · 21 Oct'],
        ['Lessinia Impianti','Heating systems · Verona',71,'Its 2025 accounts show machinery investment up 40%.','2025 accounts'],
        ['Piave Plastiche','Moulding · Belluno',64,'Added a second shift and is hiring a maintenance technician for its packing lines.','Job ad · 15 Oct']]
  };

  /* scheda di ogni azienda: dipendenti, criteri (1 sì, .5 in parte, 0 non risulta), a = non trovato / b = non verificato, primo passo */
  var CARD={"it": [["Circa 140", [1, 1, 1, 1, 1], "a", "La data di avvio della linea.", "Fatti avanti prima che la nuova linea sia pronta."], ["Circa 95", [1, 1, 1, 0.5, 1], "b", "I dipendenti di oggi: il dato più recente è del 2024.", "Tre tecnici in arrivo: parla di come farli partire in fretta."], ["Circa 210", [1, 1, 1, 0.5, 1], "a", "Quante persone lavoreranno nel nuovo reparto.", "Parla del nuovo reparto di assemblaggio: è lì che cambia il lavoro."], ["Circa 180", [0.5, 1, 1, 1, 0.5], "a", "Il fornitore scelto per il progetto.", "Chiedi come tracciano i pezzi oggi: è il problema che stanno risolvendo."], ["Tra 48 e 60", [1, 1, 0.5, 0.5, 0.5], "b", "I dipendenti: due fonti danno numeri diversi, 48 e 60.", "Sta costruendo adesso il reparto qualità: parti dai tempi, non dal prodotto."], ["Circa 160", [1, 1, 1, 0, 0.5], "a", "I tempi del secondo stabilimento.", "Parti dal secondo stabilimento, prima che entri in funzione."], ["Circa 75", [0.5, 1, 1, 0.5, 0], "a", "Se produce o installa soltanto: il sito non lo chiarisce.", "Hanno appena investito in macchinari: chiedi cosa devono far rendere."], ["Circa 55", [0.5, 1, 1, 0, 0.5], "b", "Quanto lavora per conto terzi: lo dichiara solo l'azienda.", "Parti dalla manutenzione: è la figura che stanno cercando."]], "en": [["About 140", [1, 1, 1, 1, 1], "a", "The start date of the line.", "Get in touch before the new line is ready."], ["About 95", [1, 1, 1, 0.5, 1], "b", "Current headcount: the latest figure is from 2024.", "Three technicians arriving: talk about getting them up to speed."], ["About 210", [1, 1, 1, 0.5, 1], "a", "How many people will work in the new department.", "Talk about the new assembly department: that is where the work is changing."], ["About 180", [0.5, 1, 1, 1, 0.5], "a", "The supplier chosen for the project.", "Ask how they trace parts today: it is the problem they are solving."], ["48 to 60", [1, 1, 0.5, 0.5, 0.5], "b", "Headcount: two sources give different figures, 48 and 60.", "It is building its quality team now: lead with timing, not with your product."], ["About 160", [1, 1, 1, 0, 0.5], "a", "The timing of the second plant.", "Start from the second plant, before it opens."], ["About 75", [0.5, 1, 1, 0.5, 0], "a", "Whether it manufactures or only installs: the website doesn't make it clear.", "They have just invested in machinery: ask what it has to deliver."], ["About 55", [0.5, 1, 1, 0, 0.5], "b", "How much it works for third parties: only the company says so.", "Start from maintenance: it is the role they are hiring for."]]};

  var D={
    it:{
      head:'ARGUS · Ricerca di aziende',file:'Ricerca 0612',date:'28 nov 2026',demo:'Esempio dimostrativo · aziende, segnali e fonti inventati',
      tabs:['Sintesi','Le aziende','Il mercato','Da dove partire'],page:'Pagina',of:'di',
      p1:{askL:'La richiesta',ask:'Aziende manifatturiere B2B nel Triveneto, da 50 a 250 dipendenti, che stanno digitalizzando la produzione e sono interessate a macchinari per il packaging.',
        chips:['Triveneto','Manifattura B2B','50-250 dipendenti','Digitalizzazione della produzione','Macchinari per il packaging'],
        fun:[['Esaminate',1240,'bilanci, annunci, notizie, siti aziendali'],['Analizzate',186,'lette una per una'],['In linea',42,'sopra la soglia di affinità 60']],
        why:'Cosa emerge',whyT:'Una su quattro quest\'anno sta aprendo una linea nuova o rifacendo un reparto. Vicenza, Padova e Treviso da sole ne contano 27 su 42.',
        avgL:'Affinità media',avgS:'delle 42 aziende in linea',
        hist:[['90-100',6],['80-89',14],['70-79',13],['60-69',9]]},
      p2:{lead:'Otto delle 42 aziende, in ordine di affinità',th:'Soglia di affinità 60',cols:['Azienda','Affinità','Perché è qui','Fonte'],more:'Le altre 34 aziende sono nel report completo, con la stessa scheda.',
        cr:['Settore','Area','Dimensione','Digitalizzazione','Packaging'],st:['sì','in parte','non risulta'],chk:'Cosa non ho trovato',nf:{a:'Non trovato',b:'Non verificato'},step:'Primo passo',exN:'L\'affinità misura quanto l\'azienda corrisponde al profilo che ci hai dato, non quanto è probabile che compri.'},
      p3:{sigL:'I segnali per cui sono state selezionate',sig:[['Assunzioni tecniche',17],['Nuove linee o reparti',11],['Investimenti in bilancio',7],['Nuovi prodotti o servizi',4],['Nuove sedi',3]],
        geoL:'Dove sono',geo:[['Vicenza',11],['Padova',9],['Treviso',7],['Verona',6],['Udine',4],['Trento',3],['Belluno',2]],
        exL:'Le 144 rimaste fuori, e perché',ex:[['Nessun segnale recente',61],['Fuori dimensione',58],['Non manifatturiere',25]],
        why:'Come si muove il mercato',whyT:'Si muove quando arrivano ordini grandi o incentivi, non per spinta propria: 18 delle 42 hanno un segnale negli ultimi trenta giorni.'},
      p4:{quote:'Parti da chi sta aprendo una linea nuova: sta decidendo adesso.',
        prio:[['Questa settimana','Nordvia Automazione',94,'Fatti avanti prima che la nuova linea sia pronta.'],
              ['Entro 15 giorni','Valmora Meccanica',90,'Tre tecnici in arrivo: parla di come farli partire in fretta.'],
              ['Entro il mese','Tecnovela Industrie',80,'Sta costruendo adesso il reparto qualità: parti dai tempi, non dal prodotto.']],
        calL:'Quando muoversi, per tutte le 42',cal:[['Questa settimana',6],['Entro 15 giorni',14],['Entro il mese',22]],
        note:'Nel report completo ogni azienda in linea ha la sua riga su da dove partire.'}
    },
    en:{
      head:'ARGUS · Company search',file:'Search 0612',date:'28 Nov 2026',demo:'Illustrative sample · invented companies, signals and sources',
      tabs:['Summary','The companies','The market','Where to start'],page:'Page',of:'of',
      p1:{askL:'The request',ask:'B2B manufacturers in north-east Italy, 50 to 250 employees, that are digitising production and are interested in packaging machinery.',
        chips:['North-east Italy','B2B manufacturing','50-250 employees','Digitising production','Packaging machinery'],
        fun:[['Scanned',1240,'accounts, job ads, news, company websites'],['Analysed',186,'read one by one'],['Matching',42,'above the affinity threshold of 60']],
        why:'What stands out',whyT:'One in four is opening a new line or rebuilding a department this year. Vicenza, Padua and Treviso alone account for 27 of the 42.',
        avgL:'Average affinity',avgS:'across the 42 matching companies',
        hist:[['90-100',6],['80-89',14],['70-79',13],['60-69',9]]},
      p2:{lead:'Eight of the 42 companies, ordered by affinity',th:'Affinity threshold 60',cols:['Company','Affinity','Why it is here','Source'],more:'The other 34 companies are in the full report, with the same detail.',
        cr:['Sector','Area','Size','Digitisation','Packaging'],st:['yes','in part','not found'],chk:'What I could not find',nf:{a:'Not found',b:'Not verified'},step:'First step',exN:'Affinity measures how closely the company matches the profile you gave us, not how likely it is to buy.'},
      p3:{sigL:'The signals they were selected for',sig:[['Technical hiring',17],['New lines or departments',11],['Investment shown in the accounts',7],['New products or services',4],['New sites',3]],
        geoL:'Where they are',geo:[['Vicenza',11],['Padua',9],['Treviso',7],['Verona',6],['Udine',4],['Trento',3],['Belluno',2]],
        exL:'The 144 left out, and why',ex:[['No recent signal',61],['Outside the size range',58],['Not manufacturers',25]],
        why:'How the market moves',whyT:'It moves when big orders or incentives arrive, not on its own: 18 of the 42 have a signal from the last thirty days.'},
      p4:{quote:'Start with the ones opening a new line: they are deciding now.',
        prio:[['This week','Nordvia Automazione',94,'Get in touch before the new line is ready.'],
              ['Within 15 days','Valmora Meccanica',90,'Three technicians arriving: talk about getting them up to speed.'],
              ['Within the month','Tecnovela Industrie',80,'It is building its quality team now: lead with timing, not with your product.']],
        calL:'When to move, across all 42',cal:[['This week',6],['Within 15 days',14],['Within the month',22]],
        note:'In the full report every matching company has its own line on where to start.'}
    }
  };

  var op=0,reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ring(v){var r=44,c=2*Math.PI*r,off=c*(1-v/100);
    return '<svg class="dz-ring" viewBox="0 0 108 108" aria-hidden="true"><circle cx="54" cy="54" r="'+r+'" class="trk"/><circle cx="54" cy="54" r="'+r+'" class="val" style="stroke-dasharray:'+c.toFixed(1)+';--off:'+off.toFixed(1)+';--full:'+c.toFixed(1)+'"/></svg>';}
  function bars(list,max){return '<ul class="az-bars">'+list.map(function(b){return '<li><span>'+esc(b[0])+'</span><i><b style="--v:'+(b[1]/max*100).toFixed(0)+'%"></b></i><em>'+b[1]+'</em></li>';}).join('')+'</ul>';}

  function seg(lab,list,tot){return '<div class="az-seg"><p class="dz-lead">'+esc(lab)+'</p><div class="az-segbar">'+list.map(function(x,k){return '<span class="s'+k+'" style="flex:'+x[1]+'"><b>'+x[1]+'</b>'+esc(x[0])+'</span>';}).join('')+'</div></div>';}
  function page(i,d,L){
    if(i===0){var p=d.p1,mx=p.fun[0][1];
      return '<div class="az-ask"><span class="az-k">'+esc(p.askL)+'</span><p>'+esc(p.ask)+'</p><ul class="al-chips">'+p.chips.map(function(c){return '<li>'+esc(c)+'</li>';}).join('')+'</ul></div>'+
        '<div class="dz-cols"><div><ol class="az-fun">'+p.fun.map(function(f,k){return '<li class="f'+k+'"><b>'+n(f[1],L)+'</b><span>'+esc(f[0])+'</span><small>'+esc(f[2])+'</small><i style="--v:'+Math.max(6,f[1]/mx*100).toFixed(0)+'%"></i></li>';}).join('')+'</ol>'+
        '<div class="dz-why"><b>'+esc(p.why)+'</b><p>'+esc(p.whyT)+'</p></div></div>'+
        '<div class="dz-score"><div class="dz-ringw">'+ring(79)+'<span class="dz-sv">79</span></div><p class="dz-sl"><b>'+esc(p.avgL)+'</b> '+esc(p.avgS)+'</p>'+bars(p.hist,14)+'</div></div>';}
    if(i===1){var p=d.p2,R=ROWS[L];
      return '<div class="dz-lrow"><p class="dz-lead">'+esc(p.lead)+'</p><span class="az-th">'+esc(p.th)+'</span></div>'+
        '<div class="al-table" role="table"><div class="al-row al-th" role="row">'+['#'].concat(p.cols).map(function(c){return '<span role="columnheader">'+esc(c)+'</span>';}).join('')+'</div>'+
        R.map(function(r,k){var c=CARD[L][k],o=k===op;return '<div class="al-row'+(o?' is-op':'')+'" role="row" data-k="'+k+'"><span class="al-n" role="cell">'+(k+1)+'</span><span class="al-co" role="cell"><button type="button" class="al-b" aria-expanded="'+o+'">'+esc(r[0])+'</button><small>'+esc(r[1])+'</small></span>'+
          '<span class="al-af" role="cell"><b>'+r[2]+'</b><i aria-hidden="true"><em style="--v:'+((r[2]-40)/60*100).toFixed(0)+'%"></em><u style="--t:33%"></u></i></span>'+
          '<span class="al-why" role="cell">'+esc(r[3])+'</span><span class="al-src" role="cell">'+esc(r[4])+'</span>'+
          '<div class="al-d" role="cell"'+(o?'':' hidden')+'><ul class="al-cr">'+p.cr.map(function(t,z){var v=c[1][z],w=v>=1?0:v>0?1:2;return '<li class="c'+w+'"><i aria-hidden="true"></i><b>'+esc(t)+'</b><small>'+esc(z===2&&w===0?c[0]:p.st[w])+'</small></li>';}).join('')+'</ul>'+
          '<div class="al-2"><p class="al-chk"><b>'+esc(p.chk)+'</b><i class="nf">'+esc(p.nf[c[2]])+'</i> '+esc(c[3])+'</p><p class="al-stp"><b>'+esc(p.step)+'</b>'+esc(c[4])+'</p></div></div></div>';}).join('')+'</div>'+
        '<p class="dz-fine">'+esc(p.exN)+'</p>'+
        '<p class="dz-fine">'+esc(p.more)+'</p>';}
    if(i===2){var p=d.p3;
      return '<div class="dz-cols az-c3"><div><p class="dz-lead">'+esc(p.sigL)+'</p>'+bars(p.sig,17)+'</div><div><p class="dz-lead">'+esc(p.geoL)+'</p>'+bars(p.geo,11)+'</div></div>'+
        seg(p.exL,p.ex,144)+'<div class="dz-why">'+'<b>'+esc(p.why)+'</b><p>'+esc(p.whyT)+'</p></div>';}
    var p=d.p4;
    return '<blockquote class="dz-quote">'+esc(p.quote)+'</blockquote><ol class="az-prio">'+p.prio.map(function(x,k){
        return '<li><span class="az-when">'+esc(x[0])+'</span><b>'+esc(x[1])+'</b><span class="az-sc">'+x[2]+'</span><p>'+esc(x[3])+'</p></li>';}).join('')+
      '</ol>'+seg(p.calL,p.cal,42)+'<p class="dz-fine">'+esc(p.note)+'</p>';
  }

  /* ---- il blocco interattivo: una sola ricerca d'esempio, dalla frase a chi contattare ---- */
  var M={"it": {"steps": [["Tu scrivi", "Basta una frase. Niente filtri da imparare e niente codici di settore."], ["ARGUS capisce", "Trasforma la descrizione in criteri e cerca le fonti adatte. Tocca un criterio per vedere da quali parole nasce."], ["Legge il mercato", "Passa in rassegna registri, siti e notizie. Quello che non è rilevante resta fuori."], ["Ordina e spiega", "Tocca un'azienda e leggi la sua descrizione: perché è qui e che cosa non è stato trovato. Puoi approfondirla con LYNX."], ["Da dove partire", "Quali aziende contattare prima, e con quale argomento."]], "go": ["Avvia la ricerca", "Leggi il mercato", "Guarda la selezione", "Vedi da dove partire", "Ricomincia"], "q": [["Aziende manifatturiere B2B", 0], ["nel", -1], ["Triveneto,", 1], ["da 50 a 250 dipendenti,", 2], ["che stanno", -1], ["digitalizzando la produzione", 3], ["e sono", -1], ["interessate a macchinari per il packaging", 4]], "cr": [["Settore", "Manifattura B2B", "Cosa produce, dal registro e dal sito"], ["Area", "Triveneto", "Sede e stabilimenti"], ["Dimensione", "50-250 dipendenti", "L'ultimo dato pubblico"], ["Digitalizzazione", "Produzione", "Annunci, investimenti, linee nuove"], ["Interesse", "Macchinari per il packaging", "Nuovi reparti, posizioni aperte, spedizioni"]], "fun": [["1.240", "esaminate", "Ogni punto è un'azienda. ARGUS legge bilanci, annunci, notizie e siti."], ["186", "lette una per una", "Di queste, 144 restano fuori. Ecco perché."], ["42", "vicine alla richiesta", "27 sono tra Vicenza, Padova e Treviso. Questi sono i segnali trovati per tutte e 42."]], "raw": "Lista comprata", "arg": "ARGUS", "fl": "Filtro: codici ATECO 25-28 · Veneto, Friuli, Trentino · 50-249 dipendenti", "fa": "Cosa sta facendo ogni azienda, con la fonte", "ord0": "In ordine alfabetico", "ord1": "In ordine di affinità", "why": "Perché è qui", "src": "Fonte", "no": "Non indicato", "inr": "Rientra nel filtro", "out": "I filtri l'avrebbero esclusa", "fit": "affinità", "emp": "dipendenti", "rn": "Un nome, una città, un codice. Il resto lo devi scoprire tu.", "note": "L'affinità dice quanto l'azienda è vicina alla tua richiesta, non quanto è probabile che compri.", "cal": "Le 42 aziende, divise per quando conviene muoversi", "first": "Parti da", "of": "aziende", "arch": "La ricerca resta in ARGUS: la riapri quando vuoi e scarichi il report in PDF o DOCX.", "x": "Aziende, segnali e fonti inventati", "al": "I passaggi della ricerca"}, "en": {"steps": [["You write", "One sentence is enough. No filters to learn, no sector codes."], ["ARGUS understands", "It turns the description into criteria and looks for the right sources. Tap a criterion to see which words it comes from."], ["It reads the market", "It goes through registers, websites and news. What isn't relevant stays out."], ["It ranks and explains", "Tap a company to read its brief: why it is here and what could not be found. You can study it further with LYNX."], ["Where to start", "Which companies to contact first, and what to talk about."]], "go": ["Start the search", "Read the market", "See the selection", "See where to start", "Start again"], "q": [["B2B manufacturers", 0], ["in", -1], ["north-east Italy,", 1], ["50 to 250 employees,", 2], ["that are", -1], ["digitising production", 3], ["and are", -1], ["interested in packaging machinery", 4]], "cr": [["Sector", "B2B manufacturing", "What it makes, from the register and the website"], ["Area", "North-east Italy", "Head office and plants"], ["Size", "50-250 employees", "The latest public figure"], ["Digitisation", "Production", "Job ads, investments, new lines"], ["Interest", "Packaging machinery", "New departments, open roles, shipping"]], "fun": [["1,240", "scanned", "Each dot is a company. ARGUS reads accounts, job ads, news and websites."], ["186", "read one by one", "Of these, 144 stay out. Here is why."], ["42", "matching", "27 are in Vicenza, Padua and Treviso. These are the signals found for all 42."]], "raw": "Bought list", "arg": "ARGUS", "fl": "Filter: ATECO sector codes 25-28 · Veneto, Friuli, Trentino · 50-249 employees", "fa": "What each company is doing, with the source", "ord0": "In alphabetical order", "ord1": "Ranked by affinity", "why": "Why it is here", "src": "Source", "no": "Not stated", "inr": "Matches the filter", "out": "Filters would have left it out", "fit": "affinity", "emp": "employees", "rn": "A name, a city, a code. The rest is up to you.", "note": "Affinity tells you how close the company is to your request, not how likely it is to buy.", "cal": "The 42 companies, by when it makes sense to move", "first": "Start with", "of": "companies", "arch": "The search stays in ARGUS: reopen it whenever you like and download the report as PDF or DOCX.", "x": "Invented companies, signals and sources", "al": "The steps of the search"}};
  var RAW=[["Adige Carpenterie S.r.l.", "Verona", "25.11", -1], ["Aurevex Componenti S.r.l.", "Padova", "28.99", 2], ["Brenta Meccanica S.r.l.", "Vicenza", "25.62", -1], ["Euganea Macchine S.r.l.", "Padova", "28.30", 5], ["Lessinia Impianti S.r.l.", "Verona", "28.21", 6], ["Nordvia Automazione S.r.l.", "Vicenza", "28.99", 0], ["Tecnovela Industrie S.r.l.", "Trento", "28.99", 4], ["Valmora Meccanica S.r.l.", "Treviso", "25.62", 1]];
  var st=0,cri=-1,fu=0,tab=1,sel=0,whn=0,timer=null;
  function sent(m){return '<p class="mx-q">'+m.q.map(function(x,k){var on=st>0&&x[1]>=0,w=x[0].split(' ').map(function(t,i){return '<span class="qw" style="--i:'+(k*2+i)+'">'+esc(t)+'</span>';}).join(' ');
    return x[1]<0?w:'<mark class="'+(on?'on':'')+(on&&cri>=0&&cri!==x[1]?' dim':'')+'" data-m="'+x[1]+'">'+w+'</mark>';}).join(' ')+'</p>';}
  /* 1.240 punti, uno per azienda: 186 analizzate, 42 in linea */
  var ORD=(function(){var a=[],i,r=7;for(i=0;i<1240;i++)a.push(i);for(i=1239;i>0;i--){r=Math.sin(i*91.7+4.3)*43758.5453;r-=Math.floor(r);var j=Math.floor(r*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;})();
  function field(){var C=window.innerWidth<700?40:62,s=10,R=1240/C,k=['','',''];
    ORD.forEach(function(p,i){k[i<42?2:i<186?1:0]+='M'+(p%C*s+5)+' '+(Math.floor(p/C)*s+5)+'h0';});
    return '<svg class="mx-dots" viewBox="0 0 '+C*s+' '+R*s+'" aria-hidden="true"><path class="d0" d="'+k[0]+'"/><path class="d1" d="'+k[1]+'"/><path class="d2" d="'+k[2]+'"/></svg>';}
  function funBody(L){var p=D[L].p3;return fu===0?'':bars(fu===1?p.ex:p.sig,fu===1?61:17);}
  function detail(L){var m=M[L],p=D[L].p2;
    if(!tab){var r=RAW[sel]||RAW[0];return '<div class="mx-dh"><div><b>'+esc(r[0])+'</b><small>'+esc(r[1])+' · ATECO '+r[2]+'</small></div></div>'+
      [m.why,m.src,p.step].map(function(t){return '<p class="mx-no"><small>'+esc(t)+'</small>'+esc(m.no)+'</p>';}).join('')+'<p class="mx-rn">'+esc(m.rn)+'</p>';}
    var x=ROWS[L][sel],c=CARD[L][sel];
    return '<div class="mx-dh"><div><b>'+esc(x[0])+'</b><small>'+esc(x[1])+' · '+esc(c[0])+' '+esc(m.emp)+'</small></div><span class="mx-sc">'+x[2]+'<small>'+esc(m.fit)+'</small></span></div>'+
      '<p class="mx-why"><small>'+esc(m.why)+'</small>'+esc(x[3])+'<i>'+esc(x[4])+'</i></p>'+
      '<ul class="mx-ck">'+p.cr.map(function(t,z){var w=c[1][z]>=1?0:c[1][z]>0?1:2;return '<li class="c'+w+'"><i aria-hidden="true"></i>'+esc(t)+'<small>'+esc(p.st[w])+'</small></li>';}).join('')+'</ul>'+
      '<p class="mx-nf"><small>'+esc(p.chk)+'</small><i>'+esc(p.nf[c[2]])+'</i> '+esc(c[3])+'</p>'+
      '<p class="mx-st"><small>'+esc(p.step)+'</small>'+esc(c[4])+'</p>';}
  function list(L){var m=M[L],A=tab?ROWS[L]:RAW;
    return A.map(function(r,k){return '<li><button type="button" data-c="'+k+'" aria-pressed="'+(k===sel)+'">'+(tab?'<b class="n">'+r[2]+'</b>':'<b class="n z">?</b>')+'<span>'+esc(r[0])+'<small>'+esc(tab?r[1]:r[1]+' · '+r[2])+'</small></span>'+(tab&&(k===3||k===7)?'<em>'+esc(m.out)+'</em>':'')+'</button></li>';}).join('');}
  function view(L){var m=M[L],d=D[L];
    if(st===1)return '<div class="mx-cr">'+m.cr.map(function(c,k){return '<button type="button" data-cr="'+k+'" aria-pressed="'+(cri===k)+'"><small>'+esc(c[0])+'</small><b>'+esc(c[1])+'</b><span>'+esc(c[2])+'</span></button>';}).join('')+'</div>';
    if(st===2)return field()+'<div class="mx-fu" data-f="'+fu+'"><div class="mx-fb">'+m.fun.map(function(f,k){return '<button type="button" data-f="'+k+'" aria-pressed="'+(fu===k)+'"><b>'+f[0]+'</b>'+esc(f[1])+'</button>';}).join('')+'</div><div class="mx-ft"><p>'+esc(m.fun[fu][2])+'</p>'+funBody(L)+'</div></div>';
    if(st===3)return '<div class="mx-lt"><div class="mx-sg" role="group" aria-label="'+esc(m.raw)+' / '+m.arg+'"><button type="button" data-t="0" aria-pressed="'+!tab+'">'+esc(m.raw)+'</button><button type="button" data-t="1" aria-pressed="'+!!tab+'">'+m.arg+'</button></div><p>'+esc(tab?m.fa:m.fl)+'<small>'+esc(tab?m.ord1:m.ord0)+'</small></p></div>'+
      '<div class="mx-li'+(tab?'':' raw')+'"><ul>'+list(L)+'</ul><div class="mx-d" aria-live="polite">'+detail(L)+'</div></div>'+(tab?'<p class="mx-note">'+esc(m.note)+'</p>':'');
    if(st===4){var p=d.p4,x=p.prio[whn];return '<p class="mx-cal">'+esc(m.cal)+'</p><div class="mx-wh">'+p.cal.map(function(c,k){return '<button type="button" data-w="'+k+'" style="flex:'+(8+c[1])+'" aria-pressed="'+(k===whn)+'"><b>'+c[1]+'</b><span>'+esc(c[0])+'</span></button>';}).join('')+'</div>'+
      '<div class="mx-go"><small>'+esc(m.first)+'</small><p><b>'+esc(x[1])+'</b><i>'+x[2]+'</i></p><q>'+esc(x[3])+'</q></div><p class="mx-note">'+esc(m.arch)+'</p>';}
    return '';}
  function place(){ /* sul telefono la scheda si apre sotto l'azienda toccata */
    var d=root.querySelector('.mx-d');if(!d)return;var w=root.querySelector('.mx-li'),b=w.querySelector('[data-c="'+sel+'"]');
    if(window.innerWidth<900&&b)b.parentNode.appendChild(d);else w.appendChild(d);}
  function draw(anim){var L=lang(),m=M[L];clearTimeout(timer);
    root.innerHTML='<div class="mx-s"><ol aria-label="'+esc(m.al)+'">'+m.steps.map(function(s,k){return '<li><button type="button" data-st="'+k+'" aria-current="'+(k===st?'step':'false')+'">'+esc(s[0])+'<span><i>'+esc(s[1])+'</i></span></button></li>';}).join('')+'</ol><p class="mx-now"><b>'+esc(m.steps[st][0])+'</b>'+esc(m.steps[st][1])+'</p></div>'+
      '<div class="mx-p" data-at="'+st+'">'+sent(m)+'<div class="mx-v'+(anim&&!reduce?' in':'')+'">'+view(L)+'</div><div class="mx-f"><button type="button" class="btn mx-n" data-n>'+esc(m.go[st])+'</button><small>'+esc(m.x)+'</small></div></div>';
    place();
    if(st===2&&anim&&!reduce){fu=0;fun(L);timer=setTimeout(function(){fu=1;fun(L);timer=setTimeout(function(){fu=2;fun(L);},1700);},1300);}
    document.querySelectorAll('.dz-print').forEach(function(a){a.setAttribute('href',a.getAttribute('href').replace(/-(it|en)\.pdf$/,'-'+L+'.pdf'));});}
  function fun(L){var m=M[L],e=root.querySelector('.mx-fu');if(!e)return;e.setAttribute('data-f',fu);root.querySelector('.mx-dots').setAttribute('data-f',fu);
    e.querySelectorAll('[data-f]').forEach(function(b){b.setAttribute('aria-pressed',String(+b.getAttribute('data-f')===fu));});
    e.querySelector('.mx-ft').innerHTML='<p>'+esc(m.fun[fu][2])+'</p>'+funBody(L);}
  function go(k,focus){st=k;cri=-1;fu=reduce?2:0;draw(true);var p=root.querySelector('.mx-p'),b=(document.getElementById('sn')||{}).offsetHeight||68,r=p.getBoundingClientRect();
    if(r.top<b||r.top>window.innerHeight*.5)(window.siftGo||function(y){window.scrollTo(0,y);})(window.scrollY+(window.innerWidth<900?root:p).getBoundingClientRect().top-b-16);
    if(focus){var f=root.querySelector(focus);if(f)f.focus({preventScroll:true});}}
  root.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var L=lang(),v;
    if(b.hasAttribute('data-n'))return go((st+1)%5,'[data-n]');
    if((v=b.getAttribute('data-st'))!==null)return go(+v,'[data-st="'+v+'"]');
    if((v=b.getAttribute('data-cr'))!==null){cri=cri===+v?-1:+v;root.querySelectorAll('[data-cr]').forEach(function(x){x.setAttribute('aria-pressed',String(+x.getAttribute('data-cr')===cri));});root.querySelectorAll('mark').forEach(function(x){x.classList.toggle('dim',cri>=0&&+x.getAttribute('data-m')!==cri);});return;}
    if(b.closest('.mx-fb')){clearTimeout(timer);fu=+b.getAttribute('data-f');fun(L);return;}
    if((v=b.getAttribute('data-t'))!==null){if(+v===tab)return;tab=+v;sel=0;draw();root.querySelector('[data-t="'+v+'"]').focus({preventScroll:true});return;}
    if((v=b.getAttribute('data-c'))!==null){sel=+v;root.querySelectorAll('[data-c]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});var d=root.querySelector('.mx-d');d.innerHTML=detail(L);place();if(!reduce){d.classList.remove('in');void d.offsetWidth;d.classList.add('in');}return;}
    if((v=b.getAttribute('data-w'))!==null){whn=+v;draw();root.querySelector('[data-w="'+v+'"]').focus({preventScroll:true});}
  });
  var lw=window.innerWidth;window.addEventListener('resize',function(){if((lw<900)!==(window.innerWidth<900)||(lw<700)!==(window.innerWidth<700))draw();lw=window.innerWidth;});
  draw();

  /* Stampa: le 4 pagine in A4, stesso impianto del dossier LYNX */
  function buildPrint(){
    var L=lang(),d=D[L],old=document.getElementById('dzPrint');if(old)old.remove();
    var logo=document.querySelector('.head .logo'),mark=logo?logo.innerHTML:'';
    var box=document.createElement('div');box.id='dzPrint';box.setAttribute('aria-hidden','true');
    box.innerHTML=d.tabs.map(function(t,i){
      return '<article class="dzp-sheet dz az"><header class="dzp-top"><span class="dzp-logo">'+mark+'</span><span class="dzp-meta">'+esc(d.head)+' · '+esc(d.file)+' · '+esc(d.date)+'</span></header>'+
        '<h2 class="dzp-h"><span>0'+(i+1)+'</span>'+esc(t)+'</h2><section class="dz-page">'+page(i,d,L)+'</section>'+
        '<footer class="dz-foot"><span>'+esc(d.demo)+'</span><span class="dz-pn">'+esc(d.page)+' '+(i+1)+' '+esc(d.of)+' 4</span></footer></article>';
    }).join('');
    document.body.appendChild(box);
  }
  window.__sample=function(){buildPrint();document.documentElement.classList.add('dz-printing');}; /* usata solo per generare i PDF in assets/esempi */
  new MutationObserver(function(){draw();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
