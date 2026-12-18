/* SIFT · livello 2. Testi bilingui dei blocchi nuovi, lettura in diretta della home, conteggi e ingressi.
   Nessuna richiesta di rete, nessun salvataggio. Con "riduci movimento" mostra lo stato finale. */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}

  var T={
    en:{
      'live.top':'ARGUS · reading now','live.count':'companies read','live.foot':'Illustrative example · companies invented',
      'live.why':'Why now','live.src':'Where we saw it','live.who':'Who to write to','live.open':'How to open',
      'big.unit':'hours a year',
      'big.txt':'That is how long a salesperson spends looking for companies and working out who to talk to, instead of selling. We give that time back.',
      'week.l':'every week','big.src':'17% of the working week (Salesforce, State of Sales 2024) over 1,700 hours worked a year. Our calculation.',
      'flow.1':'Collect','flow.1d':'Filings, job ads, news, company sites',
      'flow.2':'Connect','flow.2d':'Which fragments belong together',
      'flow.3':'Weigh','flow.3d':'Against the profile you gave us',
      'flow.4':'Interpret','flow.4d':'Why this company, why now',
      'map.co':'The company',
      'dz.file':'File 0427','dz.date':'14 Nov 2026','dz.ck':'LYNX · Company analysis','dz.name':'Valtera Software','dz.csub':'Overview · Market · Signals · Way in','dz.stamp':'Sample','dos.open':'Open the report','vs.h':"The same request, two results.",'vs.sub':"We gave the same request to a bought list and to ARGUS. The bought list filters by sector code and region and puts names in alphabetical order, with no reason given. ARGUS looks at what each company is doing and ranks it by affinity with your ideal profile. Pick a request and switch between the two.",'vs.foot':"Illustrative example, companies invented. The score measures affinity with your ideal profile, not how likely the company is to buy.",'vs.al':"Compare a bought list with ARGUS",'vs.r1':"Company",'vs.r2':"Profile",'vs.r3':"Why now",'vs.r4':"Source",'vs.r5':"Who to write to",'vs.r6':"How to open",'vs.at':"Bought list",'vs.a1':"Brenta Meccanica S.r.l.",'vs.a2':"Machine tools · 50-99 employees · Vicenza",'vs.a3':"Not stated",'vs.a4':"Purchased database, last update unknown",'vs.a5':"An info@ address and the switchboard",'vs.a6':"Not stated",'vs.bt':"SIFT report",'vs.b1':"Brenta Meccanica · score 91",'vs.b2':"Machine tools, Vicenza. Opening a new line.",'vs.b3':"Three ads for maintenance technicians in two weeks: a new line is starting up.",'vs.b4':"\"Careers\" page, 12 Nov, with the link",'vs.b5':"Plant manager",'vs.b6':"Start from when the new line goes live.",'trk.1':"Brief",'trk.2':"Signals",'trk.3':"Analysis",'trk.4':"Delivery",'trk.stamp':"Delivered",'dz.print':"Print the sample",'vs.q0':'Clients','vs.q1':'Competitors','vs.q2':'Suppliers','vs.ask':'Your request','vs.inal':'Pick a request','dz.ask':'Want a report like this on a company you care about?',
      'ask.label':'Who are you looking for?','ask.ph':'e.g. manufacturers in Veneto that export','ask.go':'Read','ask.now':'reading',
      'calc.h':'Run the numbers for your team','calc.p':'People looking for clients','calc.o':'Hours a week, each','calc.hy':'hours a year','calc.hy2':'hours a year, at least','calc.lost':'Time lost looking','calc.saved':'Time saved with SIFT','calc.note':'Rough estimate over 42.5 working weeks (1,700 hours a year). Time saved counts only the research SIFT does in full: 9 points out of the 17 in the week (Salesforce, State of Sales 2024).','map.p1':'Champion','map.p2':'Influencer','map.p3':'Budget holder','map.cap':'Roles in the decision'
    },
    it:{
      'live.top':'ARGUS · lettura in corso','live.count':'aziende lette','live.foot':'Esempio illustrativo · aziende inventate',
      'live.why':'Perché adesso','live.src':"Dove l'abbiamo visto",'live.who':'A chi scrivere','live.open':'Come aprire',
      'big.unit':"ore l'anno",
      'big.txt':'È il tempo che un commerciale passa a cercare aziende e a capire con chi parlare, invece di vendere. Quel tempo te lo restituiamo.',
      'week.l':'ogni settimana','big.src':'17% della settimana lavorativa (Salesforce, State of Sales 2024) su 1.700 ore lavorate in un anno. Calcolo nostro.',
      'flow.1':'Raccogliamo','flow.1d':'Bilanci, annunci, notizie, siti aziendali',
      'flow.2':'Colleghiamo','flow.2d':'Quali frammenti vanno insieme',
      'flow.3':'Pesiamo','flow.3d':'Rispetto al profilo che ci hai dato',
      'flow.4':'Interpretiamo','flow.4d':'Perché questa azienda, perché adesso',
      'map.co':"L'azienda",
      'dz.file':'Fascicolo 0427','dz.date':'14 nov 2026','dz.ck':'LYNX · Analisi azienda','dz.name':'Valtera Software','dz.csub':'Panoramica · Mercato · Segnali · Come entrare','dz.stamp':'Esempio','dos.open':'Apri il report','vs.h':"La stessa richiesta, due risultati.",'vs.sub':"Abbiamo dato la stessa richiesta a una lista comprata e ad ARGUS. La lista comprata filtra per codice di settore e regione e mette i nomi in ordine alfabetico, senza un perché. ARGUS guarda cosa sta facendo ogni azienda e la ordina per affinità con il tuo profilo ideale. Scegli una richiesta e passa dall'una all'altra.",'vs.foot':"Esempio illustrativo, aziende inventate. Il punteggio misura l'affinità con il tuo profilo ideale, non la probabilità che l'azienda compri.",'vs.al':"Confronta una lista comprata con ARGUS",'vs.r1':"Azienda",'vs.r2':"Profilo",'vs.r3':"Perché adesso",'vs.r4':"Fonte",'vs.r5':"A chi scrivere",'vs.r6':"Come aprire",'vs.at':"Lista comprata",'vs.a1':"Brenta Meccanica S.r.l.",'vs.a2':"Macchine utensili · 50-99 dipendenti · Vicenza",'vs.a3':"Non indicato",'vs.a4':"Database acquistato, aggiornamento sconosciuto",'vs.a5':"Un indirizzo info@ e il centralino",'vs.a6':"Non indicato",'vs.bt':"Report SIFT",'vs.b1':"Brenta Meccanica · punteggio 91",'vs.b2':"Macchine utensili, Vicenza. Sta aprendo una nuova linea.",'vs.b3':"Tre annunci per tecnici di manutenzione in due settimane: sta avviando una nuova linea.",'vs.b4':"Pagina \"lavora con noi\", 12 nov, con il link",'vs.b5':"Responsabile di stabilimento",'vs.b6':"Parti dai tempi di avvio della nuova linea.",'trk.1':"Brief",'trk.2':"Segnali",'trk.3':"Analisi",'trk.4':"Consegna",'trk.stamp':"Consegnato",'dz.print':"Stampa l'esempio",'vs.q0':'Clienti','vs.q1':'Concorrenti','vs.q2':'Fornitori','vs.ask':'La tua richiesta','vs.inal':'Scegli una richiesta','dz.ask':'Vuoi un report così su un\'azienda che ti interessa?',
      'ask.label':'Chi stai cercando?','ask.ph':'es. manifatturiere venete che esportano','ask.go':'Leggi','ask.now':'leggo',
      'calc.h':'Fai il conto per il tuo team','calc.p':'Persone che cercano clienti','calc.o':'Ore a settimana, a testa','calc.hy':"ore l'anno",'calc.hy2':"ore l'anno, almeno",'calc.lost':'Tempo perso a cercare','calc.saved':'Tempo risparmiato con SIFT','calc.note':"Conto indicativo su 42,5 settimane lavorate (1.700 ore l'anno). Il tempo risparmiato conta solo la ricerca che SIFT fa per intero: 9 punti sui 17 della settimana (Salesforce, State of Sales 2024).",'map.p1':'Sostenitore','map.p2':'Influenzatore','map.p3':'Chi firma','map.cap':'Ruoli nella decisione'
    }
  };

  /* Tre scenari inventati: uno per settore. La riga accesa è "hit". */
  var S={
    it:[
      {rows:[['Fonderie Adige','Verona · metallurgia'],['Brenta Meccanica','Vicenza · macchine utensili'],['Laguna Packaging','Venezia · imballaggi'],['Colli Euganei Food','Padova · alimentare'],['Sile Plastiche','Treviso · stampaggio'],['Piave Automazione','Belluno · robotica']],hit:1,score:91,
       why:'Tre annunci per tecnici di manutenzione in due settimane: sta aprendo una nuova linea.',src:'Pagina "lavora con noi" · 12 nov',who:'Responsabile di stabilimento',open:'Parti dai tempi di avvio della nuova linea.'},
      {rows:[['Studio Navigli','Milano · consulenza HR'],['Arno Digital','Firenze · agenzia web'],['Tevere Legal','Roma · studio legale'],['Mole Advisory','Torino · consulenza fiscale'],['Golfo Comunicazione','Napoli · agenzia creativa'],['Dora Engineering','Torino · ingegneria']],hit:3,score:87,
       why:'Nuovo socio dal Big Four e una sede a Milano annunciata a ottobre.',src:'Notizia di settore · 28 ott',who:'Socio fondatore',open:'Chiedi come cambia il portafoglio clienti con la nuova sede.'},
      {rows:[['Lumen Labs','Torino · software'],['Orto Verticale','Bologna · agritech'],['Pagami','Milano · fintech'],['Kiro Mobility','Roma · mobilità'],['Nido Health','Padova · medtech'],['Vela Data','Trieste · dati']],hit:2,score:89,
       why:'Round seed chiuso e due commerciali cercati a Madrid: si espande in Spagna.',src:'Comunicato stampa · 4 nov',who:'Head of Growth',open:'Parti dal mercato spagnolo e da chi lo seguirà.'}
    ],
    en:[
      {rows:[['Adige Foundries','Verona · metalworking'],['Brenta Engineering','Vicenza · machine tools'],['Lagoon Packaging','Venice · packaging'],['Euganean Foods','Padua · food'],['Sile Plastics','Treviso · moulding'],['Piave Automation','Belluno · robotics']],hit:1,score:91,
       why:'Three ads for maintenance technicians in two weeks: a new production line is opening.',src:'Careers page · 12 Nov',who:'Plant manager',open:'Start from the timeline of the new line.'},
      {rows:[['Navigli Partners','Milan · HR consulting'],['Arno Digital','Florence · web agency'],['Tevere Legal','Rome · law firm'],['Mole Advisory','Turin · tax advisory'],['Golfo Studio','Naples · creative agency'],['Dora Engineering','Turin · engineering']],hit:3,score:87,
       why:'A new partner from a Big Four firm and a Milan office announced in October.',src:'Trade news · 28 Oct',who:'Founding partner',open:'Ask how the new office changes their client mix.'},
      {rows:[['Lumen Labs','Turin · software'],['Vertical Farm Co','Bologna · agritech'],['Pagami','Milan · fintech'],['Kiro Mobility','Rome · mobility'],['Nido Health','Padua · medtech'],['Vela Data','Trieste · data']],hit:2,score:89,
       why:'Seed round closed and two sales roles open in Madrid: expanding into Spain.',src:'Press release · 4 Nov',who:'Head of Growth',open:'Open with the Spanish market and who will run it.'}
    ]
  };

  function paint(){
    var t=T[lang()];
    document.querySelectorAll('[data-sw]').forEach(function(e){var k=e.getAttribute('data-sw');if(t[k]!=null)e.textContent=t[k];});
    document.querySelectorAll('[data-sw-al]').forEach(function(e){var k=e.getAttribute('data-sw-al');if(t[k]!=null)e.setAttribute('aria-label',t[k]);});
    document.querySelectorAll('[data-sw-ph]').forEach(function(e){var k=e.getAttribute('data-sw-ph');if(t[k]!=null)e.setAttribute('placeholder',t[k]);});
    setTimeout(tips,0);if(window.__swCalc)window.__swCalc();
    if(live&&started)live.restart();
  }

  /* Lettura in diretta */
  var live=null, started=false, box=document.getElementById('live');
  if(box){
    var list=box.querySelector('.lv-list'), det=box.querySelector('.lv-detail'), cnt=box.querySelector('.lv-count b');
    var timers=[], idx=0, read=137, fixed=false, query='', qEl=box.querySelector('.lv-q');
    function later(fn,ms){timers.push(setTimeout(fn,ms));}
    function clear(){timers.forEach(clearTimeout);timers=[];}
    function render(sc){
      list.innerHTML='';
      sc.rows.forEach(function(r,i){
        var li=document.createElement('li');li.className='lv-row';
        li.innerHTML='<span class="lv-name"></span><span class="lv-meta"></span><span class="lv-score" aria-hidden="true"></span>';
        li.querySelector('.lv-name').textContent=r[0];li.querySelector('.lv-meta').textContent=r[1];
        list.appendChild(li);
      });
      ['why','src','who','open'].forEach(function(k){var d=det.querySelector('[data-k="'+k+'"]');d.textContent=sc[k];});
    }
    function finalState(sc){
      render(sc);var rows=list.children;
      for(var i=0;i<rows.length;i++)rows[i].classList.add(i===sc.hit?'hit':'done');
      rows[sc.hit].querySelector('.lv-score').textContent=sc.score;det.classList.add('show');
    }
    function run(){
      var sc=S[lang()][idx%3];
      if(fixed&&query){var toks=query.toLowerCase().split(/[^a-zàèéìòù0-9]+/).filter(function(w){return w.length>3;}).map(function(w){return w.slice(0,5);});
        var k=-1,best=0;sc.rows.forEach(function(r,i){var parts=r[1].toLowerCase().split('·'),city=parts[0]||'',sector=parts[1]||'',name=r[0].toLowerCase(),sc2=0;
          toks.forEach(function(w){if(sector.indexOf(w)>-1)sc2+=3;if(name.indexOf(w)>-1)sc2+=1;if(city.indexOf(w)>-1)sc2+=1;});if(sc2>best){best=sc2;k=i;}});
        if(k>-1&&k!==sc.hit){var rows2=sc.rows.slice();var tmp=rows2[k];rows2[k]=rows2[sc.hit];rows2[sc.hit]=tmp;sc=Object.assign({},sc,{rows:rows2});}}
      render(sc);det.classList.remove('show');box.classList.remove('found');box.classList.add('scan');
      var rows=list.children, step=reduce?0:520;
      if(reduce){finalState(sc);return;}
      for(var i=0;i<rows.length;i++)(function(i){
        later(function(){
          for(var j=0;j<rows.length;j++)rows[j].classList.toggle('on',j===i);
          read+=1+Math.floor(Math.random()*3);if(cnt)cnt.textContent=read;
        },300+i*step);
        later(function(){rows[i].classList.remove('on');rows[i].classList.add(i===sc.hit?'hit':'done');
          if(i===sc.hit){box.classList.add('found');var sEl=rows[i].querySelector('.lv-score'),n=0;var iv=setInterval(function(){n+=7;if(n>=sc.score){n=sc.score;clearInterval(iv);}sEl.textContent=n;},30);timers.push(iv);}
        },300+i*step+step-40);
      })(i);
      later(function(){box.classList.remove('scan');det.classList.add('show');},300+rows.length*step+200);
      later(function(){if(!fixed)idx++;run();},300+rows.length*step+(fixed?9000:6200));
    }
    live={restart:function(){clear();run();}};
    var KW={0:['manifatt','fabbric','produtt','industr','meccan','metal','export','esport','fonder','plastic','aliment','food','factory','manufactur','industrial','machin','plant'],
            1:['servizi','agenzi','consulen','studio','legal','avvocat','commercialist','marketing','comunicaz','hr','service','agency','consult','law','accountant','firm'],
            2:['startup','start-up','saas','software','tech','fintech','app','digital','scaleup','scale-up','founder']};
    var form=document.getElementById('lvAsk');
    if(form)form.addEventListener('submit',function(ev){ev.preventDefault();
      var q=(form.querySelector('input').value||'').trim().slice(0,80);if(!q)return;
      var low=q.toLowerCase(),best=-1,bs=0;
      [0,1,2].forEach(function(k){var n=KW[k].filter(function(w){return low.indexOf(w)>-1;}).length;if(n>bs){bs=n;best=k;}});
      if(best<0)best=(idx+1)%3;
      idx=best;fixed=true;started=true;query=q;
      if(qEl)qEl.textContent=' · '+T[lang()]['ask.now']+': “'+q+'”';
      live.restart();
    });
    finalState(S[lang()][0]);
    var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting&&!started){started=true;run();}
    });},{threshold:.3}):null;
    if(io)io.observe(box);else{started=true;run();}
    document.addEventListener('visibilitychange',function(){if(document.hidden)clear();else if(started)live.restart();});
  }

  /* Conteggi e ingressi */
  function count(el){
    var to=parseInt(el.getAttribute('data-count'),10)||0;
    if(reduce){el.textContent=to;return;}
    var t0=null;function f(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/1400,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f);}
    requestAnimationFrame(f);
  }
  var targets=document.querySelectorAll('[data-sw-in],[data-count]');
  if('IntersectionObserver' in window&&!reduce){
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
      e.target.classList.add('sw-in');if(e.target.hasAttribute('data-count'))count(e.target);io2.unobserve(e.target);});},{threshold:.25});
    targets.forEach(function(t){io2.observe(t);});
    setTimeout(function(){targets.forEach(function(t){t.classList.add('sw-in');});},4000);
  }else targets.forEach(function(t){t.classList.add('sw-in');if(t.hasAttribute('data-count'))t.textContent=t.getAttribute('data-count');});

  /* Le frasi della home con il segnale dietro */
  var TIPS={
    it:[['annunci di lavoro','Tre annunci per tecnici in due settimane: sta aprendo una linea.'],['bilanci','Ricavi in crescita e debito in calo: ha margine per investire.'],['notizie','Un nuovo responsabile vendite: nei primi mesi rivede i fornitori.']],
    en:[['job postings','Three ads for technicians in two weeks: a new line is opening.'],['financial statements','Revenue up and debt down: there is room to invest.'],['news','A new head of sales: suppliers get reviewed in the first months.']]
  };
  function tips(){
    var el=document.querySelector('[data-i18n="hero.body"]');if(!el||el.querySelector('.tip'))return;
    var h=el.innerHTML,n=0;
    TIPS[lang()].forEach(function(p){var re=new RegExp(p[0].split(' ').join('(?:\\s|&nbsp;|\u00a0)+'));var m=h.match(re);if(!m)return;n++;
      h=h.slice(0,m.index)+'<span class="tip" tabindex="0">'+m[0]+'<span class="tip-b" role="tooltip">'+p[1]+'</span></span>'+h.slice(m.index+m[0].length);});
    if(n)el.innerHTML=h;
  }
  /* Il conto delle ore */
  var cP=document.getElementById('cP'),cO=document.getElementById('cO');
  if(cP&&cO){
    window.__swCalc=function(){
      var p=Math.max(0,parseFloat(cP.value)||0),o=Math.max(0,parseFloat((cO.value||'').replace(',','.'))||0);
      var hrs=Math.round(p*o*42.5),saved=Math.round(hrs*9/17);
      var sep=lang()==='it'?'.':',',fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,sep);};
      document.getElementById('cH').textContent=fmt(hrs);
      var cs=document.getElementById('cS');if(cs)cs.textContent=fmt(saved);
    };
    [cP,cO].forEach(function(i){i.addEventListener('input',window.__swCalc);});
  }

  /* Il dossier che si apre, con un leggero movimento seguendo il mouse */
  document.querySelectorAll('.dossier').forEach(function(dos){
    var cover=dos.querySelector('.ds-cover'),stage=dos.querySelector('.ds-stage');
    function openD(){dos.classList.add('open');}
    if(cover)cover.addEventListener('click',openD);
    if(reduce)openD();
    else if('IntersectionObserver' in window){var io3=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){setTimeout(openD,900);io3.disconnect();}});},{threshold:.15});io3.observe(dos);}
    else openD();
    if(!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
      dos.addEventListener('mousemove',function(e){if(!dos.classList.contains('open'))return;var r=dos.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        stage.style.setProperty('--ry',(x*5).toFixed(2)+'deg');stage.style.setProperty('--rx',(-y*4).toFixed(2)+'deg');});
      dos.addEventListener('mouseleave',function(){stage.style.removeProperty('--ry');stage.style.removeProperty('--rx');});
    }
  });

  /* Come funziona: barra di avanzamento del report che si riempie con lo scorrimento */
  var tl=document.getElementById('swTl');
  if(tl){
    var steps=tl.querySelectorAll('.tl-step'),stops=tl.querySelectorAll('.swt-stop'),tick=false;
    function prog(){tick=false;
      var r=tl.getBoundingClientRect(),vh=window.innerHeight,p=reduce?1:(vh*.72-r.top)/Math.max(1,r.height-vh*.1);
      p=Math.max(0,Math.min(1,p));tl.style.setProperty('--p',p.toFixed(4));
      stops.forEach(function(s,i){var on=p>=i/3-.001;s.classList.toggle('on',on);if(steps[i])steps[i].classList.toggle('on',on);});
      tl.classList.toggle('done',p>=.999);}
    window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(prog);}},{passive:true});
    window.addEventListener('resize',prog);prog();
  }

  /* Home: la stessa richiesta data a una lista comprata e ad ARGUS. Aziende inventate. */
  var VS={
    it:{out:'Fuori dal filtro',rawH:'Filtro applicato',rawN:'In ordine alfabetico, senza un perché',argH:'Letto da ARGUS',argB:'Cosa sta facendo ogni azienda, con la fonte',nos:'Senza punteggio',argN:'In ordine di affinità con il tuo profilo ideale',none:'Rientra nel filtro',fit:'affinità',
      q:[{ask:'Aziende manifatturiere B2B nel Triveneto, 50-250 dipendenti, con segnali di digitalizzazione dei processi produttivi',filter:'Codici ATECO 25-28 · Veneto, Friuli, Trentino · 50-249 dipendenti',
          raw:[['Aurevex Componenti S.r.l.','Padova · 28.99'],['Brenta Meccanica S.r.l.','Vicenza · 25.62'],['Nordvia Automazione S.r.l.','Vicenza · 28.99'],['Valmora Meccanica S.r.l.','Treviso · 25.62']],
          arg:[['Nordvia Automazione','Vicenza',94,'Ha annunciato una nuova linea produttiva automatizzata e cerca una figura IT/OT.','Annuncio aziendale e posizione aperta'],['Valmora Meccanica','Treviso',90,'Sta cercando profili IT per la produzione: tre posizioni aperte in un mese.','Pagina "lavora con noi"'],['Aurevex Componenti','Padova',87,'Espande lo stabilimento con un nuovo reparto.','Notizia locale'],['Ferroviax Sistemi','Udine',84,'Ha avviato un progetto di tracciabilità dei pezzi in produzione.','Comunicato aziendale',1]]},
        {ask:'Chi vende un gestionale come il nostro, nel Nord Italia',filter:'Codici ATECO 62.01 e 62.02 · Nord Italia',
          raw:[['Brera Cloud S.r.l.','Milano · 62.01'],['Logica Dati S.r.l.','Bologna · 62.02'],['Nordica Sistemi S.p.A.','Milano · 62.01'],['Valtera Software S.r.l.','Padova · 62.01']],
          arg:[['Valtera Software','Padova',88,'Ha chiuso un round e sta costruendo per la prima volta una squadra commerciale.','Comunicato stampa, set'],['Nordica Sistemi','Milano',81,'Ha lanciato un modulo per la logistica: entra nel tuo stesso mercato.','Blog aziendale, 6 nov'],['Logica Dati','Bologna',70,'Assume consulenti di vendita in Emilia, dove lavori anche tu.','Annunci, 30 ott'],['Brera Cloud','Milano',58,'Vende software simile, ma solo a grandi gruppi: ti tocca poco.','Sito aziendale']]},
        {ask:'Fornitori di imballaggi sostenibili per spedire in Germania',filter:'Codici ATECO 17.1 e 17.2 · Italia',
          raw:[['Cartiera Isonzo S.p.A.','Gorizia · 17.12'],['Laguna Packaging S.r.l.','Venezia · 17.21'],['Pianura Box S.r.l.','Mantova · 17.21'],['Verde Imballi S.r.l.','Treviso · 17.21']],
          arg:[['Laguna Packaging','Venezia',90,'Nuova certificazione per imballi compostabili e un sito in tedesco appena aperto.','Sito aziendale, 20 nov'],['Verde Imballi','Treviso',83,'Ha aperto un magazzino vicino al Brennero.','Notizia locale, 2 nov'],['Pianura Box','Mantova',74,'Rifornisce già due marchi alimentari che esportano in Germania.','Casi studio sul sito'],['Cartiera Isonzo','Gorizia',61,'Produce carta riciclata, ma non imballi finiti: utile solo come materia prima.','Catalogo 2026']]}]},
    en:{out:'Outside the filter',rawH:'Filter applied',rawN:'Alphabetical, with no reason given',argH:'Read by ARGUS',argB:'What each company is doing, with the source',nos:'No score',argN:'Ranked by affinity with your ideal profile',none:'Matches the filter',fit:'affinity',
      q:[{ask:'B2B manufacturers in north-east Italy, 50-250 employees, with signs of digitising production',filter:'Sector codes 25-28 · Veneto, Friuli, Trentino · 50-249 employees',
          raw:[['Aurevex Componenti S.r.l.','Padua · 28.99'],['Brenta Meccanica S.r.l.','Vicenza · 25.62'],['Nordvia Automazione S.r.l.','Vicenza · 28.99'],['Valmora Meccanica S.r.l.','Treviso · 25.62']],
          arg:[['Nordvia Automazione','Vicenza',94,'Announced a new automated production line and is hiring an IT/OT role.','Company announcement and job opening'],['Valmora Meccanica','Treviso',90,'Looking for IT people for production: three openings in a month.','"Careers" page'],['Aurevex Componenti','Padua',87,'Expanding the plant with a new department.','Local news'],['Ferroviax Sistemi','Udine',84,'Started a project to trace parts through production.','Company press release',1]]},
        {ask:'Who sells business software like ours, in northern Italy',filter:'Sector codes 62.01 and 62.02 · Northern Italy',
          raw:[['Brera Cloud S.r.l.','Milan · 62.01'],['Logica Dati S.r.l.','Bologna · 62.02'],['Nordica Sistemi S.p.A.','Milan · 62.01'],['Valtera Software S.r.l.','Padua · 62.01']],
          arg:[['Valtera Software','Padua',88,'Closed a round and is building a sales team for the first time.','Press release, Sep'],['Nordica Sistemi','Milan',81,'Launched a logistics module: moving into your market.','Company blog, 6 Nov'],['Logica Dati','Bologna',70,'Hiring sales consultants in Emilia, where you sell too.','Job ads, 30 Oct'],['Brera Cloud','Milan',58,'Similar software, but sold only to large groups: little overlap.','Company site']]},
        {ask:'Suppliers of sustainable packaging for shipping to Germany',filter:'Sector codes 17.1 and 17.2 · Italy',
          raw:[['Cartiera Isonzo S.p.A.','Gorizia · 17.12'],['Laguna Packaging S.r.l.','Venice · 17.21'],['Pianura Box S.r.l.','Mantua · 17.21'],['Verde Imballi S.r.l.','Treviso · 17.21']],
          arg:[['Laguna Packaging','Venice',90,'New certification for compostable packaging and a German-language site just launched.','Company site, 20 Nov'],['Verde Imballi','Treviso',83,'Opened a warehouse near the Brenner Pass.','Local news, 2 Nov'],['Pianura Box','Mantua',74,'Already supplies two food brands that export to Germany.','Case studies on its site'],['Cartiera Isonzo','Gorizia',61,'Makes recycled paper, not finished packaging: useful only as raw material.','2026 catalogue']]}]}
  };
  var vs=document.getElementById('vs');
  if(vs){
    var rg=vs.querySelector('.vs-range'),seg=document.querySelectorAll('.vs-seg button'),qb=document.querySelectorAll('.vs-in button'),qi=0;
    var rawEl=document.getElementById('vsRaw'),argEl=document.getElementById('vsSift'),askEl=document.getElementById('vsAsk');
    function e(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');}
    function drawVs(anim){var d=VS[lang()],q=d.q[qi];
      askEl.textContent=q.ask;
      rawEl.innerHTML='<div class="vs-hd"><span>'+e(d.rawH)+'</span><b>'+e(q.filter)+'</b><em>'+e(d.rawN)+'</em></div>'+
        q.raw.map(function(r,i){return '<div class="vs-row" style="--i:'+i+'"><p class="vs-n">'+e(r[0])+'<small>'+e(r[1])+'</small></p><p class="vs-w">'+e(d.none)+'</p><p class="vs-s"><small>'+e(d.nos)+'</small></p></div>';}).join('');
      argEl.innerHTML='<div class="vs-hd"><span>'+e(d.argH)+'</span><b>'+e(d.argB)+'</b><em>'+e(d.argN)+'</em></div>'+
        q.arg.map(function(r,i){return '<div class="vs-row" style="--i:'+i+'"><p class="vs-n">'+e(r[0])+'<small>'+e(r[1])+'</small>'+(r[5]?'<span class="vs-out">'+e(d.out)+'</span>':'')+'</p><p class="vs-w">'+e(r[3])+'<small>'+e(r[4])+'</small></p><p class="vs-s"><b>'+r[2]+'</b><i style="--v:'+r[2]+'%"></i><small>'+e(d.fit)+'</small></p></div>';}).join('');
      if(anim&&!reduce){vs.classList.remove('swap');void vs.offsetWidth;vs.classList.add('swap');}}
    function setX(v,anim){vs.classList.toggle('snap',!!anim&&!reduce);vs.style.setProperty('--x',v+'%');rg.value=v;vs.classList.toggle('is-arg',v>50);
      seg.forEach(function(b){b.setAttribute('aria-pressed',String(+b.getAttribute('data-v')===(v>50?100:0)));});}
    rg.addEventListener('input',function(){vs.classList.add('used');setX(+rg.value,false);});
    rg.addEventListener('change',function(){setX(+rg.value>50?100:0,true);});
    seg.forEach(function(b){b.addEventListener('click',function(){vs.classList.add('used');setX(+b.getAttribute('data-v'),true);});});
    qb.forEach(function(b){b.addEventListener('click',function(){qi=+b.getAttribute('data-q');qb.forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});vs.classList.add('used');drawVs(true);});});
    drawVs(false);setX(0,false);
    new MutationObserver(function(){drawVs(false);}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    if(!reduce&&'IntersectionObserver' in window){
      var io4=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting&&!vs.classList.contains('used')){vs.classList.add('hint');setTimeout(function(){vs.classList.remove('hint');},1700);io4.disconnect();}});},{threshold:.5});io4.observe(vs);
    }
  }

  /* Home: la settimana come un calendario. Le ore di ricerca sono sparse in piccoli blocchi; "mettile in fila" le raccoglie dal venerdì. Legata al campo "ore a settimana". */
  var wk=document.getElementById('swWeek');
  if(wk){
    var WT={it:{d:['Lun','Mar','Mer','Gio','Ven'],blk:'Ricerca',on:'Mettile in fila',off:'Rimettile com\'erano',
              sc:function(h){return h+' ore su 40, spezzate in tanti momenti tra lunedì e venerdì. Per questo nessuno se ne accorge.';},
              ga:function(t){return 'Messe in fila, '+t+'.';}},
            en:{d:['Mon','Tue','Wed','Thu','Fri'],blk:'Research',on:'Line them up',off:'Spread them back',
              sc:function(h){return h+' hours out of 40, broken into small pieces between Monday and Friday. That is why nobody notices.';},
              ga:function(t){return 'Lined up, '+t+'.';}}};
    var wd=wk.querySelector('.sw-cal-d'),wh=wk.querySelector('.sw-cal-h'),wg=wk.querySelector('.sw-cal-g'),wH=document.getElementById('swWeekH'),wS=document.getElementById('swWeekS'),wT=document.getElementById('swWeekT');
    for(var i=0;i<5;i++){wd.appendChild(document.createElement('span'));var col=document.createElement('i');col.style.left=(i*20)+'%';wg.appendChild(col);}
    [9,11,13,15,17].forEach(function(h){var e=document.createElement('span');e.textContent=h+':00';e.style.top=((h-9)/8*100)+'%';wh.appendChild(e);});
    var OFF=[[.15,.7],[.8,.2],[.35,.9],[.6,.45],[.05,.6]],blocks=[],gathered=false,auto=false;
    var wx=document.createElement('em');wx.className='sw-cal-x';wg.appendChild(wx);
    for(var k=0;k<10;k++){var bl=document.createElement('b');bl.style.setProperty('--n',k);wg.appendChild(bl);blocks.push(bl);}
    function fmt(v,L){var r=Math.round(v*10)/10;return L==='it'?String(r).replace('.',','):String(r);}
    function clock(hh){var m=Math.round(hh*60),H=9+Math.floor(m/60),M=m%60;return H+':'+(M<10?'0':'')+M;}
    function head(v,L){var d=v/8,it=L==='it';
      if(v<=0)return it?'Nessuna ora':'No time';
      if(d<.35)return it?'Qualche ora':'A few hours';
      if(d<.65)return it?'Mezza giornata':'Half a day';
      if(d<.93)return it?'Quasi un giorno intero':'Almost a full day';
      if(d<1.1)return it?'Un giorno intero':'A full day';
      if(d<1.9)return it?'Più di un giorno':'More than a day';
      var n=Math.min(4,Math.floor(d));return it?('Più di '+['','un','due','tre','quattro'][n]+' giorni'):('More than '+['','one','two','three','four'][n]+' days');}
    function tail(v,L){var it=L==='it',full=Math.min(5,Math.floor(v/8+1e-9)),rest=v-full*8,D=it?['il lunedì','il martedì','il mercoledì','il giovedì','il venerdì']:['Monday','Tuesday','Wednesday','Thursday','Friday'];
      if(v<=0)return it?'non occupano niente':'they take up nothing';
      if(full===0)return it?('ti occupano '+D[4]+' dalle 9:00 alle '+clock(rest)):('they fill Friday from 9:00 to '+clock(rest));
      var days=D.slice(5-full).join(it?' e ':' and ');
      if(rest<.05||full>=5)return it?('si mangiano tutto '+days):('they eat all of '+days);
      return it?('si mangiano tutto '+days+' e '+D[4-full]+' fino alle '+clock(rest)):('they eat all of '+days+', and '+D[4-full]+' until '+clock(rest));}
    function place(){var inp=document.getElementById('cO'),v=inp?parseFloat((inp.value||'').replace(',','.')):6.8;if(!(v>=0))v=0;v=Math.min(40,v);
      var L=lang(),T=WT[L],len=v/10,col=4,used=0;
      blocks.forEach(function(bl,k){var x,y;
        if(gathered){if(used+len>8.001&&col>0){col--;used=0;}x=col;y=used;used+=len;}
        else{var d=Math.floor(k/2),f=OFF[d][k%2];x=d;y=(k%2?4:0)+f*Math.max(0,4-len);}
        bl.style.left=(x*20)+'%';bl.style.top=(y/8*100)+'%';bl.style.height=(len/8*100)+'%';
        bl.textContent=len>=.55&&!gathered?T.blk:'';bl.style.display=len>0?'':'none';});
      wx.style.height=(Math.min(v,8)/8*100)+'%';wx.textContent=fmt(v,L)+(L==='it'?' ore di ricerca':' hours of research');
      wk.classList.toggle('is-ga',gathered);
      Array.prototype.forEach.call(wd.children,function(e,i){e.textContent=T.d[i];});
      wH.textContent=head(v,L);
      wS.textContent=gathered?T.ga(tail(v,L)):T.sc(fmt(v,L));
      wT.textContent=gathered?T.off:T.on;wT.setAttribute('aria-pressed',gathered?'true':'false');}
    wT.addEventListener('click',function(){gathered=!gathered;auto=true;place();});
    place();var ci=document.getElementById('cO');if(ci)ci.addEventListener('input',place);
    new MutationObserver(place).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    if(!reduce&&'IntersectionObserver' in window){
      var io5=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){io5.disconnect();setTimeout(function(){if(!auto){gathered=true;place();}},1600);}});},{threshold:.6});io5.observe(wk);
    }
  }

  paint();
  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
