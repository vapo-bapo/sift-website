/* SIFT · home, versione 3. Nessuna richiesta di rete. Con "riduci movimento" mostra tutto subito. */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var D=window.HOME_I18N||{};
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}

  /* lingua */
  function applyLang(l){
    document.documentElement.lang=l;
    var TT={'SIFT · Knowledge for strategic and commercial decisions':'SIFT · Conoscenza per le decisioni strategiche e commerciali','The method | SIFT':'Il metodo | SIFT','ARGUS: the right companies, and why | SIFT':'ARGUS: le aziende giuste, e perché | SIFT','LYNX: one company, seen from every angle | SIFT':'LYNX: un\'azienda, letta a 360 gradi | SIFT'};
    if(!window.__tEN)window.__tEN=document.title;document.title=l==='it'&&TT[window.__tEN]?TT[window.__tEN]:window.__tEN;
    document.querySelectorAll('[data-i18n]').forEach(function(el){var v=D[l]&&D[l][el.getAttribute('data-i18n')];if(v!==undefined)el.innerHTML=v;});
    document.querySelectorAll('[data-aria-en]').forEach(function(e){e.setAttribute('aria-label',e.getAttribute('data-aria-'+l));});
    document.querySelectorAll('[data-lang]').forEach(function(b){var on=b.getAttribute('data-lang')===l;if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',on);else if(on)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
    try{localStorage.setItem('sift-lang',l);}catch(e){}
    words();calc();
  }
  function words(){document.querySelectorAll('.ln>span').forEach(function(sp){
    var t=sp.textContent;sp.innerHTML=t.split(/(\s+)/).map(function(w,i){return /^\s+$/.test(w)?w:'<span class="w" style="--i:'+i+'">'+w.replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</span>';}).join('');});}
  document.querySelectorAll('[data-lang]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();applyLang(b.getAttribute('data-lang'));});});

  /* calcolatore: ore perse e ore risparmiate (9 punti sui 17 della settimana) */
  var cP=document.getElementById('cP'),cO=document.getElementById('cO');
  function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,lang()==='it'?'.':',');}
  function calc(){if(!cP||!cO)return;
    var p=Math.max(0,parseFloat(cP.value)||0),o=Math.max(0,parseFloat(String(cO.value).replace(',','.'))||0);
    var h=Math.round(p*o*42.5);document.getElementById('cH').textContent=fmt(h);document.getElementById('cS').textContent=fmt(Math.round(h*9/17));}
  if(cP&&cO){cP.addEventListener('input',calc);cO.addEventListener('input',calc);}

  var sl='en';try{sl=localStorage.getItem('sift-lang')||((navigator.language||'').slice(0,2).toLowerCase()==='it'?'it':'en');}catch(e){}
  applyLang(sl);

  /* ingressi */
  var rv=document.querySelectorAll('.rv,.ln-w');
  if(reduce||!('IntersectionObserver' in window)){rv.forEach(function(e){e.classList.add('on');});}
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}});},{threshold:.18,rootMargin:'0px 0px -6% 0px'});
    rv.forEach(function(e){io.observe(e);});}

  /* il simbolo: parte tagliato a sinistra, ruota e attraversa la pagina sotto i testi, arriva tagliato a destra in chiusura */
  var orb=document.querySelector('.orbit'),hero=document.querySelector('.hero'),end=document.querySelector('.end');
  var darks=[].slice.call(document.querySelectorAll('[data-tone=dark]')),offs=[].slice.call(document.querySelectorAll('[data-orbit=off],footer'));
  if(orb&&hero&&end){var tick=false;
    function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
    function sc(){tick=false;
      var vh=innerHeight,vw=document.documentElement.clientWidth,y=scrollY;
      var mob=vw<=760;
      var cy=mob?(orb.getBoundingClientRect().top+orb.offsetHeight/2):vh/2,dark=false,off=false;
      darks.forEach(function(d){var r=d.getBoundingClientRect();if(r.top<=cy&&r.bottom>=cy)dark=true;});
      offs.forEach(function(d){var r=d.getBoundingClientRect();if(r.top<=cy&&r.bottom>=cy)off=true;});
      var hp=Math.min(1,y/Math.max(1,hero.offsetHeight*.85)),er=end.getBoundingClientRect();
      var o=(1-hp)+hp*(dark?.3:.12);
      if(off)o=0;
      orb.style.setProperty('--oo',o.toFixed(3));orb.style.setProperty('--oc',dark?'#6FEBBD':'#0A5143');}
    window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(sc);}},{passive:true});
    window.addEventListener('resize',sc);sc();}

  /* 290 che conta */
  var big=document.querySelector('[data-count]');
  if(big){var to=+big.getAttribute('data-count');
    function run(){if(reduce){big.textContent=to;return;}var t0=null;function f(t){if(!t0)t0=t;var k=Math.min((t-t0)/1600,1);big.textContent=Math.round(to*(1-Math.pow(1-k,4)));if(k<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
    if('IntersectionObserver' in window){var io2=new IntersectionObserver(function(es){if(es[0].isIntersecting){run();io2.disconnect();}},{threshold:.5});io2.observe(big);}else run();}

  /* percorso: il numero a sinistra segue il passo che stai leggendo */
  var steps=[].slice.call(document.querySelectorAll('.step')),nums=document.querySelectorAll('.path-n span'),bars=document.querySelectorAll('.path-bar i');
  function setStep(i){steps.forEach(function(s,k){s.classList.toggle('on',k===i);});nums.forEach(function(n,k){n.classList.toggle('on',k===i);});bars.forEach(function(b,k){b.classList.toggle('on',k<=i);});}
  if(steps.length){setStep(0);
    if('IntersectionObserver' in window){var io3=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)setStep(steps.indexOf(e.target));});},{rootMargin:'-45% 0px -45% 0px'});
      steps.forEach(function(s){io3.observe(s);});}}

  /* tre clic sul logo aprono il gioco nascosto, un clic torna in cima */
  var a=document.querySelector('.sn-logo');
  if(a&&document.body.classList.contains('home')){var n=0,t=null;a.addEventListener('click',function(e){e.preventDefault();n++;clearTimeout(t);if(n>=3){n=0;location.href='404.html#gioca';return;}
    t=setTimeout(function(){n=0;window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});},420);});}
})();
