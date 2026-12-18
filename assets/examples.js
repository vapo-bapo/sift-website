/* Home, revisione 17/12/2026: esempi a rotazione nel formato di una riga del report ARGUS
   (azienda, affinità, perché è lì, fonte). Aziende, segnali e fonti inventati.
   Nessuna richiesta di rete, nessun salvataggio. Con "riduci movimento" la rotazione parte ferma. */
(function(){
  var box=document.getElementById('exr');if(!box)return;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  var T={
    it:{ask:'La tua richiesta',demo:'Esempio illustrativo · aziende inventate',c1:'Azienda',c2:'Affinità',c3:'Perché è qui',c4:'Fonte',pause:'Pausa',play:'Riprendi',
      'ex.al':'Esempi di righe di un report ARGUS','ex.pick':'Scegli un esempio',fit:'affinità con il tuo profilo',n:'Esempio',
      X:[
        {q:'Clienti · Agenzie di formazione commerciale, Nord Italia',n:'Valtera Software',m:'Software gestionale · Padova',a:88,w:'Un nuovo direttore commerciale e tre posizioni aperte per commerciali in un mese: sta costruendo la sua squadra di vendita.',s:'Comunicato aziendale e pagina "lavora con noi" · 12 nov'},
        {q:'Distributori · Ferramenta professionale in Germania',n:'Nordost Handel',m:'Distribuzione ferramenta · Monaco di Baviera',a:91,w:'Ha aperto un secondo magazzino e cerca due agenti di lingua italiana: vuole portare in catalogo nuovi marchi italiani.',s:'Notizia di settore · 2 nov'},
        {q:'Fornitori · Imballaggi sostenibili per spedire in Germania',n:'Laguna Packaging',m:'Imballaggi · Venezia',a:90,w:'Nuova certificazione per imballi compostabili e un sito in tedesco appena aperto: si sta preparando a servire clienti tedeschi.',s:'Sito aziendale · 20 nov'},
        {q:'Concorrenti · Chi vende un gestionale come il nostro, Nord Italia',n:'Nordica Sistemi',m:'Software gestionale · Milano',a:81,w:'Ha lanciato un modulo per la logistica: entra nello stesso mercato in cui vendi tu.',s:'Blog aziendale · 6 nov'},
        {q:'Partner · Studi di ingegneria per progetti di automazione',n:'Dora Engineering',m:'Ingegneria industriale · Torino',a:86,w:'Ha assunto tre ingegneri di automazione in due mesi e cerca aziende con cui presentarsi ai clienti del settore alimentare.',s:'Pagina "lavora con noi" e intervista al fondatore · 28 ott'}
      ]},
    en:{ask:'Your request',demo:'Illustrative example · companies invented',c1:'Company',c2:'Affinity',c3:'Why it is here',c4:'Source',pause:'Pause',play:'Resume',
      'ex.al':'Example rows from an ARGUS report','ex.pick':'Pick an example',fit:'affinity with your profile',n:'Example',
      X:[
        {q:'Clients · Sales training agencies, northern Italy',n:'Valtera Software',m:'Business software · Padua',a:88,w:'A new sales director and three sales roles opened in one month: it is building its sales team.',s:'Company announcement and careers page · 12 Nov'},
        {q:'Distributors · Professional hardware in Germany',n:'Nordost Handel',m:'Hardware distribution · Munich',a:91,w:'Opened a second warehouse and is hiring two Italian-speaking agents: it wants new Italian brands in its catalogue.',s:'Trade news · 2 Nov'},
        {q:'Suppliers · Sustainable packaging for shipping to Germany',n:'Laguna Packaging',m:'Packaging · Venice',a:90,w:'New certification for compostable packaging and a German-language site just launched: it is getting ready to serve German clients.',s:'Company site · 20 Nov'},
        {q:'Competitors · Who sells business software like ours, northern Italy',n:'Nordica Sistemi',m:'Business software · Milan',a:81,w:'Launched a logistics module: it is moving into the market where you sell.',s:'Company blog · 6 Nov'},
        {q:'Partners · Engineering firms for automation projects',n:'Dora Engineering',m:'Industrial engineering · Turin',a:86,w:'Hired three automation engineers in two months and is looking for companies to pitch food-industry clients with.',s:'Careers page and founder interview · 28 Oct'}
      ]}
  };
  var row=box.querySelector('.exr-row'),qEl=box.querySelector('.exr-q'),dots=box.querySelector('.exr-dots'),pb=box.querySelector('.exr-pause');
  var i=0,timer=null,paused=reduce,DUR=6500;
  function draw(anim){
    var t=T[lang()],x=t.X[i];
    box.querySelectorAll('[data-ex]').forEach(function(e){var k=e.getAttribute('data-ex');if(k!=='pause'&&t[k])e.textContent=t[k];});
    box.querySelectorAll('[data-ex-al]').forEach(function(e){var k=e.getAttribute('data-ex-al');if(t[k])e.setAttribute('aria-label',t[k]);});
    if(box.getAttribute('data-ex-al'))box.setAttribute('aria-label',t['ex.al']);
    qEl.textContent=x.q;
    row.setAttribute("aria-live",paused?"polite":"off");
    row.innerHTML='<p class="exr-n">'+esc(x.n)+'<small>'+esc(x.m)+'</small></p>'+
      '<p class="exr-a"><b>'+x.a+'</b><i style="--v:'+x.a+'%"></i><small>'+esc(t.fit)+'</small></p>'+
      '<p class="exr-w">'+esc(x.w)+'</p><p class="exr-s">'+esc(x.s)+'</p>';
    dots.innerHTML='';
    t.X.forEach(function(_,k){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',t.n+' '+(k+1));b.setAttribute('aria-pressed',k===i?'true':'false');
      b.addEventListener('click',function(){i=k;draw(true);restart();});dots.appendChild(b);});
    pb.textContent=paused?t.play:t.pause;pb.setAttribute('aria-pressed',paused?'true':'false');
    if(anim&&!reduce){box.classList.remove('swap');void box.offsetWidth;box.classList.add('swap');}
  }
  function restart(){clearInterval(timer);if(!paused)timer=setInterval(function(){i=(i+1)%T.it.X.length;draw(true);},DUR);}
  pb.addEventListener('click',function(){paused=!paused;draw(false);restart();});
  box.addEventListener('mouseenter',function(){clearInterval(timer);});
  box.addEventListener('mouseleave',restart);
  box.addEventListener('focusin',function(){clearInterval(timer);});
  box.addEventListener('focusout',function(e){if(!box.contains(e.relatedTarget))restart();});
  document.addEventListener('visibilitychange',function(){if(document.hidden)clearInterval(timer);else restart();});
  draw(false);restart();
  new MutationObserver(function(){draw(false);}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
