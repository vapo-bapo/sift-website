/* SIFT · apertura dei fascicoli d'esempio fuori dalla pagina Prodotti (schede ARGUS e LYNX).
   Apre la copertina quando arrivi, inclina leggermente il fascicolo sotto il mouse e traduce le etichette della copertina LYNX. Nessuna richiesta di rete. */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T={en:{'dz.file':'Dossier 0427','dz.date':'14 Nov 2026','dz.ck':'LYNX · Company analysis','dz.name':'Valtera Software','dz.csub':'Overview · Market · Signals · Where to start','dz.stamp':'Sample','dos.open':'Open the dossier','dz.ask':'Want a dossier like this on a company you care about?','dz.print':'Print the sample'},
         it:{'dz.file':'Dossier 0427','dz.date':'14 nov 2026','dz.ck':'LYNX · Analisi azienda','dz.name':'Valtera Software','dz.csub':'Panoramica · Mercato · Segnali · Da dove partire','dz.stamp':'Esempio','dos.open':'Apri il dossier','dz.ask':'Vuoi un dossier così su un\'azienda che ti interessa?','dz.print':'Stampa l\'esempio'}};
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}
  function tr(){var d=T[lang()];document.querySelectorAll('[data-sw]').forEach(function(e){var k=e.getAttribute('data-sw');if(d[k]!==undefined)e.textContent=d[k];});
    document.querySelectorAll('.dossier [data-aria-'+lang()+'], .dz[data-aria-'+lang()+']').forEach(function(e){e.setAttribute('aria-label',e.getAttribute('data-aria-'+lang()));});}
  tr();new MutationObserver(tr).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  document.querySelectorAll('.dossier').forEach(function(dos){
    var cover=dos.querySelector('.ds-cover'),stage=dos.querySelector('.ds-stage');
    function openD(){if(dos.classList.contains('open'))return;var f=document.activeElement===cover;dos.classList.add('open');if(cover){cover.tabIndex=-1;cover.setAttribute('aria-hidden','true');if(f){var n=dos.querySelector('button:not(.ds-cover)');if(n)n.focus({preventScroll:true});}}}
    if(cover)cover.addEventListener('click',openD);
    if(reduce||!('IntersectionObserver' in window))openD();
    else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){setTimeout(openD,900);io.disconnect();}});},{threshold:.15});io.observe(dos);}
    if(!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
      dos.addEventListener('mousemove',function(e){if(!dos.classList.contains('open'))return;var r=dos.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        stage.style.setProperty('--ry',(x*5).toFixed(2)+'deg');stage.style.setProperty('--rx',(-y*4).toFixed(2)+'deg');});
      dos.addEventListener('mouseleave',function(){stage.style.removeProperty('--ry');stage.style.removeProperty('--rx');});
    }
  });
})();
