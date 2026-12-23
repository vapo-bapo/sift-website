/* SIFT · home: i segnali che si accendono e "chi stai cercando". Aziende e segnali inventati.
   Nessuna richiesta di rete, nessun salvataggio. Con "riduci movimento" è tutto visibile e fermo. */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}
  function bar(){var s=document.getElementById('sn');return s?s.offsetHeight:68;}

  /* ---- sezioni a tappe: restano ferme sullo schermo mentre le tappe avanzano ---- */
  document.querySelectorAll('[data-steps]').forEach(function(sec){
    var n=+sec.getAttribute('data-steps'),pin=sec.querySelector('.vv-pin'),items=[].slice.call(sec.querySelectorAll('[data-s]')),btns=[].slice.call(sec.querySelectorAll('button[data-go]')),cur=-1,on=false,lastW=0;
    var story=false;
    function set(i){if(i===cur)return;cur=i;sec.setAttribute('data-at',i);
      items.forEach(function(e){var k=+e.getAttribute('data-s');e.classList.toggle('is-on',k<=i);e.classList.toggle('is-now',k===i);});
      btns.forEach(function(b){b.setAttribute('aria-current',String(+b.getAttribute('data-go')===i));});}
    function mode(){if(window.innerWidth===lastW&&lastW)return;lastW=window.innerWidth;
      on=!reduce&&window.innerHeight>=600&&(story||lastW>900);sec.classList.toggle('pin',on);
      if(on&&sec.querySelector('.vv-in').scrollHeight>pin.offsetHeight){on=false;sec.classList.remove('pin');}  /* se non ci sta nello schermo, scorre normale */
      if(reduce&&!story)set(n-1);else tick();}
    function tick(){
      if(reduce){if(cur<0)set(story?n-1:n-1);return;}
      var b=bar();
      if(on){var r=sec.getBoundingClientRect(),run=sec.offsetHeight-pin.offsetHeight,p=run>0?(b-r.top)/run:0;set(Math.max(0,Math.min(n-1,Math.floor(p*n))));}
      else if(!story){var i=-1;items.forEach(function(e){var k=+e.getAttribute('data-s');if(e.getBoundingClientRect().top<window.innerHeight*(k===n-1?.92:.8))i=Math.max(i,+e.getAttribute('data-s'));});set(i);}
      else if(cur<0)set(n-1);}
    btns.forEach(function(b){b.addEventListener('click',function(){var i=+b.getAttribute('data-go');
      if(on){var run=sec.offsetHeight-pin.offsetHeight;window.scrollTo({top:sec.getBoundingClientRect().top+window.scrollY-bar()+run*(i+.5)/n,behavior:'smooth'});}else set(i);});});
    var q=false;window.addEventListener('scroll',function(){if(q)return;q=true;requestAnimationFrame(function(){q=false;tick();});},{passive:true});
    window.addEventListener('resize',mode);mode();
  });

  /* ---- chi stai cercando ---- */
  var who=document.getElementById('who');
  if(who){
    var T={it:{ask:'La richiesta',why:'Perché è qui',src:'Fonte',fit:'affinità',X:[
        {q:'Negozi e catene che stanno aprendo nuovi punti vendita, Veneto',n:'Bottega Corvina',m:'Alimentari al dettaglio · Verona',a:88,w:'Ha annunciato due aperture entro l\'estate e cerca un responsabile allestimenti: sta scegliendo adesso i fornitori per i nuovi locali.',s:'Notizia locale · 14 nov'},
        {q:'Ferramenta professionale in Germania',n:'Nordost Handel',m:'Distribuzione ferramenta · Monaco di Baviera',a:91,w:'Ha aperto un secondo magazzino e cerca due agenti di lingua italiana: vuole portare in catalogo nuovi marchi italiani.',s:'Notizia di settore · 2 nov'},
        {q:'Imballaggi sostenibili per spedire in Germania',n:'Laguna Packaging',m:'Imballaggi · Venezia',a:90,w:'Nuova certificazione per imballi compostabili e un sito in tedesco appena aperto: si sta preparando a servire clienti tedeschi.',s:'Sito aziendale · 20 nov'},
        {q:'Chi vende un gestionale come il nostro, Nord Italia',n:'Sestante Gestionali',m:'Software gestionale · Bergamo',a:81,w:'Ha lanciato un modulo per la logistica: entra nello stesso mercato in cui vendi tu.',s:'Blog aziendale · 6 nov'},
        {q:'Studi di ingegneria per progetti di automazione',n:'Dora Engineering',m:'Ingegneria industriale · Torino',a:86,w:'Ha assunto tre ingegneri di automazione in due mesi e cerca aziende con cui presentarsi ai clienti del settore alimentare.',s:'Pagina "lavora con noi" e intervista al fondatore · 28 ott'}
      ]},
    en:{ask:'The request',why:'Why it is here',src:'Source',fit:'affinity',X:[
        {q:'Shops and chains opening new locations, Veneto',n:'Bottega Corvina',m:'Food retail · Verona',a:88,w:'Announced two openings by summer and is hiring a shop-fitting manager: it is choosing suppliers for the new locations now.',s:'Local news · 14 Nov'},
        {q:'Professional hardware in Germany',n:'Nordost Handel',m:'Hardware distribution · Munich',a:91,w:'Opened a second warehouse and is hiring two Italian-speaking agents: it wants new Italian brands in its catalogue.',s:'Trade news · 2 Nov'},
        {q:'Sustainable packaging for shipping to Germany',n:'Laguna Packaging',m:'Packaging · Venice',a:90,w:'New certification for compostable packaging and a German-language site just launched: it is getting ready to serve German clients.',s:'Company site · 20 Nov'},
        {q:'Who sells business software like ours, northern Italy',n:'Sestante Gestionali',m:'Business software · Bergamo',a:81,w:'Launched a logistics module: it is moving into the market where you sell.',s:'Company blog · 6 Nov'},
        {q:'Engineering firms for automation projects',n:'Dora Engineering',m:'Industrial engineering · Turin',a:86,w:'Hired three automation engineers in two months and is looking for partners to approach food-industry clients together.',s:'Careers page and founder interview · 28 Oct'}
      ]}};
    var card=who.querySelector('.who-card'),bs=[].slice.call(who.querySelectorAll('.who-l button')),w=0;
    var esc=function(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')};
    var draw=function(){var t=T[lang()],x=t.X[w];
      card.innerHTML='<p class="who-q"><small>'+t.ask+'</small>'+esc(x.q)+'</p><div class="who-r"><b class="who-a">'+x.a+'<small>'+t.fit+'</small></b><div><p class="who-n">'+esc(x.n)+'<small>'+esc(x.m)+'</small></p></div></div><p class="who-w"><small>'+t.why+'</small>'+esc(x.w)+'</p><p class="who-s"><small>'+t.src+'</small>'+esc(x.s)+'</p>';
      if(!reduce){card.classList.remove('go');void card.offsetWidth;card.classList.add('go');}
      bs.forEach(function(b,k){b.setAttribute('aria-pressed',String(k===w));});};
    bs.forEach(function(b,k){var f=function(){if(k!==w){w=k;draw();}};b.addEventListener('click',f);
      if(window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches)b.addEventListener('mouseenter',f);});
    draw();new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }

})();
