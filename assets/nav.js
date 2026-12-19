/* Barra di navigazione unica: testi nelle due lingue, pagina attiva, menu su telefono.
   La lingua la decide la pagina (attributo lang di <html>); qui si segue e basta. */
(function(){
  var T={
    en:{how:'How it works',ask:'Tell us who you\'re looking for',askS:'Get in touch',dl:'Download COLLAB',menu:'Menu',home:'SIFT home',lang:'Language'},
    it:{how:'Come funziona',ask:'Dicci chi cerchi',askS:'Dicci chi cerchi',dl:'Scarica COLLAB',menu:'Menu',home:'SIFT, pagina iniziale',lang:'Lingua'}
  };
  var sn=document.getElementById('sn');if(!sn)return;
  function lang(){return (document.documentElement.lang||'').slice(0,2)==='it'?'it':'en'}
  function apply(){
    var l=lang(),t=T[l];
    var nr=window.innerWidth<560;sn.querySelectorAll('[data-sn]').forEach(function(e){var k=e.getAttribute('data-sn');if(k==='ask'&&nr&&!e.closest('.sn-panel'))k='askS';var v=t[k];if(v)e.textContent=v});
    sn.querySelectorAll('[data-sn-al]').forEach(function(e){var v=t[e.getAttribute('data-sn-al')];if(v)e.setAttribute('aria-label',v)});
    sn.querySelectorAll('.sn-lang button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lang')===l?'true':'false')});
  }
  var page=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
  sn.querySelectorAll('a[data-page]').forEach(function(a){if(a.getAttribute('data-page')===page)a.setAttribute('aria-current','page')});
  apply();
  var rz;window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(apply,150)});
  new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  /* linea di lettura: si riempie mentre scorri la pagina (le schede prodotto scorrono dentro #tour) */
  var bar=document.createElement('span');bar.className='sn-read';bar.setAttribute('aria-hidden','true');sn.appendChild(bar);
  var box=document.getElementById('tour'),tk=false;
  function rd(){tk=false;var el=box||document.documentElement,top=box?box.scrollTop:window.scrollY,h=(box?box.scrollHeight-box.clientHeight:el.scrollHeight-innerHeight)||1;
    sn.style.setProperty('--read',Math.min(1,Math.max(0,top/h)).toFixed(4));}
  (box||window).addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(rd);}},{passive:true});rd();
  var m=sn.querySelector('.sn-menu');
  if(m){
    m.querySelectorAll('.sn-panel a').forEach(function(a){a.addEventListener('click',function(){m.removeAttribute('open')})});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.open){m.removeAttribute('open');m.querySelector('summary').focus()}});
    document.addEventListener('click',function(e){if(m.open&&!m.contains(e.target))m.removeAttribute('open')});
  }
})();
