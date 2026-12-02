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
      'big.txt':'That is how long a salesperson spends looking for companies and deciding who to call. It is the work we take off your desk.',
      'week.l':'hours out of 40, every week','week.k':'One square is one hour','week.d':'Five days, eight hours','big.src':'17% of the working week (Salesforce, State of Sales 2024) over 1,700 hours worked a year. Our calculation.',
      'flow.1':'Collect','flow.1d':'Filings, job ads, news, company sites',
      'flow.2':'Connect','flow.2d':'Which fragments belong together',
      'flow.3':'Weigh','flow.3d':'Against the profile you gave us',
      'flow.4':'Interpret','flow.4d':'Why this company, why now',
      'map.co':'The company',
      'dz.file':'File 0427','dz.date':'14 Nov 2026','dz.ck':'LYNX · Company analysis','dz.name':'Valtera Software','dz.csub':'Overview · People · Signals · Way in','dz.stamp':'Sample','dos.open':'Open the dossier','vs.h':"The same company, twice.",'vs.sub':"Switch between the two to see the difference between a row from a bought list and a row from a SIFT report.",'vs.foot':"Illustrative example · company invented",'vs.al':"Compare a bought list with a SIFT report",'vs.r1':"Company",'vs.r2':"Profile",'vs.r3':"Why now",'vs.r4':"Source",'vs.r5':"Who to write to",'vs.r6':"How to open",'vs.at':"Bought list",'vs.a1':"Brenta Meccanica S.r.l.",'vs.a2':"Machine tools · 50-99 employees · Vicenza",'vs.a3':"Not stated",'vs.a4':"Purchased database, last update unknown",'vs.a5':"An info@ address and the switchboard",'vs.a6':"Not stated",'vs.bt':"SIFT report",'vs.b1':"Brenta Meccanica · score 91",'vs.b2':"Machine tools, Vicenza. Opening a new line.",'vs.b3':"Three ads for maintenance technicians in two weeks: a new line is starting up.",'vs.b4':"\"Careers\" page, 12 Nov, with the link",'vs.b5':"Plant manager",'vs.b6':"Start from when the new line goes live.",'trk.1':"Brief",'trk.2':"Signals",'trk.3':"Analysis",'trk.4':"Delivery",'trk.stamp':"Delivered",'dz.print':"Print the sample",'dz.ask':'Want a dossier like this on a company you care about?',
      'ask.label':'Who are you looking for?','ask.ph':'e.g. manufacturers in Veneto that export','ask.go':'Read','ask.now':'reading',
      'calc.h':'Run the numbers for your team','calc.p':'People looking for clients','calc.o':'Hours a week, each','calc.c':'Cost per hour (€)','calc.hy':'hours a year','calc.ey':'a year','calc.note':'Rough estimate over 42.5 working weeks (1,700 hours a year).','map.p1':'Champion','map.p2':'Influencer','map.p3':'Budget holder','map.cap':'Likely roles'
    },
    it:{
      'live.top':'ARGUS · lettura in corso','live.count':'aziende lette','live.foot':'Esempio illustrativo · aziende inventate',
      'live.why':'Perché adesso','live.src':"Dove l'abbiamo visto",'live.who':'A chi scrivere','live.open':'Come aprire',
      'big.unit':"ore l'anno",
      'big.txt':'È il tempo che un commerciale passa a cercare aziende e a decidere chi chiamare. È il lavoro che ti togliamo.',
      'week.l':'ore su 40, ogni settimana','week.k':'Una casella è un\'ora','week.d':'Cinque giorni da otto ore','big.src':'17% della settimana lavorativa (Salesforce, State of Sales 2024) su 1.700 ore lavorate in un anno. Calcolo nostro.',
      'flow.1':'Raccogliamo','flow.1d':'Bilanci, annunci, notizie, siti aziendali',
      'flow.2':'Colleghiamo','flow.2d':'Quali frammenti vanno insieme',
      'flow.3':'Pesiamo','flow.3d':'Rispetto al profilo che ci hai dato',
      'flow.4':'Interpretiamo','flow.4d':'Perché questa azienda, perché adesso',
      'map.co':"L'azienda",
      'dz.file':'Fascicolo 0427','dz.date':'14 nov 2026','dz.ck':'LYNX · Analisi azienda','dz.name':'Valtera Software','dz.csub':'Panoramica · Persone · Segnali · Come entrare','dz.stamp':'Esempio','dos.open':'Apri il dossier','vs.h':"La stessa azienda, due volte.",'vs.sub':"Passa dall'una all'altra per vedere la differenza tra una riga di una lista comprata e una riga di un report SIFT.",'vs.foot':"Esempio illustrativo · azienda inventata",'vs.al':"Confronta una lista comprata con un report SIFT",'vs.r1':"Azienda",'vs.r2':"Profilo",'vs.r3':"Perché adesso",'vs.r4':"Fonte",'vs.r5':"A chi scrivere",'vs.r6':"Come aprire",'vs.at':"Lista comprata",'vs.a1':"Brenta Meccanica S.r.l.",'vs.a2':"Macchine utensili · 50-99 dipendenti · Vicenza",'vs.a3':"Non indicato",'vs.a4':"Database acquistato, aggiornamento sconosciuto",'vs.a5':"Un indirizzo info@ e il centralino",'vs.a6':"Non indicato",'vs.bt':"Report SIFT",'vs.b1':"Brenta Meccanica · punteggio 91",'vs.b2':"Macchine utensili, Vicenza. Sta aprendo una nuova linea.",'vs.b3':"Tre annunci per tecnici di manutenzione in due settimane: sta avviando una nuova linea.",'vs.b4':"Pagina \"lavora con noi\", 12 nov, con il link",'vs.b5':"Responsabile di stabilimento",'vs.b6':"Parti dai tempi di avvio della nuova linea.",'trk.1':"Brief",'trk.2':"Segnali",'trk.3':"Analisi",'trk.4':"Consegna",'trk.stamp':"Consegnato",'dz.print':"Stampa l'esempio",'dz.ask':'Vuoi un dossier così su un\'azienda che ti interessa?',
      'ask.label':'Chi stai cercando?','ask.ph':'es. manifatturiere venete che esportano','ask.go':'Leggi','ask.now':'leggo',
      'calc.h':'Fai il conto per il tuo team','calc.p':'Persone che cercano clienti','calc.o':'Ore a settimana, a testa','calc.c':'Costo orario (€)','calc.hy':"ore l'anno",'calc.ey':"l'anno",'calc.note':"Conto indicativo su 42,5 settimane lavorate (1.700 ore l'anno).",'map.p1':'Sostenitore','map.p2':'Influenzatore','map.p3':'Chi firma','map.cap':'Ruoli probabili'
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
  var cP=document.getElementById('cP'),cO=document.getElementById('cO'),cC=document.getElementById('cC');
  if(cP&&cO&&cC){
    window.__swCalc=function(){
      var p=Math.max(0,parseFloat(cP.value)||0),o=Math.max(0,parseFloat((cO.value||'').replace(',','.'))||0),c=Math.max(0,parseFloat(cC.value)||0);
      var hrs=Math.round(p*o*42.5),eur=Math.round(hrs*c),loc=lang()==='it'?'it-IT':'en-GB';
      var sep=lang()==='it'?'.':',',fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,sep);};
      document.getElementById('cH').textContent=fmt(hrs);
      document.getElementById('cE').textContent='€'+fmt(eur);
    };
    [cP,cO,cC].forEach(function(i){i.addEventListener('input',window.__swCalc);});
  }

  /* Il dossier che si apre, con un leggero movimento seguendo il mouse */
  var dos=document.getElementById('dossier');
  if(dos){
    var cover=dos.querySelector('.ds-cover'),stage=dos.querySelector('.ds-stage');
    function openD(){dos.classList.add('open');}
    if(cover)cover.addEventListener('click',openD);
    if(reduce)openD();
    else if('IntersectionObserver' in window){var io3=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){setTimeout(openD,900);io3.disconnect();}});},{threshold:.55});io3.observe(dos);}
    else openD();
    if(!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
      dos.addEventListener('mousemove',function(e){if(!dos.classList.contains('open'))return;var r=dos.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        stage.style.setProperty('--ry',(x*5).toFixed(2)+'deg');stage.style.setProperty('--rx',(-y*4).toFixed(2)+'deg');});
      dos.addEventListener('mouseleave',function(){stage.style.removeProperty('--ry');stage.style.removeProperty('--rx');});
    }
  }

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

  /* Home: confronto lista comprata / report SIFT. Si trascina col cursore, si sceglie coi due pulsanti. */
  var vs=document.getElementById('vs');
  if(vs){
    var rg=vs.querySelector('.vs-range'),seg=document.querySelectorAll('.vs-seg button');
    function setX(v,anim){vs.classList.toggle('snap',!!anim&&!reduce);vs.style.setProperty('--x',v+'%');rg.value=v;
      seg.forEach(function(b){b.setAttribute('aria-pressed',String(+b.getAttribute('data-v')===(v>50?100:0)));});}
    rg.addEventListener('input',function(){vs.classList.add('used');setX(+rg.value,false);});
    rg.addEventListener('change',function(){setX(+rg.value>50?100:0,true);});
    seg.forEach(function(b){b.addEventListener('click',function(){vs.classList.add('used');setX(+b.getAttribute('data-v'),true);});});
    setX(0,false);
    if(!reduce&&'IntersectionObserver' in window){
      var io4=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!vs.classList.contains('used')){vs.classList.add('hint');setTimeout(function(){vs.classList.remove('hint');},1700);io4.disconnect();}});},{threshold:.6});io4.observe(vs);
    }
  }

  /* Home: la settimana in caselle, una per ora, legata al campo "ore a settimana" */
  var wk=document.getElementById('swWeek');
  if(wk){
    var wg=wk.querySelector('.sw-week-g'),wh=document.getElementById('swWeekH'),cells=[];
    for(var d=0;d<5;d++){var day=document.createElement('div');day.className='sw-day';for(var h=0;h<8;h++){var c=document.createElement('i');c.style.setProperty('--n',d*8+h);day.appendChild(c);cells.push(c);}wg.appendChild(day);}
    function week(){var inp=document.getElementById('cO'),v=inp?parseFloat((inp.value||'').replace(',','.')):6.8;if(!(v>=0))v=0;v=Math.min(40,v);
      cells.forEach(function(c,i){var f=Math.max(0,Math.min(1,v-i));c.classList.toggle('on',f>0);c.style.setProperty('--f',f.toFixed(2));});
      wh.textContent=(Math.round(v*10)/10).toLocaleString(lang()==='it'?'it-IT':'en-GB');}
    week();var ci=document.getElementById('cO');if(ci)ci.addEventListener('input',week);
    new MutationObserver(week).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }

  paint();
  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
