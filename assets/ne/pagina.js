/* SIFT · nuova edizione: lingua, linguette, fonti, conto delle ore, contatti. Nessuna richiesta di rete. */
(function(){
  var D=window.SIFT_L,H=document.documentElement,$=function(q,r){return [].slice.call((r||document).querySelectorAll(q));};
  function lang(){return H.lang.slice(0,2)==='it'?'it':'en';}
  function split(){ /* titolo della home, lettera per lettera */
    var n=0,t=[];$('.hero h1 .w').forEach(function(w){var s=w.textContent;t.push(s);w.setAttribute('aria-hidden','true');w.innerHTML=s.split('').map(function(c){return c===' '?' ':'<span class="c" data-c-lcdefpme style="--i:'+(n++)+'">'+c+'</span>';}).join('');});
    if(t.length)document.querySelector('.hero h1').setAttribute('aria-label',t.join(' '));}
  function apply(l){H.lang=l;document.title=D[l].title;var m=document.querySelector('meta[name=description]');if(m)m.content=D[l].desc;
    $('[data-l]').forEach(function(e){var v=D[l][e.getAttribute('data-l')];if(v!==undefined)e.innerHTML=v;});
    $('[data-al-it]').forEach(function(e){e.setAttribute('aria-label',e.getAttribute('data-al-'+l));});
    $('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-lang')===l));});
    var mb=document.querySelector('.menu-btn');if(mb)mb.dataset.chiudi=l==='it'?'Chiudi':'Close';
    if(mb&&H.classList.contains('menu-open'))mb.textContent=mb.dataset.chiudi;
    split();calc();try{localStorage.setItem('sift-lang',l);}catch(e){}}
  $('[data-lang]').forEach(function(b){b.addEventListener('click',function(){apply(b.getAttribute('data-lang'));});});
  /* ore perse e ore ritrovate: 9 punti sui 17 della settimana */
  var cP=document.getElementById('cP'),cO=document.getElementById('cO');
  function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,lang()==='it'?'.':',');}
  function calc(){if(!cP)return;var h=Math.round(Math.max(0,parseFloat(cP.value)||0)*Math.max(0,parseFloat(String(cO.value).replace(',','.'))||0)*42.5);
    document.getElementById('cH').textContent=fmt(h);document.getElementById('cS').textContent=fmt(Math.round(h*9/17));}
  if(cP){cP.addEventListener('input',calc);cO.addEventListener('input',calc);}
  var l='it';try{l=localStorage.getItem('sift-lang')||'it';}catch(e){}
  apply(l==='en'?'en':'it');
  /* linguette: chi stai cercando */
  $('[role=tablist]').forEach(function(tl){var t=$('[role=tab]',tl);function go(b,f){t.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});if(f)b.focus();}
    t.forEach(function(b,i){b.addEventListener('click',function(){go(b);});b.addEventListener('keydown',function(e){var k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();go(t[(i+k+t.length)%t.length],true);}});});});
  /* Esc chiude il menu del telefono, ovunque sia il fuoco */
  document.addEventListener('keydown',function(e){var b=document.querySelector('.menu-btn');if(e.key==='Escape'&&b&&b.getAttribute('aria-expanded')==='true'){b.click();b.focus();}});
  /* se lo schermo si allarga (telefono girato) il menu aperto si chiude, altrimenti la pagina resta ferma */
  addEventListener('resize',function(){var b=document.querySelector('.menu-btn');if(b&&b.getAttribute('aria-expanded')==='true'&&!b.offsetParent&&getComputedStyle(b).display==='none')b.click();});
  /* i tratti del modo SIFT si mettono in fila quando arrivano a schermo */
  (function(){var n=document.querySelector('.nuo');if(!n)return;if(!('IntersectionObserver' in window))return;n.classList.add('sparsi');var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){n.classList.add('ord');o.disconnect();}},{threshold:.25});o.observe(n);})();
  /* frasi e fonti */
  $('.fonti').forEach(function(f){var a=$('[data-f]',f);a.forEach(function(b){function s(){a.forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});$('.f',f).forEach(function(x){x.hidden=x.dataset.i!==b.dataset.f;});}b.addEventListener('click',s);b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();s();}});});});
  /* contatti: prepara la mail nella posta di chi scrive, qui non arriva niente */
  var fm=document.querySelector('form[data-mail]');
  if(fm){var M='general@sifttechnology.com',dem=fm.getAttribute('data-mail')==='collab';
    if(location.hash==='#consulting'){var r=fm.querySelector('[value=consulting]');if(r)r.checked=true;}
    var parts=function(){var it=lang()==='it',c=fm.querySelector('[name=v]:checked'),n=fm.nome.value.trim(),z=fm.az.value.trim(),m=fm.msg.value.trim(),w=c?c.parentNode.textContent.trim():'';
      var s=dem?'Demo COLLAB':c&&c.value==='consulting'?'SIFT Consulting':(it?'Richiesta dal sito':'Request from the website');
      var b=(w?(it?'Mi serve: ':'I need: ')+w+'\n':'')+(z?(it?'Azienda: ':'Company: ')+z+'\n':'')+(m?'\n'+m+'\n':'')+(n?'\n'+n:'');return {s:s,b:b};};
    var link=function(k){var p=parts(),s=encodeURIComponent(p.s),b=encodeURIComponent(p.b.replace(/\n/g,'\r\n')),t=encodeURIComponent(M);
      return k==='gmail'?'https://mail.google.com/mail/?view=cm&fs=1&to='+t+'&su='+s+'&body='+b:k==='outlook'?'https://outlook.office.com/mail/deeplink/compose?to='+t+'&subject='+s+'&body='+b:'mailto:'+M+'?subject='+s+'&body='+b;};
    fm.addEventListener('submit',function(e){e.preventDefault();location.href=link('mail');});
    $('[data-via]',fm).forEach(function(a){var f=function(){a.href=link(a.getAttribute('data-via'));};f();['pointerdown','focus','click'].forEach(function(v){a.addEventListener(v,f);});});
    var cp=fm.querySelector('[data-copia]');if(cp)cp.addEventListener('click',function(){var ok=function(){cp.textContent=lang()==='it'?'Copiato':'Copied';setTimeout(function(){cp.innerHTML=D[lang()][cp.getAttribute('data-l')];},2000);};
      if(navigator.clipboard)navigator.clipboard.writeText(M).then(ok,function(){cp.textContent=M;});else cp.textContent=M;});}
  /* download: consiglia la versione giusta */
  var u=navigator.userAgent,mac=/Macintosh/.test(u)&&!(navigator.maxTouchPoints>1),win=/Windows/.test(u),rc=document.getElementById(mac?'card-mac':win?'card-win':'-');if(rc){rc.classList.add('rec');}
  var dm=document.getElementById('dlMobile');if(dm)dm.hidden=mac||win||!/Mobi|Android|iPhone|iPad/.test(u)&&!(navigator.maxTouchPoints>1);
  /* marchio: tre tocchi aprono il gioco nascosto */
  var lg=document.querySelector('.head .logo');if(lg&&document.body.classList.contains('pg-home')){var n=0,tm;lg.addEventListener('click',function(e){e.preventDefault();n++;clearTimeout(tm);if(n>=3){location.href=(document.querySelector('link[href$="assets/ne/base.css"]').getAttribute('href').indexOf('../')===0?'../':'')+'404.html#gioca';return;}tm=setTimeout(function(){n=0;if(window.siftGo)siftGo(0);else scrollTo(0,0);},400);});}
})();
