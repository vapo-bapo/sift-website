/* SIFT · le parti che si muovono con lo scorrimento (23/12/2026): segnali e "chi stai cercando" in home,
   dalla frase alla lista su ARGUS, frasi e fonti su LYNX. Aziende e segnali inventati.
   Nessuna richiesta di rete, nessun salvataggio. Con "riduci movimento" è tutto visibile e fermo. */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}
  function bar(){var s=document.getElementById('sn');return s?s.offsetHeight:68;}

  /* ---- sezioni a tappe: restano ferme sullo schermo mentre le tappe avanzano ---- */
  document.querySelectorAll('[data-steps]').forEach(function(sec){
    var n=+sec.getAttribute('data-steps'),pin=sec.querySelector('.vv-pin'),items=[].slice.call(sec.querySelectorAll('[data-s]')),btns=[].slice.call(sec.querySelectorAll('button[data-go]')),cur=-1,on=false,lastW=0;
    var story=sec.classList.contains('story');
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
        {q:'Aziende per un\'agenzia di formazione commerciale · Nord Italia',n:'Valtera Software',m:'Software gestionale · Padova',a:88,w:'Tre posizioni aperte per commerciali in due settimane e una prima sede all\'estero: sta costruendo da zero la sua squadra di vendita.',s:'Pagina "lavora con noi" · 12 nov'},
        {q:'Ferramenta professionale in Germania',n:'Nordost Handel',m:'Distribuzione ferramenta · Monaco di Baviera',a:91,w:'Ha aperto un secondo magazzino e cerca due agenti di lingua italiana: vuole portare in catalogo nuovi marchi italiani.',s:'Notizia di settore · 2 nov'},
        {q:'Imballaggi sostenibili per spedire in Germania',n:'Laguna Packaging',m:'Imballaggi · Venezia',a:90,w:'Nuova certificazione per imballi compostabili e un sito in tedesco appena aperto: si sta preparando a servire clienti tedeschi.',s:'Sito aziendale · 20 nov'},
        {q:'Chi vende un gestionale come il nostro, Nord Italia',n:'Nordica Sistemi',m:'Software gestionale · Milano',a:81,w:'Ha lanciato un modulo per la logistica: entra nello stesso mercato in cui vendi tu.',s:'Blog aziendale · 6 nov'},
        {q:'Studi di ingegneria per progetti di automazione',n:'Dora Engineering',m:'Ingegneria industriale · Torino',a:86,w:'Ha assunto tre ingegneri di automazione in due mesi e cerca aziende con cui presentarsi ai clienti del settore alimentare.',s:'Pagina "lavora con noi" e intervista al fondatore · 28 ott'}
      ]},
    en:{ask:'The request',why:'Why it is here',src:'Source',fit:'affinity',X:[
        {q:'Companies for a sales training agency · northern Italy',n:'Valtera Software',m:'Business software · Padua',a:88,w:'Three sales roles opened in two weeks and a first office abroad: it is building its sales team from scratch.',s:'Careers page · 12 Nov'},
        {q:'Professional hardware in Germany',n:'Nordost Handel',m:'Hardware distribution · Munich',a:91,w:'Opened a second warehouse and is hiring two Italian-speaking agents: it wants new Italian brands in its catalogue.',s:'Trade news · 2 Nov'},
        {q:'Sustainable packaging for shipping to Germany',n:'Laguna Packaging',m:'Packaging · Venice',a:90,w:'New certification for compostable packaging and a German-language site just launched: it is getting ready to serve German clients.',s:'Company site · 20 Nov'},
        {q:'Who sells business software like ours, northern Italy',n:'Nordica Sistemi',m:'Business software · Milan',a:81,w:'Launched a logistics module: it is moving into the market where you sell.',s:'Company blog · 6 Nov'},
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

  /* ---- frasi e fonti: ogni frase illumina il suo documento, e viceversa ---- */
  var fs=document.getElementById('fonti');
  if(fs){
    var all=[].slice.call(fs.querySelectorAll('[data-src]'));
    var pick=function(k){all.forEach(function(e){var y=e.getAttribute('data-src')===k;e.classList.toggle('is-on',y);e.setAttribute('aria-pressed',String(y));});};
    all.forEach(function(e){e.addEventListener('click',function(){pick(e.getAttribute('data-src'));});if(e.tagName!=='BUTTON')e.addEventListener('keydown',function(v){if(v.key==='Enter'||v.key===' '){v.preventDefault();pick(e.getAttribute('data-src'));}});});
    pick('2');
  }
})();
