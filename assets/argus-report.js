/* SIFT · report ARGUS d'esempio (pagina Prodotti). Aziende, segnali e fonti inventati. Nessuna richiesta di rete. */
(function(){
  var root=document.getElementById('az');if(!root)return;
  var wrap=document.getElementById('azDos');
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function n(v,L){return L==='it'?String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'.'):String(v).replace(/\B(?=(\d{3})+(?!\d))/g,',');}

  var ROWS={
    it:[['Nordvia Automazione','Automazione industriale · Vicenza',94,'Ha annunciato una nuova linea produttiva automatizzata.','Comunicato aziendale · 18 nov'],
        ['Valmora Meccanica','Lavorazioni di precisione · Treviso',90,'Ha aperto tre posizioni per tecnici IT di produzione in un mese.','Pagina "lavora con noi" · 12 nov'],
        ['Aurevex Componenti','Componenti per impianti · Padova',87,'Raddoppia lo stabilimento con un reparto di assemblaggio automatico.','Notizia locale · 6 nov'],
        ['Ferroviax Sistemi','Sistemi per il ferroviario · Udine',84,'Ha avviato un progetto di tracciabilità dei pezzi in produzione.','Comunicato aziendale · 30 ott'],
        ['Tecnovela Industrie','Lavorazioni e assemblaggi · Trento',80,'Ha aperto due posizioni per il controllo qualità automatico in un mese.','Annunci di lavoro · 24 ott'],
        ['Euganea Macchine','Macchine per imballaggio · Padova',76,'Ha annunciato un secondo stabilimento a Rovereto.','Notizia locale · 21 ott'],
        ['Lessinia Impianti','Impianti termici · Verona',71,'Nel bilancio 2025 gli investimenti in macchinari crescono del 40%.','Bilancio 2025'],
        ['Piave Plastiche','Stampaggio · Belluno',64,'Ha aperto un secondo turno e cerca un tecnico di manutenzione esperto di PLC.','Annuncio di lavoro · 15 ott']],
    en:[['Nordvia Automazione','Industrial automation · Vicenza',94,'Announced a new automated production line.','Company announcement · 18 Nov'],
        ['Valmora Meccanica','Precision machining · Treviso',90,'Opened three roles for production IT technicians in one month.','"Careers" page · 12 Nov'],
        ['Aurevex Componenti','Plant components · Padua',87,'Doubling the plant with an automated assembly department.','Local news · 6 Nov'],
        ['Ferroviax Sistemi','Railway systems · Udine',84,'Started a project to trace parts through production.','Company announcement · 30 Oct'],
        ['Tecnovela Industrie','Machining and assembly · Trento',80,'Opened two roles for automated quality control in one month.','Job ads · 24 Oct'],
        ['Euganea Macchine','Packaging machinery · Padua',76,'Announced a second plant in Rovereto.','Local news · 21 Oct'],
        ['Lessinia Impianti','Heating systems · Verona',71,'Its 2025 accounts show machinery investment up 40%.','2025 accounts'],
        ['Piave Plastiche','Moulding · Belluno',64,'Added a second shift and is hiring a maintenance technician with PLC skills.','Job ad · 15 Oct']]
  };

  /* scheda di ogni azienda: dimensione, criteri (1 sì, .5 in parte, 0 non risulta), da verificare, primo passo */
  var CARD={it:[['Circa 140 dipendenti',[1, 1, 1, 1, 0.5],'Data di avvio della linea: il comunicato non la indica.','Apre una linea automatizzata: entra mentre il progetto prende forma.'],
      ['Circa 95 dipendenti',[1, 1, 1, 1, 0],'Dipendenti: il dato più recente è del 2024.','Tre tecnici in arrivo: parla di come farli partire in fretta.'],
      ['Circa 210 dipendenti',[1, 1, 0.5, 1, 0.5],'Dimensione: con il nuovo reparto potrebbe superare i 250 dipendenti.','Parla del nuovo reparto di assemblaggio: è lì che cambia il lavoro.'],
      ['Circa 180 dipendenti',[1, 1, 1, 0.5, 0.5],'Fornitore del progetto: nessuna fonte lo indica.','Chiedi come tracciano i pezzi oggi: è il problema che stanno risolvendo.'],
      ['Circa 50 dipendenti',[1, 1, 0.5, 1, 0],'Dipendenti: due fonti danno numeri diversi, 48 e 60.','Sta costruendo adesso il reparto qualità: parti dai tempi, non dal prodotto.'],
      ['Circa 160 dipendenti',[1, 1, 1, 0.5, 0],'Tempi del secondo stabilimento: la notizia non li riporta.','Parti dal secondo stabilimento, prima che entri in funzione.'],
      ['Circa 75 dipendenti',[0.5, 1, 1, 0.5, 0],'Settore: il sito non chiarisce se produce o installa soltanto.','Hanno appena investito in macchinari: chiedi cosa devono far rendere.'],
      ['Circa 55 dipendenti',[0.5, 1, 0.5, 0.5, 0],'Settore: una parte del lavoro è per conto terzi.','Parti dalla manutenzione: è la figura che stanno cercando.']],
    en:[['About 140 employees',[1, 1, 1, 1, 0.5],'Start date of the line: the announcement doesn\'t give one.','Opening an automated line: get in while the project is being defined.'],
      ['About 95 employees',[1, 1, 1, 1, 0],'Headcount: the latest figure is from 2024.','Three technicians arriving: talk about getting them up to speed.'],
      ['About 210 employees',[1, 1, 0.5, 1, 0.5],'Size: the new department could take it past 250 employees.','Talk about the new assembly department: that is where the work is changing.'],
      ['About 180 employees',[1, 1, 1, 0.5, 0.5],'Supplier for the project: no source names one.','Ask how they trace parts today: it is the problem they are solving.'],
      ['About 50 employees',[1, 1, 0.5, 1, 0],'Headcount: two sources give different figures, 48 and 60.','It is building its quality team now: lead with timing, not with your product.'],
      ['About 160 employees',[1, 1, 1, 0.5, 0],'Timing of the second plant: the news story doesn\'t say.','Start from the second plant, before it opens.'],
      ['About 75 employees',[0.5, 1, 1, 0.5, 0],'Sector: the website doesn\'t make clear whether it manufactures or only installs.','They have just invested in machinery: ask what it has to deliver.'],
      ['About 55 employees',[0.5, 1, 0.5, 0.5, 0],'Sector: part of the work is done for third parties.','Start from maintenance: it is the role they are hiring for.']]};

  var D={
    it:{
      cover:{file:'Ricerca 0612',date:'28 nov 2026',k:'ARGUS · Ricerca di aziende',t:'Manifattura B2B, Triveneto',m:'Sintesi · Lista · Mercato · Da dove partire',open:'Apri il report',stamp:'Esempio'},
      head:'ARGUS · Ricerca di aziende',file:'Ricerca 0612',date:'28 nov 2026',demo:'Esempio dimostrativo · aziende, segnali e fonti inventati',
      tabs:['Sintesi','Le aziende','Il mercato','Da dove partire'],page:'Pagina',of:'di',
      p1:{askL:'La richiesta',ask:'Aziende manifatturiere B2B nel Triveneto, da 50 a 250 dipendenti, che stanno digitalizzando la produzione.',
        chips:['Triveneto','Manifattura B2B','50-250 dipendenti','Digitalizzazione della produzione'],
        fun:[['Esaminate',1240,'bilanci, annunci, notizie, siti aziendali'],['Analizzate',186,'lette una per una'],['In linea',42,'sopra la soglia di affinità 60']],
        why:'Cosa emerge',whyT:'Una su quattro quest\'anno sta aprendo una linea nuova o rifacendo un reparto. Vicenza, Padova e Treviso da sole ne contano 27 su 42.',
        avgL:'Affinità media',avgS:'delle 42 aziende in linea',
        hist:[['90-100',6],['80-89',14],['70-79',13],['60-69',9]]},
      p2:{lead:'Otto delle 42 aziende, in ordine di affinità',th:'Soglia di affinità 60',cols:['Azienda','Affinità','Perché è qui','Fonte'],more:'Le altre 34 aziende sono nel report completo, con la stessa scheda.',
        cr:['Settore','Area','Dimensione','Digitalizzazione','Progetto in corso'],st:['sì','in parte','non risulta'],chk:'Da verificare',step:'Primo passo',tap:'Tocca un\'azienda per aprire la sua scheda',exN:'L\'affinità misura quanto l\'azienda corrisponde al profilo che ci hai dato, non quanto è probabile che compri.'},
      p3:{sigL:'I segnali che le hanno portate in lista',sig:[['Assunzioni tecniche',17],['Nuove linee o reparti',11],['Investimenti in bilancio',7],['Nuovi prodotti o servizi',4],['Nuove sedi',3]],
        geoL:'Dove sono',geo:[['Vicenza',11],['Padova',9],['Treviso',7],['Verona',6],['Udine',4],['Trento',3],['Belluno',2]],
        exL:'Le 144 che non sono in lista, e perché',ex:[['Nessun segnale recente',61],['Fuori dimensione',58],['Non manifatturiere',25]],
        why:'Come si muove il mercato',whyT:'Si muove quando arrivano ordini grandi o incentivi, non per spinta propria: 18 delle 42 hanno un segnale negli ultimi trenta giorni.'},
      p4:{quote:'Parti da chi sta aprendo una linea nuova: sta decidendo adesso.',
        prio:[['Questa settimana','Nordvia Automazione',94,'Apre una linea automatizzata: entra mentre il progetto prende forma.'],
              ['Entro 15 giorni','Valmora Meccanica',90,'Tre tecnici in arrivo: parla di come farli partire in fretta.'],
              ['Entro il mese','Tecnovela Industrie',80,'Sta costruendo adesso il reparto qualità: parti dai tempi, non dal prodotto.']],
        calL:'Quando muoversi, per tutte le 42',cal:[['Questa settimana',6],['Entro 15 giorni',14],['Entro il mese',22]],
        note:'Nel report completo ogni azienda in linea ha la sua riga su da dove partire.'}
    },
    en:{
      cover:{file:'Search 0612',date:'28 Nov 2026',k:'ARGUS · Company search',t:'B2B manufacturing, north-east Italy',m:'Summary · List · Market · Where to start',open:'Open the report',stamp:'Sample'},
      head:'ARGUS · Company search',file:'Search 0612',date:'28 Nov 2026',demo:'Illustrative sample · companies, signals and sources invented',
      tabs:['Summary','The companies','The market','Where to start'],page:'Page',of:'of',
      p1:{askL:'The request',ask:'B2B manufacturers in north-east Italy, 50 to 250 employees, that are digitising production.',
        chips:['North-east Italy','B2B manufacturing','50-250 employees','Digitising production'],
        fun:[['Scanned',1240,'accounts, job ads, news, company websites'],['Analysed',186,'read one by one'],['Matching',42,'above the affinity threshold of 60']],
        why:'What stands out',whyT:'One in four is opening a new line or rebuilding a department this year. Vicenza, Padua and Treviso alone account for 27 of the 42.',
        avgL:'Average affinity',avgS:'across the 42 matching companies',
        hist:[['90-100',6],['80-89',14],['70-79',13],['60-69',9]]},
      p2:{lead:'Eight of the 42 companies, ordered by affinity',th:'Affinity threshold 60',cols:['Company','Affinity','Why it is here','Source'],more:'The other 34 companies are in the full report, with the same detail.',
        cr:['Sector','Area','Size','Digitisation','Project under way'],st:['yes','in part','not found'],chk:'To verify',step:'First step',tap:'Tap a company to open its card',exN:'Affinity measures how closely the company matches the profile you gave us, not how likely it is to buy.'},
      p3:{sigL:'The signals that put them on the list',sig:[['Technical hiring',17],['New lines or departments',11],['Investment shown in the accounts',7],['New products or services',4],['New sites',3]],
        geoL:'Where they are',geo:[['Vicenza',11],['Padua',9],['Treviso',7],['Verona',6],['Udine',4],['Trento',3],['Belluno',2]],
        exL:'The 144 that did not make the list, and why',ex:[['No recent signal',61],['Outside the size range',58],['Not manufacturers',25]],
        why:'How the market moves',whyT:'It moves when big orders or incentives arrive, not on its own: 18 of the 42 have a signal from the last thirty days.'},
      p4:{quote:'Start with the ones opening a new line: they are deciding now.',
        prio:[['This week','Nordvia Automazione',94,'Opening an automated line: get in while the project is being defined.'],
              ['Within 15 days','Valmora Meccanica',90,'Three technicians arriving: talk about getting them up to speed.'],
              ['Within the month','Tecnovela Industrie',80,'It is building its quality team now: lead with timing, not with your product.']],
        calL:'When to move, across all 42',cal:[['This week',6],['Within 15 days',14],['Within the month',22]],
        note:'In the full report every matching company has its own line on where to start.'}
    }
  };

  var cur=0,op=0,reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
      return '<div class="dz-lrow"><p class="dz-lead">'+esc(p.lead)+'<small class="al-tap">'+esc(p.tap)+'</small></p><span class="az-th">'+esc(p.th)+'</span></div>'+
        '<div class="al-table" role="table"><div class="al-row al-th" role="row">'+['#'].concat(p.cols).map(function(c){return '<span role="columnheader">'+esc(c)+'</span>';}).join('')+'</div>'+
        R.map(function(r,k){var c=CARD[L][k],o=k===op;return '<div class="al-row'+(o?' is-op':'')+'" role="row" data-k="'+k+'"><span class="al-n" role="cell">'+(k+1)+'</span><span class="al-co" role="cell"><button type="button" class="al-b" aria-expanded="'+o+'">'+esc(r[0])+'</button><small>'+esc(r[1])+'</small></span>'+
          '<span class="al-af" role="cell"><b>'+r[2]+'</b><i aria-hidden="true"><em style="--v:'+((r[2]-40)/60*100).toFixed(0)+'%"></em><u style="--t:33%"></u></i></span>'+
          '<span class="al-why" role="cell">'+esc(r[3])+'</span><span class="al-src" role="cell">'+esc(r[4])+'</span>'+
          '<div class="al-d" role="cell"'+(o?'':' hidden')+'><ul class="al-cr">'+p.cr.map(function(t,z){var v=c[1][z],w=v>=1?0:v>0?1:2;return '<li class="c'+w+'"><i aria-hidden="true"></i><b>'+esc(t)+'</b><small>'+esc(z===2&&w===0?c[0]:p.st[w])+'</small></li>';}).join('')+'</ul>'+
          '<div class="al-2"><p class="al-chk"><b>'+esc(p.chk)+'</b>'+esc(c[2])+'</p><p class="al-stp"><b>'+esc(p.step)+'</b>'+esc(c[3])+'</p></div></div></div>';}).join('')+'</div>'+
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

  function cover(d){if(!wrap)return;var c=d.cover;
    wrap.querySelectorAll('[data-az]').forEach(function(e){var k=e.getAttribute('data-az');if(c[k]!==undefined)e.textContent=c[k];});
    var b=wrap.querySelector('.ds-cover');if(b)b.setAttribute('aria-label',(lang()==='it'?'Apri il report ARGUS d\'esempio':'Open the sample ARGUS report'));
    root.setAttribute('aria-label',lang()==='it'?'Report ARGUS d\'esempio, aziende inventate':'Sample ARGUS report, invented companies');}

  /* cambio pagina: le linguette restano al loro posto, cambia solo il foglio. Nessun salto della pagina. */
  function pageTo(i,focus){var L=lang(),d=D[L];cur=i;
    var pg=root.querySelector('.dz-page');pg.classList.remove('turn');pg.innerHTML=page(cur,d,L);pg.setAttribute('aria-labelledby','azt'+i);
    if(!reduce){void pg.offsetWidth;pg.classList.add('turn');}
    root.querySelector('.dz-pn').textContent=d.page+' '+(i+1)+' '+d.of+' '+d.tabs.length;
    root.querySelectorAll('[role=tab]').forEach(function(b,k){b.setAttribute('aria-selected',String(k===i));b.tabIndex=k===i?0:-1;if(k===i&&focus)b.focus({preventScroll:true});});}
  function render(){
    var L=lang(),d=D[L];cover(d);
    root.innerHTML='<header class="dz-head"><span class="dz-h">'+esc(d.head)+'</span><span class="dz-meta">'+esc(d.file)+' · '+esc(d.date)+'</span></header>'+
      '<div class="dz-tabs" role="tablist">'+d.tabs.map(function(t,i){return '<button type="button" role="tab" id="azt'+i+'" aria-controls="azp" aria-selected="'+(i===cur)+'" tabindex="'+(i===cur?0:-1)+'"><span>0'+(i+1)+'</span>'+esc(t)+'</button>';}).join('')+'</div>'+
      '<section class="dz-page" id="azp" role="tabpanel" aria-labelledby="azt'+cur+'">'+page(cur,d,L)+'</section>'+
      '<footer class="dz-foot"><span>'+esc(d.demo)+'</span><span class="dz-pn">'+esc(d.page)+' '+(cur+1)+' '+esc(d.of)+' 4</span></footer>';
    var tabs=root.querySelectorAll('[role=tab]');
    tabs.forEach(function(b,i){
      b.addEventListener('click',function(){if(i!==cur)pageTo(i,false);});
      b.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!k)return;e.preventDefault();pageTo((cur+k+tabs.length)%tabs.length,true);});
    });
  }
  root.addEventListener('click',function(e){var r=e.target.closest('.al-row[data-k]');if(!r||e.target.closest('.al-d'))return;var k=+r.getAttribute('data-k');op=op===k?-1:k;
    root.querySelectorAll('.al-row[data-k]').forEach(function(x){var o=+x.getAttribute('data-k')===op;x.classList.toggle('is-op',o);x.querySelector('.al-d').hidden=!o;x.querySelector('.al-b').setAttribute('aria-expanded',String(o));});});
  render();

  /* Stampa: le 4 pagine in A4, stesso impianto del dossier LYNX */
  function buildPrint(){
    var L=lang(),d=D[L],old=document.getElementById('dzPrint');if(old)old.remove();
    var logo=document.querySelector('.sn-logo'),mark=logo?logo.innerHTML:'';
    var box=document.createElement('div');box.id='dzPrint';box.setAttribute('aria-hidden','true');
    box.innerHTML=d.tabs.map(function(t,i){
      return '<article class="dzp-sheet dz az"><header class="dzp-top"><span class="dzp-logo">'+mark+'</span><span class="dzp-meta">'+esc(d.head)+' · '+esc(d.file)+' · '+esc(d.date)+'</span></header>'+
        '<h2 class="dzp-h"><span>0'+(i+1)+'</span>'+esc(t)+'</h2><section class="dz-page">'+page(i,d,L)+'</section>'+
        '<footer class="dz-foot"><span>'+esc(d.demo)+'</span><span class="dz-pn">'+esc(d.page)+' '+(i+1)+' '+esc(d.of)+' 4</span></footer></article>';
    }).join('');
    document.body.appendChild(box);
  }
  window.__sample=function(){buildPrint();document.documentElement.classList.add('dz-printing');}; /* usata solo per generare i PDF in assets/esempi */
  new MutationObserver(function(){render();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
