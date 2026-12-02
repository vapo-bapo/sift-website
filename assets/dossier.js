/* SIFT · dossier LYNX d'esempio. Azienda, persone e segnali inventati. Nessuna richiesta di rete. */
(function(){
  var root=document.getElementById('dz');if(!root)return;
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

  var D={
    it:{
      head:'LYNX · Analisi azienda',file:'Fascicolo 0427',date:'14 nov 2026',demo:'Esempio dimostrativo · azienda, persone e segnali inventati',
      tabs:['Panoramica','Persone','Segnali','Come entrare'],page:'Pagina',of:'di',
      p1:{name:'Valtera Software',sub:'Gestionale per aziende di distribuzione · Padova',
        sum:'Ha chiuso un round a settembre e sta costruendo per la prima volta una squadra commerciale. Le scelte sugli strumenti passano dal nuovo responsabile vendite, arrivato a ottobre da un concorrente.',
        facts:[['Dipendenti','84','+19 in un anno'],['Fondata','2014','Padova'],['Ultimo round','set 2026','Serie A'],['Clienti dichiarati','320+','Italia e Austria']],
        scoreL:'Punteggio',scoreS:'su 100, rispetto al tuo cliente ideale',
        bars:[['Settore',90],['Dimensione',76],['Momento',94],['Accesso',68]],
        why:'Perché adesso',whyT:'Sta assumendo tre commerciali e ha un responsabile vendite nuovo: per i prossimi tre mesi sceglierà come lavorare.'},
      p2:{lead:'Chi probabilmente pesa sulla decisione',
        people:[['MR','Responsabile vendite','Probabile sostenitore','Arrivato a ottobre. Deve mettere in piedi la squadra in fretta.','LinkedIn, dopo il suo post sulle assunzioni',3,'a'],
                ['LB','Direttrice operations','Probabile influenzatrice','Ha guidato il passaggio al nuovo CRM: sceglie gli strumenti.','Presentazione dal responsabile vendite',2,'b'],
                ['AC','Direttore finanziario','Probabile chi firma','Approva le spese sopra una certa soglia.','Solo dopo il primo incontro',2,'c'],
                ['GT','Fondatore e CEO','Da tenere informato','Ha annunciato il round e parla di crescita.','Non come primo contatto',1,'d']],
        conf:'Quanto ne siamo sicuri',note:'I ruoli sono ipotesi sulla trattativa, non dati sulle persone. Iniziali inventate.'},
      p3:{lead:'I segnali, dal più recente',w:{3:'Peso alto',2:'Peso medio',1:'Peso basso'},
        sig:[['12 nov 2026','Tre annunci per commerciali junior in due settimane','Pagina “lavora con noi”',3],
             ['28 ott 2026','Nuovo responsabile vendite, arrivato da un concorrente','Comunicato e profilo pubblico',3],
             ['3 ott 2026','Passaggio a un nuovo CRM, annunciato sul blog','Blog aziendale',2],
             ['16 set 2026','Round di Serie A, con l\'obiettivo di entrare in Germania','Comunicato stampa',2]],
        read:'Letti insieme',readT:'Soldi appena arrivati, una squadra da costruire, strumenti appena cambiati: è il momento in cui si decide come lavorerà il commerciale.'},
      p4:{quote:'Parti dalla squadra che sta costruendo, non dal tuo prodotto.',
        steps:['Scrivi al responsabile vendite questa settimana, mentre seleziona le persone.','Porta un numero: quanto tempo perde oggi chi entra nella squadra a costruirsi una lista.','Coinvolgi operations solo dopo la prima risposta.'],
        draftL:'Prima riga, da adattare',draftTo:'A: M. R., Responsabile vendite',
        draft:['Ciao M., ho visto che state cercando tre commerciali junior','¹','. Chi entra in una squadra nuova di solito passa le prime settimane a costruirsi una lista. Ti va se ti mostro come potrebbero partire con le aziende già lette?'],
        fn:'¹ Pagina “lavora con noi”, 12 nov 2026'}
    },
    en:{
      head:'LYNX · Company analysis',file:'File 0427',date:'14 Nov 2026',demo:'Illustrative sample · company, people and signals invented',
      tabs:['Overview','People','Signals','Way in'],page:'Page',of:'of',
      p1:{name:'Valtera Software',sub:'ERP for distribution companies · Padua',
        sum:'Closed a funding round in September and is building a sales team for the first time. Tooling decisions go through the new head of sales, who joined in October from a competitor.',
        facts:[['Employees','84','+19 in a year'],['Founded','2014','Padua'],['Last round','Sep 2026','Series A'],['Stated customers','320+','Italy and Austria']],
        scoreL:'Fit score',scoreS:'out of 100, against your ideal customer',
        bars:[['Sector',90],['Size',76],['Timing',94],['Access',68]],
        why:'Why now',whyT:'Three sales hires and a new head of sales: over the next three months they will decide how the team works.'},
      p2:{lead:'Who is likely to shape the decision',
        people:[['MR','Head of sales','Likely champion','Joined in October. Has to build the team fast.','LinkedIn, after their post about hiring',3,'a'],
                ['LB','Head of operations','Likely influencer','Led the move to the new CRM: picks the tools.','Introduced by the head of sales',2,'b'],
                ['AC','CFO','Likely budget holder','Approves spending above a set threshold.','Only after the first meeting',2,'c'],
                ['GT','Founder and CEO','Keep informed','Announced the round and talks about growth.','Not as a first contact',1,'d']],
        conf:'How sure we are',note:'Roles are hypotheses about the deal, not facts about the people. Initials invented.'},
      p3:{lead:'The signals, most recent first',w:{3:'High weight',2:'Medium weight',1:'Low weight'},
        sig:[['12 Nov 2026','Three junior sales ads in two weeks','Careers page',3],
             ['28 Oct 2026','New head of sales, joined from a competitor','Announcement and public profile',3],
             ['3 Oct 2026','Move to a new CRM, announced on the blog','Company blog',2],
             ['16 Sep 2026','Series A round, aiming to enter Germany','Press release',2]],
        read:'Read together',readT:'Fresh money, a team to build, tools just changed: this is when they decide how their salespeople will work.'},
      p4:{quote:'Start from the team they are building, not from your product.',
        steps:['Write to the head of sales this week, while they are hiring.','Bring a number: how long new hires spend building their own list today.','Bring operations in only after the first reply.'],
        draftL:'First line, to adapt',draftTo:'To: M. R., Head of sales',
        draft:['Hi M., I saw you are hiring three junior salespeople','¹','. New people on a new team usually spend their first weeks building a list. Would it help if I showed you how they could start with the companies already read?'],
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
  var pb=document.querySelector('.dz-print');if(pb)pb.addEventListener('click',window.__dzPrint);
  new MutationObserver(function(){render(false);}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
