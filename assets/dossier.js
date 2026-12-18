/* SIFT · report interattivo LYNX d'esempio. Azienda, concorrenti e segnali inventati. Nessuna richiesta di rete. */
(function(){
  var root=document.getElementById('dz');if(!root)return;
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

  var D={
    it:{
      head:'LYNX · Analisi azienda',file:'Fascicolo 0427',date:'14 nov 2026',demo:'Esempio dimostrativo · azienda, concorrenti e segnali inventati',
      tabs:['Panoramica','Mercato','Segnali','Come entrare'],page:'Pagina',of:'di',
      p1:{name:'Valtera Software',sub:'Gestionale per aziende di distribuzione · Padova',
        sum:'Ha aperto una sede a Monaco a settembre e sta costruendo per la prima volta una squadra commerciale, guidata da un responsabile vendite arrivato a ottobre da un concorrente.',
        facts:[['Dipendenti','84','+19 in un anno'],['Fondata','2014','Padova'],['Ricavi 2025','9,8 mln €','+22% sul 2024'],['Clienti dichiarati','320+','Italia e Austria']],
        scoreL:'Affinità',scoreS:'su 100, con il tuo profilo ideale',
        bars:[['Settore',90],['Dimensione',76],['Momento',94],['Accesso',68]],
        why:'Perché adesso',whyT:'Sta assumendo tre commerciali e ha un responsabile vendite nuovo: per i prossimi tre mesi sceglierà come lavorare.'},
      p2:{lead:'Con chi compete',
        people:[['NS','Nordica Sistemi · Milano','Concorrente diretto','Ha lanciato un modulo per la logistica: entra nello stesso segmento.','Blog aziendale · 6 nov',3,'a'],
                ['LD','Logica Dati · Bologna','Concorrente diretto','Assume consulenti di vendita in Emilia, dove Valtera sta crescendo.','Annunci di lavoro · 30 ott',2,'b'],
                ['BC','Brera Cloud · Milano','Concorrente indiretto','Vende software simile, ma solo a grandi gruppi.','Sito aziendale',1,'c'],
                ['AH','Alpen Handelssoftware · Innsbruck','Da tenere d\'occhio','Forte in Austria, dove Valtera ha già clienti.','Sito aziendale e notizie di settore',2,'d']],
        conf:'Sovrapposizione con Valtera',note:'Aziende inventate.'},
      p3:{lead:'I segnali, dal più recente',w:{3:'Peso alto',2:'Peso medio',1:'Peso basso'},
        sig:[['12 nov 2026','Tre annunci per commerciali junior in due settimane','Pagina “lavora con noi”',3],
             ['28 ott 2026','Nuovo responsabile vendite, arrivato da un concorrente','Comunicato e profilo pubblico',3],
             ['3 ott 2026','Bilancio 2025 depositato: ricavi +22%, personale +19','Bilancio depositato',2],
             ['16 set 2026','Apre una sede a Monaco per entrare in Germania','Comunicato stampa',2]],
        read:'Letti insieme',readT:'Conti in crescita, una sede nuova, una squadra da costruire: è il momento in cui si decide come lavorerà il commerciale.'},
      p4:{quote:'Parti dalla squadra che sta costruendo, non dal tuo prodotto.',
        steps:['Scrivi alla direzione commerciale questa settimana, mentre la squadra prende forma.','Porta un numero: quanto tempo perde oggi chi entra nella squadra a costruirsi una lista.','Parla del mercato tedesco: è dove stanno andando.'],
        draftL:'Prima riga, da adattare',draftTo:'A: direzione commerciale',
        draft:['Buongiorno, ho visto che state cercando tre commerciali junior','¹','. Chi entra in una squadra nuova di solito passa le prime settimane a costruirsi una lista. Vi va se vi mostro come farli partire con le aziende già lette?'],
        fn:'¹ Pagina “lavora con noi”, 12 nov 2026'}
    },
    en:{
      head:'LYNX · Company analysis',file:'File 0427',date:'14 Nov 2026',demo:'Illustrative sample · company, competitors and signals invented',
      tabs:['Overview','Market','Signals','Way in'],page:'Page',of:'of',
      p1:{name:'Valtera Software',sub:'ERP for distribution companies · Padua',
        sum:'Opened an office in Munich in September and is building a sales team for the first time, led by a head of sales who joined in October from a competitor.',
        facts:[['Employees','84','+19 in a year'],['Founded','2014','Padua'],['2025 revenue','€9.8m','+22% on 2024'],['Stated customers','320+','Italy and Austria']],
        scoreL:'Affinity',scoreS:'out of 100, with your ideal profile',
        bars:[['Sector',90],['Size',76],['Timing',94],['Access',68]],
        why:'Why now',whyT:'Three sales hires and a new head of sales: over the next three months they will decide how the team works.'},
      p2:{lead:'Who it competes with',
        people:[['NS','Nordica Sistemi · Milan','Direct competitor','Launched a logistics module: moving into the same segment.','Company blog · 6 Nov',3,'a'],
                ['LD','Logica Dati · Bologna','Direct competitor','Hiring sales consultants in Emilia, where Valtera is growing.','Job ads · 30 Oct',2,'b'],
                ['BC','Brera Cloud · Milan','Indirect competitor','Similar software, but sold only to large groups.','Company site',1,'c'],
                ['AH','Alpen Handelssoftware · Innsbruck','Worth watching','Strong in Austria, where Valtera already has clients.','Company site and trade news',2,'d']],
        conf:'Overlap with Valtera',note:'Companies invented.'},
      p3:{lead:'The signals, most recent first',w:{3:'High weight',2:'Medium weight',1:'Low weight'},
        sig:[['12 Nov 2026','Three junior sales ads in two weeks','Careers page',3],
             ['28 Oct 2026','New head of sales, joined from a competitor','Announcement and public profile',3],
             ['3 Oct 2026','2025 accounts filed: revenue +22%, headcount +19','Filed accounts',2],
             ['16 Sep 2026','Opens a Munich office to enter Germany','Press release',2]],
        read:'Read together',readT:'Growing accounts, a new office, a team to build: this is when they decide how their salespeople will work.'},
      p4:{quote:'Start from the team they are building, not from your product.',
        steps:['Write to the sales management this week, while the team takes shape.','Bring a number: how long new hires spend building their own list today.','Talk about the German market: that is where they are heading.'],
        draftL:'First line, to adapt',draftTo:'To: sales management',
        draft:['Hello, I saw you are hiring three junior salespeople','¹','. New people on a new team usually spend their first weeks building a list. Can I show you how to get them started with the companies already read?'],
        fn:'¹ Careers page, 12 Nov 2026'}
    }
  };

  var cur=0, reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ring(v){var r=44,c=2*Math.PI*r,off=c*(1-v/100);
    return '<svg class="dz-ring" viewBox="0 0 108 108" aria-hidden="true"><circle cx="54" cy="54" r="'+r+'" class="trk"/><circle cx="54" cy="54" r="'+r+'" class="val" style="stroke-dasharray:'+c.toFixed(1)+';--off:'+off.toFixed(1)+';--full:'+c.toFixed(1)+'"/></svg>';}
  function dots(n){var h='';for(var i=1;i<=3;i++)h+='<i class="'+(i<=n?'on':'')+'"></i>';return '<span class="dz-dots" aria-hidden="true">'+h+'</span>';}

  function page(i,d){
    if(i===0){var p=d.p1;
      return '<div class="dz-p1"><div class="dz-id"><span class="dz-mono" aria-hidden="true">V</span><div><h4 class="dz-name">'+esc(p.name)+'</h4><p class="dz-sub">'+esc(p.sub)+'</p></div></div>'+
        '<div class="dz-cols"><div><p class="dz-sum">'+esc(p.sum)+'</p><dl class="dz-facts">'+p.facts.map(function(f){return '<div><dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd><span>'+esc(f[2])+'</span></div>';}).join('')+'</dl>'+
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
    var p=d.p4;
    return '<blockquote class="dz-quote">'+esc(p.quote)+'</blockquote><div class="dz-cols dz-c4"><ol class="dz-steps">'+p.steps.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ol>'+
      '<figure class="dz-draft"><figcaption>'+esc(p.draftL)+'</figcaption><div class="dz-mail"><span class="dz-to">'+esc(p.draftTo)+'</span><p>'+esc(p.draft[0])+'<sup>'+esc(p.draft[1])+'</sup>'+esc(p.draft[2])+'</p></div><p class="dz-fn">'+esc(p.fn)+'</p></figure></div>';
  }

  function render(anim){
    var d=D[lang()];
    root.innerHTML='<header class="dz-head"><span class="dz-h">'+esc(d.head)+'</span><span class="dz-meta">'+esc(d.file)+' · '+esc(d.date)+'</span></header>'+
      '<div class="dz-tabs" role="tablist">'+d.tabs.map(function(t,i){return '<button type="button" role="tab" id="dzt'+i+'" aria-controls="dzp" aria-selected="'+(i===cur)+'" tabindex="'+(i===cur?0:-1)+'"><span>0'+(i+1)+'</span>'+esc(t)+'</button>';}).join('')+'</div>'+
      '<section class="dz-page'+(anim?' turn':'')+'" id="dzp" role="tabpanel" aria-labelledby="dzt'+cur+'">'+page(cur,d)+'</section>'+
      '<footer class="dz-foot"><span>'+esc(d.demo)+'</span><span class="dz-pn">'+esc(d.page)+' '+(cur+1)+' '+esc(d.of)+' 4</span></footer>';
    var tabs=root.querySelectorAll('[role=tab]');
    tabs.forEach(function(b,i){
      b.addEventListener('click',function(){if(i===cur)return;cur=i;render(!reduce);root.querySelector('#dzt'+i).focus();});
      b.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!n)return;e.preventDefault();cur=(cur+n+4)%4;render(!reduce);root.querySelector('#dzt'+cur).focus();});
    });
    requestAnimationFrame(function(){root.classList.add('ready');});
  }
  render(false);
  /* Stampa: tutte e 4 le pagine in A4, una per foglio */
  function buildPrint(){
    var d=D[lang()],old=document.getElementById('dzPrint');if(old)old.remove();
    var logo=document.querySelector('.f-logo svg, .nav-logo svg, .logo svg');
    var mark=logo?logo.outerHTML:'';
    var box=document.createElement('div');box.id='dzPrint';box.setAttribute('aria-hidden','true');
    box.innerHTML=d.tabs.map(function(t,i){
      return '<article class="dzp-sheet dz"><header class="dzp-top"><span class="dzp-logo">'+mark+'<b>SIFT</b></span><span class="dzp-meta">'+esc(d.head)+' · '+esc(d.file)+' · '+esc(d.date)+'</span></header>'+
        '<h2 class="dzp-h"><span>0'+(i+1)+'</span>'+esc(t)+'</h2><section class="dz-page">'+page(i,d)+'</section>'+
        '<footer class="dz-foot"><span>'+esc(d.demo)+'</span><span class="dz-pn">'+esc(d.page)+' '+(i+1)+' '+esc(d.of)+' 4</span></footer></article>';
    }).join('');
    document.body.appendChild(box);
  }
  window.__dzPrint=function(){
    buildPrint();document.documentElement.classList.add('dz-printing');
    var done=function(){document.documentElement.classList.remove('dz-printing');window.removeEventListener('afterprint',done);};
    window.addEventListener('afterprint',done);
    setTimeout(function(){window.print();},60);
  };
  var pb=document.querySelector('.dz-print:not(.az-print)');if(pb)pb.addEventListener('click',window.__dzPrint);
  new MutationObserver(function(){render(false);}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
