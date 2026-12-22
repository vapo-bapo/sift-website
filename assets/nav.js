/* Barra di navigazione unica: testi nelle due lingue, pagina attiva, menu su telefono.
   La lingua la decide la pagina (attributo lang di <html>); qui si segue e basta. */
(function(){
  var T={
    en:{how:'The method',ask:'Let\'s talk',askS:'Let\'s talk',demo:'Book a demo',dl:'Download COLLAB',menu:'Menu',home:'SIFT home',lang:'Language',hm:'Home'},
    it:{how:'Il metodo',ask:'Parliamone',askS:'Parliamone',demo:'Prenota una demo',dl:'Scarica COLLAB',menu:'Menu',home:'SIFT, pagina iniziale',lang:'Lingua',hm:'Home'}
  };
  var sn=document.getElementById('sn');if(!sn)return;
  var HI='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>';
  [sn.querySelector('.sn-main'),sn.querySelector('.sn-panel')].forEach(function(box){if(!box||box.querySelector('.sn-home'))return;var a=document.createElement('a');a.className='sn-home';a.href='index.html';a.setAttribute('data-page','index');a.innerHTML=HI+'<span data-sn="hm">Home</span>';box.insertBefore(a,box.firstChild)});
  function lang(){return (document.documentElement.lang||'').slice(0,2)==='it'?'it':'en'}
  var sk=null;if(!document.querySelector('.skip')){sk=document.createElement('a');sk.className='skip';sk.href='#'+(document.getElementById('main')?'main':'tour');document.body.insertBefore(sk,document.body.firstChild)}
  var pgm=(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
  var MAIL={contact:{it:['Richiesta dal sito','La mia azienda:\nChi cerco, o quale azienda voglio conoscere:\nDove:\nLa decisione che devo prendere:\n'],en:['Website enquiry','My company:\nWho I\'m looking for, or the company I want to know:\nWhere:\nThe decision I need to make:\n']},
    demo:{it:['Demo COLLAB','Azienda:\nQuanti siamo:\nStrumenti che usiamo oggi:\n'],en:['COLLAB demo','Company:\nTeam size:\nTools we use today:\n']}}[pgm];
  function langBits(l){
    document.querySelectorAll('[data-tx-en]').forEach(function(e){e.textContent=e.getAttribute('data-tx-'+l)});
    document.querySelectorAll('footer a[href="cookie.html"],.tour-foot a[href="cookie.html"]').forEach(function(a){a.textContent=l==='it'?'Cookie':'Cookies'});
    if(!MAIL)return;var to='general@sifttechnology.com',s=encodeURIComponent(MAIL[l][0]),b=encodeURIComponent(MAIL[l][1].replace(/\n/g,'\r\n'));
    document.querySelectorAll('a[href*="subject="],a[href*="mail.google.com"]').forEach(function(a){var h=a.href;
      if(h.indexOf('mailto:')===0)a.href='mailto:'+to+'?subject='+s+'&body='+b;
      else if(h.indexOf('https://mail.google.com/')===0)a.href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(to)+'&su='+s+'&body='+b;
      else if(h.indexOf('https://outlook.office.com/')===0)a.href='https://outlook.office.com/mail/deeplink/compose?to='+encodeURIComponent(to)+'&subject='+s+'&body='+b});
  }
  function apply(){langBits(lang());
    var l=lang(),t=T[l];if(sk)sk.textContent=l==='it'?'Vai al contenuto':'Skip to content';
    var nr=window.innerWidth<560||(l==='en'&&window.innerWidth<1300);sn.querySelectorAll('[data-sn]').forEach(function(e){var k=e.getAttribute('data-sn');if(k==='ask'&&nr&&!e.closest('.sn-panel'))k='askS';var v=t[k];if(v)e.textContent=v});
    sn.querySelectorAll('[data-sn-al]').forEach(function(e){var v=t[e.getAttribute('data-sn-al')];if(v)e.setAttribute('aria-label',v)});
    sn.querySelectorAll('.sn-lang button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-lang')===l?'true':'false')});
  }
  var page=(location.pathname.split('/').pop()||'index.html').replace(/\.html$/,'')||'index';
  document.documentElement.setAttribute('data-pg',page);
  if(page==='collab'||page==='download'){sn.querySelectorAll('.sn-cta').forEach(function(c){c.href='demo.html';c.setAttribute('data-page','demo');if(c.getAttribute('data-sn')==='ask')c.setAttribute('data-sn','demo');var x=c.querySelector('[data-sn=ask]');if(x)x.setAttribute('data-sn','demo')})}
  (function(){var hb=document.querySelector('.hero .hero-ctas .btn, .phero .hero-ctas .btn');var cta=sn.querySelector('.sn-main ~ * .sn-cta, .sn-side .sn-cta')||sn.querySelector('.sn-cta');if(!hb||!cta||!('IntersectionObserver' in window)||(page!=='index'&&page!=='about'))return;
    new IntersectionObserver(function(es){es.forEach(function(e){cta.classList.toggle('sn-cta-off',e.isIntersecting)})}).observe(hb)})();
  sn.querySelectorAll('a[data-page]').forEach(function(a){if(a.getAttribute('data-page')===page)a.setAttribute('aria-current','page')});
  apply();
  var rz;window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(apply,150)});
  new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  var m=sn.querySelector('.sn-menu');
  if(m){
    m.querySelectorAll('.sn-panel a').forEach(function(a){a.addEventListener('click',function(){m.removeAttribute('open')})});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.open){m.removeAttribute('open');m.querySelector('summary').focus()}});
    document.addEventListener('click',function(e){if(m.open&&!m.contains(e.target))m.removeAttribute('open')});
  }
})();
