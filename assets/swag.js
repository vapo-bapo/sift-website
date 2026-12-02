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
      'big.src':'17% of the working week (Salesforce, State of Sales 2024) over 1,700 hours worked a year. Our calculation.',
      'flow.1':'Collect','flow.1d':'Filings, job ads, news, company sites',
      'flow.2':'Connect','flow.2d':'Which fragments belong together',
      'flow.3':'Weigh','flow.3d':'Against the profile you gave us',
      'flow.4':'Interpret','flow.4d':'Why this company, why now',
      'map.co':'The company',
      'dz.file':'File 0427','dz.date':'14 Nov 2026','dz.ck':'LYNX · Company analysis','dz.name':'Valtera Software','dz.csub':'Overview · People · Signals · Way in','dz.stamp':'Sample','dos.open':'Open the dossier','dz.ask':'Want a dossier like this on a company you care about?',
      'ask.label':'Who are you looking for?','ask.ph':'e.g. manufacturers in Veneto that export','ask.go':'Read','ask.now':'reading',
      'calc.h':'Run the numbers for your team','calc.p':'People looking for clients','calc.o':'Hours a week, each','calc.c':'Cost per hour (€)','calc.hy':'hours a year','calc.ey':'a year','calc.note':'Rough estimate over 42.5 working weeks (1,700 hours a year).','map.p1':'Champion','map.p2':'Influencer','map.p3':'Budget holder','map.cap':'Likely roles'
    },
    it:{
      'live.top':'ARGUS · lettura in corso','live.count':'aziende lette','live.foot':'Esempio illustrativo · aziende inventate',
      'live.why':'Perché adesso','live.src':"Dove l'abbiamo visto",'live.who':'A chi scrivere','live.open':'Come aprire',
      'big.unit':"ore l'anno",
      'big.txt':'È il tempo che un commerciale passa a cercare aziende e a decidere chi chiamare. È il lavoro che ti togliamo.',
      'big.src':'17% della settimana lavorativa (Salesforce, State of Sales 2024) su 1.700 ore lavorate in un anno. Calcolo nostro.',
      'flow.1':'Raccogliamo','flow.1d':'Bilanci, annunci, notizie, siti aziendali',
      'flow.2':'Colleghiamo','flow.2d':'Quali frammenti vanno insieme',
      'flow.3':'Pesiamo','flow.3d':'Rispetto al profilo che ci hai dato',
      'flow.4':'Interpretiamo','flow.4d':'Perché questa azienda, perché adesso',
      'map.co':"L'azienda",
      'dz.file':'Fascicolo 0427','dz.date':'14 nov 2026','dz.ck':'LYNX · Analisi azienda','dz.name':'Valtera Software','dz.csub':'Panoramica · Persone · Segnali · Come entrare','dz.stamp':'Esempio','dos.open':'Apri il dossier','dz.ask':'Vuoi un dossier così su un\'azienda che ti interessa?',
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

  paint();
  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
