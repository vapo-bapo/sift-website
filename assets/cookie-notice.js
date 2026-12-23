/* SIFT · cookie e statistiche.
   Finché GA_ID è vuoto il sito usa solo strumenti tecnici e qui c'è solo l'avviso informativo (come prima).
   Con GA_ID valorizzato diventa un banner di consenso: Google Analytics si carica SOLO dopo "Accetta".
   "Rifiuta" vale quanto "Accetta" (stessa evidenza). La scelta resta nella memoria locale del browser per 6 mesi,
   poi lo chiediamo di nuovo. Il link "Preferenze cookie" nel footer riapre il banner. */
(function(){
  var GA_ID='G-ZYRPEVKW8F';                       /* es. 'G-XXXXXXXXXX': da inserire quando esiste la proprietà Google Analytics */
  var KEY_OLD='sift-cookie-ok',KEY='sift-consent',SIX=1000*60*60*24*182;
  var T={
    it:{t:'Questo sito usa solo strumenti tecnici: niente cookie di profilazione, di marketing o di statistica.',l:'Cookie policy',b:'Ho capito',a:'Avviso sui cookie',
        ct:'Usiamo Google Analytics per capire quali pagine servono e quali no. Si attiva solo se accetti; senza, il sito funziona uguale.',yes:'Accetta',no:'Rifiuta',pref:'Preferenze cookie'},
    en:{t:'This site only uses technical tools: no profiling, marketing or analytics cookies.',l:'Cookie policy',b:'Got it',a:'Cookie notice',
        ct:'We use Google Analytics to understand which pages are useful and which are not. It only switches on if you accept; without it the site works the same.',yes:'Accept',no:'Decline',pref:'Cookie preferences'}
  };
  function lang(){ return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en'; }
  function get(){ try{ var v=JSON.parse(localStorage.getItem(KEY)||'null'); if(v&&v.t&&Date.now()-v.t<SIX) return v.c; }catch(e){} return null; }
  function set(c){ try{ localStorage.setItem(KEY,JSON.stringify({c:c,t:Date.now()})); }catch(e){} }
  var loaded=false;
  function loadGA(){
    if(loaded||!GA_ID) return; loaded=true;
    window.dataLayer=window.dataLayer||[]; window.gtag=function(){ dataLayer.push(arguments); };
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date()); gtag('config',GA_ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA_ID); document.head.appendChild(s);
  }
  function wipeGA(){ /* se l'utente revoca: cancella i cookie _ga di questo dominio */
    document.cookie.split(';').forEach(function(c){ var n=c.split('=')[0].trim(); if(/^_ga/.test(n)){ ['',location.hostname,'.'+location.hostname.replace(/^www\./,'')].forEach(function(d){ document.cookie=n+'=; Max-Age=0; path=/'+(d?'; domain='+d:''); }); } });
  }
  var css='.ck{position:fixed;left:24px;bottom:24px;z-index:9999;max-width:580px;display:flex;align-items:center;gap:14px 16px;flex-wrap:wrap;background:#0A5143;border:6px solid #0F7A64;border-radius:14px;padding:16px 18px;color:#F7FCFA;font:400 15px/1.5 Inter,system-ui,sans-serif}'+
    '.ck p{margin:0;flex:1 1 280px;color:#F7FCFA}'+
    '.ck a{color:#F7FCFA;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}'+
    '.ck .bt{display:flex;gap:10px;flex:0 0 auto}'+
    '.ck button{min-height:44px;padding:0 22px;border-radius:999px;font:600 15px/1 Sora,sans-serif;cursor:pointer;border:2px solid #5CF2B4}'+
    '.ck .y{background:#5CF2B4;color:#003D32}.ck .n{background:transparent;color:#F7FCFA}'+
    '.ck a:focus-visible,.ck button:focus-visible{outline:2px solid #F7FCFA;outline-offset:3px}'+
    '.ck-pref{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}'+
    '@media(max-width:600px){.ck{left:16px;right:16px;bottom:16px;max-width:none;border-width:4px;padding:14px}.ck .bt{width:100%}.ck .bt button{flex:1}}'+
    '@media print{.ck{display:none}}';
  var box=null;
  function close(){ if(box){ box.remove(); box=null; } }
  function build(){
    if(box) return;
    box=document.createElement('div'); box.className='ck'; box.setAttribute('role','region');
    var p=document.createElement('p'), txt=document.createElement('span'), a=document.createElement('a'), bt=document.createElement('div');
    a.href='/cookie.html'; bt.className='bt';
    p.appendChild(txt); p.appendChild(document.createTextNode(' ')); p.appendChild(a); box.appendChild(p); box.appendChild(bt);
    var yes,no,ok;
    if(GA_ID){ no=document.createElement('button'); no.type='button'; no.className='n'; yes=document.createElement('button'); yes.type='button'; yes.className='y'; bt.appendChild(no); bt.appendChild(yes);
      yes.addEventListener('click',function(){ set('granted'); loadGA(); close(); });
      no.addEventListener('click',function(){ var was=loaded; set('denied'); wipeGA(); close(); if(was) location.reload(); }); }
    else { ok=document.createElement('button'); ok.type='button'; ok.className='y'; bt.appendChild(ok);
      ok.addEventListener('click',function(){ try{ localStorage.setItem(KEY_OLD,'1'); }catch(e){} close(); }); }
    function paint(){ if(!box) return; var s=T[lang()]; txt.textContent=GA_ID?s.ct:s.t; a.textContent=s.l; if(ok) ok.textContent=s.b; if(yes){ yes.textContent=s.yes; no.textContent=s.no; } box.setAttribute('aria-label',s.a); }
    paint(); new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    document.body.appendChild(box);
  }
  function prefsLink(){ /* "Preferenze cookie" nella riga in fondo al footer, solo quando c'è qualcosa da scegliere */
    if(!GA_ID) return;
    var host=document.querySelector('.ft-leg')||document.querySelector('.legal')||document.querySelector('.tour-legal'); if(!host) return;
    var b=document.createElement('button'); b.type='button'; b.className='ck-pref';
    function paint(){ b.textContent=T[lang()].pref; } paint(); new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    b.addEventListener('click',build); if(!host.classList.contains('ft-leg'))host.appendChild(document.createTextNode(' · ')); host.appendChild(b);
  }
  function init(){
    var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
    prefsLink();
    if(GA_ID){ var c=get(); if(c==='granted') loadGA(); else if(c!=='denied') build(); }
    else { try{ if(localStorage.getItem(KEY_OLD)==='1') return; }catch(e){} build(); }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
