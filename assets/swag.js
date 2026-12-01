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
      'map.co':'The company','map.p1':'Champion','map.p2':'Influencer','map.p3':'Budget holder','map.cap':'Likely roles'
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
      'map.co':"L'azienda",'map.p1':'Sostenitore','map.p2':'Influenzatore','map.p3':'Chi firma','map.cap':'Ruoli probabili'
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
    if(live&&started)live.restart();
  }

  /* Lettura in diretta */
  var live=null, started=false, box=document.getElementById('live');
  if(box){
    var list=box.querySelector('.lv-list'), det=box.querySelector('.lv-detail'), cnt=box.querySelector('.lv-count b');
    var timers=[], idx=0, read=137;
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
      var sc=S[lang()][idx%3];render(sc);det.classList.remove('show');box.classList.add('scan');
      var rows=list.children, step=reduce?0:520;
      if(reduce){finalState(sc);return;}
      for(var i=0;i<rows.length;i++)(function(i){
        later(function(){
          for(var j=0;j<rows.length;j++)rows[j].classList.toggle('on',j===i);
          read+=1+Math.floor(Math.random()*3);if(cnt)cnt.textContent=read;
        },300+i*step);
        later(function(){rows[i].classList.remove('on');rows[i].classList.add(i===sc.hit?'hit':'done');
          if(i===sc.hit){var sEl=rows[i].querySelector('.lv-score'),n=0;var iv=setInterval(function(){n+=7;if(n>=sc.score){n=sc.score;clearInterval(iv);}sEl.textContent=n;},30);timers.push(iv);}
        },300+i*step+step-40);
      })(i);
      later(function(){box.classList.remove('scan');det.classList.add('show');},300+rows.length*step+200);
      later(function(){idx++;run();},300+rows.length*step+6200);
    }
    live={restart:function(){clear();run();}};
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

  paint();
  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
