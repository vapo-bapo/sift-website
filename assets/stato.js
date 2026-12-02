/* SIFT · riga "ultimo report consegnato" nel footer.
   La data si aggiorna a mano qui sotto, nel formato AAAA-MM-GG (es. '2026-12-01').
   Vuota, nel futuro o più vecchia di 30 giorni: la riga non compare.
   Nessuna richiesta di rete, nessun cookie, nessun salvataggio. */
(function(){
  var ULTIMO_REPORT='';
  if(!/^\d{4}-\d{2}-\d{2}$/.test(ULTIMO_REPORT))return;
  var p=ULTIMO_REPORT.split('-'),d=new Date(+p[0],p[1]-1,+p[2]),n=new Date();n.setHours(0,0,0,0);
  var g=Math.round((n-d)/864e5);if(g<0||g>30)return;
  var T={it:{l:'Ultimo report consegnato',a:'oggi',b:'ieri',c:' giorni fa'},en:{l:'Last report delivered',a:'today',b:'yesterday',c:' days ago'}};
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}
  function build(){
    var host=document.querySelector('footer .f-brand');if(!host)return;
    var st=document.createElement('style');
    st.textContent='.f-live{display:flex;align-items:center;gap:9px;margin-top:18px;font-size:13.5px;color:#C7F1E0}.f-live i{width:7px;height:7px;border-radius:50%;background:#5CF2B4;flex:none;box-shadow:0 0 0 4px rgba(92,242,180,.16)}';
    document.head.appendChild(st);
    var el=document.createElement('p');el.className='f-live';var dot=document.createElement('i');dot.setAttribute('aria-hidden','true');var tx=document.createElement('span');
    el.appendChild(dot);el.appendChild(tx);
    var lk=host.querySelector('a[href*="linkedin"]');host.insertBefore(el,lk||null);
    function paint(){var t=T[lang()];tx.textContent=t.l+': '+(g===0?t.a:g===1?t.b:g+t.c);}
    paint();new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
