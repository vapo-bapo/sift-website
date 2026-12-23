/* SIFT · report interattivo LYNX d'esempio. Azienda, concorrenti e segnali inventati. Nessuna richiesta di rete. */
(function(){
  var root=document.getElementById('dz');if(!root)return;
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

  var D={
    it:{
      head:'LYNX · Analisi azienda',file:'Dossier 0427',date:'14 nov 2026',demo:'Esempio dimostrativo · azienda, concorrenti e segnali inventati',
      tabs:['Panoramica','Mercato','Segnali','Da dove partire','Cosa manca'],page:'Pagina',of:'di',
      p1:{name:'Valtera Software',sub:'Gestionale per aziende di distribuzione · Padova',
        sum:'Ha aperto una sede a Monaco a settembre e sta costruendo per la prima volta una squadra commerciale.',
        facts:[['Dipendenti','84','+19 in un anno [2]'],['Fondata','2014','Padova [1]'],['Ricavi 2025','9,8 mln €','+22% sul 2024 [2]'],['Clienti dichiarati','320+','Italia e Austria [3]']],
        scoreL:'Affinità',scoreS:'su 100, con il tuo profilo ideale',
        bars:[['Settore',90],['Dimensione',76],['Area',94],['Segnali recenti',68]],
        why:'Perché adesso',whyT:'Sta assumendo tre commerciali e ha una sede nuova: nei prossimi tre mesi sceglierà come lavorare.'},
      p2:{lead:'Con chi compete',
        people:[['NS','Nordica Sistemi · Milano','Concorrente diretto','Ha lanciato un modulo per la logistica: entra nello stesso segmento.','Blog aziendale · 6 nov [7]',3,'a'],
                ['LD','Logica Dati · Bologna','Concorrente diretto','Assume consulenti di vendita in Emilia, dove Valtera sta crescendo.','Annunci di lavoro · 30 ott [8]',2,'b'],
                ['BC','Brera Cloud · Milano','Concorrente indiretto','Vende software simile, ma solo a grandi gruppi.','Sito aziendale [9]',1,'c'],
                ['AH','Alpen Handelssoftware · Innsbruck','Da tenere d\'occhio','Forte in Austria, dove Valtera ha già clienti.','Sito aziendale [10]',2,'d']],
        conf:'Sovrapposizione con Valtera',note:'Aziende inventate.'},
      p3:{lead:'I segnali, dal più recente',w:{3:'Peso alto',2:'Peso medio',1:'Peso basso'},
        sig:[['12 nov 2026','Tre annunci per commerciali junior in due settimane','Pagina “lavora con noi” [4]',3],
             ['28 ott 2026','Annunciata una seconda sede in Emilia','Comunicato stampa [5]',2],
             ['3 ott 2026','Bilancio 2025 depositato: ricavi +22%, personale +19','Bilancio depositato [2]',2],
             ['16 set 2026','Apre una sede a Monaco per entrare in Germania','Comunicato stampa [6]',2]],
        read:'Letti insieme',readT:'Conti in crescita, una sede nuova, una squadra da costruire: è il momento in cui si decide come lavorerà il commerciale.'},
      p4:{quote:'Parti dalla squadra che sta costruendo, non dal tuo prodotto.',
        steps:['Muoviti questa settimana, mentre la squadra prende forma.','Porta un numero: quanto tempo perde oggi chi entra nella squadra a costruirsi una lista.','Parla del mercato tedesco: è dove stanno andando.']},
      p5:{lead:'Cosa le fonti non dicono',miss:['Chi sono i clienti: il sito ne dichiara oltre 320, nessuna fonte ne conferma i nomi.','Quota di mercato: nessun dato nelle fonti consultate.','Conti del 2026: il bilancio non è ancora depositato.'],
        srcL:'Fonti',read:'Lette il 14 nov 2026',src:['Registro delle imprese','Bilancio 2025 · 3 ott 2026','Sito aziendale, senza data','Pagina “lavora con noi” · 12 nov 2026','Comunicato stampa · 28 ott 2026','Comunicato stampa · 16 set 2026','Blog di Nordica Sistemi · 6 nov 2026','Annunci di Logica Dati · 30 ott 2026','Sito di Brera Cloud, senza data','Sito di Alpen Handelssoftware, senza data']}
    },
    en:{
      head:'LYNX · Company analysis',file:'Dossier 0427',date:'14 Nov 2026',demo:'Illustrative sample · company, competitors and signals invented',
      tabs:['Overview','Market','Signals','Where to start','What\'s missing'],page:'Page',of:'of',
      p1:{name:'Valtera Software',sub:'Business software for distribution companies · Padua',
        sum:'Opened an office in Munich in September and is building a sales team for the first time.',
        facts:[['Employees','84','+19 in a year [2]'],['Founded','2014','Padua [1]'],['2025 revenue','€9.8m','+22% on 2024 [2]'],['Stated clients','320+','Italy and Austria [3]']],
        scoreL:'Affinity',scoreS:'with your ideal profile, out of 100',
        bars:[['Sector',90],['Size',76],['Area',94],['Recent signals',68]],
        why:'Why now',whyT:'Three sales hires and a new office: over the next three months they will decide how the team works.'},
      p2:{lead:'Who it competes with',
        people:[['NS','Nordica Sistemi · Milan','Direct competitor','Launched a logistics module: moving into the same segment.','Company blog · 6 Nov [7]',3,'a'],
                ['LD','Logica Dati · Bologna','Direct competitor','Hiring sales consultants in Emilia, where Valtera is growing.','Job ads · 30 Oct [8]',2,'b'],
                ['BC','Brera Cloud · Milan','Indirect competitor','Similar software, but sold only to large groups.','Company site [9]',1,'c'],
                ['AH','Alpen Handelssoftware · Innsbruck','Worth watching','Strong in Austria, where Valtera already has clients.','Company site [10]',2,'d']],
        conf:'Overlap with Valtera',note:'Companies invented.'},
      p3:{lead:'The signals, most recent first',w:{3:'High weight',2:'Medium weight',1:'Low weight'},
        sig:[['12 Nov 2026','Three job ads for junior salespeople in two weeks','Careers page [4]',3],
             ['28 Oct 2026','Second office in Emilia announced','Press release [5]',2],
             ['3 Oct 2026','2025 accounts filed: revenue +22%, headcount +19','Filed accounts [2]',2],
             ['16 Sep 2026','Opens a Munich office to enter Germany','Press release [6]',2]],
        read:'Read together',readT:'Growing revenue, a new office, a team to build: this is when they decide how their salespeople will work.'},
      p4:{quote:'Start from the team they are building, not from your product.',
        steps:['Move this week, while the team takes shape.','Bring a number: how long new hires spend building their own list today.','Talk about the German market: that is where they are heading.']},
      p5:{lead:'What the sources don\'t say',miss:['Who the clients are: the website states over 320, no source confirms any names.','Market share: no data in the sources consulted.','2026 accounts: not filed yet.'],
        srcL:'Sources',read:'Read on 14 Nov 2026',src:['Business register','2025 accounts · 3 Oct 2026','Company website, undated','Careers page · 12 Nov 2026','Press release · 28 Oct 2026','Press release · 16 Sep 2026','Nordica Sistemi blog · 6 Nov 2026','Logica Dati job ads · 30 Oct 2026','Brera Cloud website, undated','Alpen Handelssoftware website, undated']}
    }
  };

  var cur=0, reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ring(v){var r=44,c=2*Math.PI*r,off=c*(1-v/100);
    return '<svg class="dz-ring" viewBox="0 0 108 108" aria-hidden="true"><circle cx="54" cy="54" r="'+r+'" class="trk"/><circle cx="54" cy="54" r="'+r+'" class="val" style="stroke-dasharray:'+c.toFixed(1)+';--off:'+off.toFixed(1)+';--full:'+c.toFixed(1)+'"/></svg>';}
  function dots(n){var h='';for(var i=1;i<=3;i++)h+='<i class="'+(i<=n?'on':'')+'"></i>';return '<span class="dz-dots" aria-hidden="true">'+h+'</span>';}

  function page(i,d){
    if(i===0){var p=d.p1;
      return '<div class="dz-p1"><div class="dz-id"><span class="dz-mono" aria-hidden="true">V</span><div><p class="dz-name">'+esc(p.name)+'</p><p class="dz-sub">'+esc(p.sub)+'</p></div></div>'+
        '<div class="dz-cols"><div><p class="dz-sum">'+esc(p.sum)+'</p><dl class="dz-facts">'+p.facts.map(function(f){return '<div><dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd><dd class="dz-fx">'+esc(f[2])+'</dd></div>';}).join('')+'</dl>'+
        '<div class="dz-why"><b>'+esc(p.why)+'</b><p>'+esc(p.whyT)+'</p></div></div>'+
        '<div class="dz-score"><div class="dz-ringw">'+ring(82)+'<span class="dz-sv">82</span></div><p class="dz-sl"><b>'+esc(p.scoreL)+'</b> '+esc(p.scoreS)+'</p>'+
        '<ul class="dz-bars">'+p.bars.map(function(b){return '<li><span>'+esc(b[0])+'</span><i><b style="--v:'+b[1]+'%"></b></i><em>'+b[1]+'</em></li>';}).join('')+'</ul></div></div></div>';}
    if(i===1){var p=d.p2;
      return '<div class="dz-lrow"><p class="dz-lead">'+esc(p.lead)+'</p><span class="dz-legend">'+dots(3)+esc(p.conf)+'</span></div><ul class="dz-people">'+p.people.map(function(x){
        return '<li class="dz-person t-'+x[6]+'"><span class="dz-av" aria-hidden="true">'+esc(x[0])+'</span><div class="dz-pb"><span class="dz-role">'+esc(x[1])+'</span><span class="dz-tag">'+esc(x[2])+'</span><p>'+esc(x[3])+'</p><span class="dz-way">'+esc(x[4])+'</span></div><span class="dz-conf" title="'+esc(p.conf)+'">'+dots(x[5])+'</span></li>';}).join('')+
        '</ul><p class="dz-fine">'+esc(p.note)+'</p>';}
    if(i===2){var p=d.p3;
      return '<p class="dz-lead">'+esc(p.lead)+'</p><ol class="dz-tl">'+p.sig.map(function(s){
        return '<li class="w'+s[3]+'"><time>'+esc(s[0])+'</time><div><b>'+esc(s[1])+'</b><span class="dz-src">'+esc(s[2])+'</span></div><span class="dz-w">'+esc(p.w[s[3]])+'</span></li>';}).join('')+
        '</ol><div class="dz-why"><b>'+esc(p.read)+'</b><p>'+esc(p.readT)+'</p></div>';}
    if(i===4){var p=d.p5;
      return '<p class="dz-lead">'+esc(p.lead)+'</p><ul class="dz-miss">'+p.miss.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ul>'+
        '<div class="dz-why"><b>'+esc(p.srcL)+'</b><p>'+esc(p.read)+'</p><ol class="dz-srcs">'+p.src.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ol></div>';}
    var p=d.p4;
    return '<blockquote class="dz-quote">'+esc(p.quote)+'</blockquote><div class="dz-cols dz-c4"><ol class="dz-steps">'+p.steps.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ol>'+
      '</div>';
  }

  /* cambio pagina: le linguette restano al loro posto, cambia solo il foglio. Nessun salto della pagina. */
  function pageTo(i,focus){var d=D[lang()];cur=i;
    var pg=root.querySelector('.dz-page');pg.classList.remove('turn');pg.innerHTML=page(cur,d);pg.setAttribute('aria-labelledby','dzt'+i);
    if(!reduce){void pg.offsetWidth;pg.classList.add('turn');}
    root.querySelector('.dz-pn').textContent=d.page+' '+(i+1)+' '+d.of+' '+d.tabs.length;
    root.querySelectorAll('[role=tab]').forEach(function(b,k){b.setAttribute('aria-selected',String(k===i));b.tabIndex=k===i?0:-1;if(k===i&&focus)b.focus({preventScroll:true});});}
  function render(){
    var d=D[lang()];
    root.innerHTML='<header class="dz-head"><span class="dz-h">'+esc(d.head)+'</span><span class="dz-meta">'+esc(d.file)+' · '+esc(d.date)+'</span></header>'+
      '<div class="dz-tabs" role="tablist">'+d.tabs.map(function(t,i){return '<button type="button" role="tab" id="dzt'+i+'" aria-controls="dzp" aria-selected="'+(i===cur)+'" tabindex="'+(i===cur?0:-1)+'"><span>0'+(i+1)+'</span>'+esc(t)+'</button>';}).join('')+'</div>'+
      '<section class="dz-page" id="dzp" role="tabpanel" aria-labelledby="dzt'+cur+'">'+page(cur,d)+'</section>'+
      '<footer class="dz-foot"><span>'+esc(d.demo)+'</span><span class="dz-pn">'+esc(d.page)+' '+(cur+1)+' '+esc(d.of)+' '+d.tabs.length+'</span></footer>';
    var tabs=root.querySelectorAll('[role=tab]');
    tabs.forEach(function(b,i){
      b.addEventListener('click',function(){if(i!==cur)pageTo(i,false);});
      b.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!k)return;e.preventDefault();pageTo((cur+k+tabs.length)%tabs.length,true);});
    });
    requestAnimationFrame(function(){root.classList.add('ready');});
  }
  render();
  /* Stampa: tutte le pagine in A4, una per foglio */
  function buildPrint(){
    var d=D[lang()],old=document.getElementById('dzPrint');if(old)old.remove();
    var logo=document.querySelector('.sn-logo'),mark=logo?logo.innerHTML:'';
    var box=document.createElement('div');box.id='dzPrint';box.setAttribute('aria-hidden','true');
    box.innerHTML=d.tabs.map(function(t,i){
      return '<article class="dzp-sheet dz"><header class="dzp-top"><span class="dzp-logo">'+mark+'</span><span class="dzp-meta">'+esc(d.head)+' · '+esc(d.file)+' · '+esc(d.date)+'</span></header>'+
        '<h2 class="dzp-h"><span>0'+(i+1)+'</span>'+esc(t)+'</h2><section class="dz-page">'+page(i,d)+'</section>'+
        '<footer class="dz-foot"><span>'+esc(d.demo)+'</span><span class="dz-pn">'+esc(d.page)+' '+(i+1)+' '+esc(d.of)+' '+d.tabs.length+'</span></footer></article>';
    }).join('');
    document.body.appendChild(box);
  }
  window.__sample=function(){buildPrint();document.documentElement.classList.add('dz-printing');}; /* usata solo per generare i PDF in assets/esempi */
  new MutationObserver(function(){render();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
