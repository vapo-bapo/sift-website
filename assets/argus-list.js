/* SIFT · lista ARGUS d'esempio (pagina Prodotti). Aziende, segnali e fonti inventati. Nessuna richiesta di rete. */
(function(){
  var root=document.getElementById('lista');if(!root)return;
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  var D={
    it:{flag:"Com'è fatta una lista ARGUS · esempio dimostrativo",head:'Dentro una lista ARGUS',
      brand:'ARGUS · Lista',meta:'Ricerca 0612 · 28 nov 2026',askL:'La richiesta',
      ask:'Aziende manifatturiere B2B nel Triveneto, da 50 a 250 dipendenti, che stanno digitalizzando la produzione.',
      chips:['Triveneto','Manifattura B2B','50-250 dipendenti','Digitalizzazione della produzione'],
      sum:['aziende in linea','su','lette','Soglia di affinità'],
      cols:['Azienda','Affinità','Perché è nella lista','Fonte'],
      rows:[['Nordvia Automazione','Automazione industriale · Vicenza',94,'Ha annunciato una nuova linea produttiva automatizzata e cerca un responsabile IT/OT.','Comunicato aziendale · 18 nov'],
        ['Valmora Meccanica','Lavorazioni di precisione · Treviso',90,'Ha aperto tre posizioni per tecnici IT di produzione in un mese.','Pagina "lavora con noi" · 12 nov'],
        ['Aurevex Componenti','Componenti per impianti · Padova',87,'Raddoppia lo stabilimento con un reparto di assemblaggio automatico.','Notizia locale · 6 nov'],
        ['Ferroviax Sistemi','Sistemi per il ferroviario · Udine',84,'Ha avviato un progetto di tracciabilità dei pezzi in produzione.','Comunicato aziendale · 30 ott'],
        ['Tecnovela Industrie','Lavorazioni e assemblaggi · Trento',80,'Ha vinto un bando Industria 4.0 per digitalizzare il controllo qualità.','Graduatoria del bando · 24 ott'],
        ['Euganea Macchine','Macchine per imballaggio · Padova',76,'Ha scelto un nuovo gestionale e cerca chi lo colleghi alla produzione.','Annuncio di lavoro · 21 ott'],
        ['Lessinia Impianti','Impianti termici · Verona',71,'Nel bilancio 2025 gli investimenti in macchinari crescono del 40%.','Bilancio 2025'],
        ['Piave Plastiche','Stampaggio · Belluno',64,'Ha aperto un secondo turno e cerca un tecnico di manutenzione esperto di PLC.','Annuncio di lavoro · 15 ott']],
      foot:'Esempio dimostrativo: aziende, segnali e fonti sono inventati.',pg:'Pagina 1 di 1',lbl:'Lista ARGUS d\'esempio'},
    en:{flag:'What an ARGUS list looks like · illustrative sample',head:'Inside an ARGUS list',
      brand:'ARGUS · List',meta:'Search 0612 · 28 Nov 2026',askL:'The request',
      ask:'B2B manufacturers in north-east Italy, 50 to 250 employees, that are digitising production.',
      chips:['North-east Italy','B2B manufacturing','50-250 employees','Digitising production'],
      sum:['matching companies','out of','read','Affinity threshold'],
      cols:['Company','Affinity','Why it is on the list','Source'],
      rows:[['Nordvia Automazione','Industrial automation · Vicenza',94,'Announced a new automated production line and is hiring an IT/OT lead.','Company announcement · 18 Nov'],
        ['Valmora Meccanica','Precision machining · Treviso',90,'Opened three roles for production IT technicians in one month.','"Careers" page · 12 Nov'],
        ['Aurevex Componenti','Plant components · Padua',87,'Doubling the plant with an automated assembly department.','Local news · 6 Nov'],
        ['Ferroviax Sistemi','Railway systems · Udine',84,'Started a project to trace parts through production.','Company press release · 30 Oct'],
        ['Tecnovela Industrie','Machining and assembly · Trento',80,'Won an Industry 4.0 grant to digitise quality control.','Grant ranking · 24 Oct'],
        ['Euganea Macchine','Packaging machinery · Padua',76,'Chose a new ERP and is hiring someone to connect it to production.','Job ad · 21 Oct'],
        ['Lessinia Impianti','Heating systems · Verona',71,'Its 2025 accounts show machinery investment up 40%.','2025 accounts'],
        ['Piave Plastiche','Moulding · Belluno',64,'Added a second shift and is hiring a maintenance technician with PLC skills.','Job ad · 15 Oct']],
      foot:'Illustrative sample: companies, signals and sources are invented.',pg:'Page 1 of 1',lbl:'Sample ARGUS list'}
  };
  function render(){
    var d=D[lang()],loc=lang()==='it'?'it-IT':'en-GB';
    root.setAttribute('aria-label',d.lbl);
    root.innerHTML='<div class="subbrief-head al-hd"><span class="subbrief-badge">'+esc(d.flag)+'</span><h3>'+esc(d.head)+'</h3></div>'+
      '<article class="al-sheet"><header class="al-top"><span class="al-brand">'+esc(d.brand)+'</span><span class="al-meta">'+esc(d.meta)+'</span></header>'+
      '<div class="al-ask"><span class="al-k">'+esc(d.askL)+'</span><p>'+esc(d.ask)+'</p><ul class="al-chips">'+d.chips.map(function(c){return '<li>'+esc(c)+'</li>';}).join('')+'</ul></div>'+
      '<p class="al-sum"><b>'+d.rows.length+'</b> '+esc(d.sum[0])+' '+esc(d.sum[1])+' <b>'+(lang()==='it'?'1.240':'1,240')+'</b> '+esc(d.sum[2])+'<span>'+esc(d.sum[3])+' 60</span></p>'+
      '<div class="al-table" role="table"><div class="al-row al-th" role="row">'+['#'].concat(d.cols).map(function(c){return '<span role="columnheader">'+esc(c)+'</span>';}).join('')+'</div>'+
      d.rows.map(function(r,i){return '<div class="al-row" role="row"><span class="al-n" role="cell">'+(i+1)+'</span>'+
        '<span class="al-co" role="cell"><b>'+esc(r[0])+'</b><small>'+esc(r[1])+'</small></span>'+
        '<span class="al-af" role="cell"><b>'+r[2]+'</b><i aria-hidden="true"><em style="--v:'+((r[2]-40)/60*100).toFixed(0)+'%"></em><u style="--t:'+((60-40)/60*100).toFixed(0)+'%"></u></i></span>'+
        '<span class="al-why" role="cell">'+esc(r[3])+'</span><span class="al-src" role="cell">'+esc(r[4])+'</span></div>';}).join('')+'</div>'+
      '<footer class="al-foot"><span>'+esc(d.foot)+'</span><span>'+esc(d.pg)+'</span></footer></article>';
  }
  render();
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
