/* SIFT · LYNX: il blocco interattivo della pagina e le 5 pagine del PDF d'esempio, con gli stessi dati. Azienda, concorrenti e segnali inventati. Nessuna richiesta di rete. */
(function(){
  var root=document.getElementById('dz');if(!root)return;
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en';}
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

  var D={
    it:{
      head:'LYNX · Analisi azienda',file:'Dossier 0427',date:'14 nov 2026',demo:'Esempio dimostrativo · azienda, concorrenti e segnali inventati',
      tabs:['Panoramica','Mercato','Segnali','Da dove partire','Cosa manca'],page:'Pagina',of:'di',
      p1:{name:'Valtera Software',sub:'Gestionale per aziende di distribuzione · Padova',
        sum:'Ha aperto una sede a Monaco a settembre e sta costruendo per la prima volta una squadra commerciale.',
        facts:[['Dipendenti','84','+19 in un anno [2]'],['Fondata','2014','Padova [1]'],['Ricavi 2025','9,8 mln €','+22% sul 2024 [2]'],['Sedi','2','Padova e Monaco [6]']],
        scoreL:'Affinità',scoreS:'su 100, con il tuo profilo ideale',
        bars:[['Settore',90],['Dimensione',76],['Area',94],['Segnali cercati',68]],
        revL:'Ricavi, in milioni di euro [1]',rev:[[2021,'4,9',4.9],[2022,'5,8',5.8],[2023,'6,7',6.7],[2024,'8,0',8],[2025,'9,8',9.8]],
        why:'Perché adesso',whyT:'Sta assumendo tre commerciali e ha una sede nuova: nei prossimi tre mesi sceglierà come lavorare.'},
      p2:{lead:'Con chi compete',
        people:[['NS','Nordica Sistemi · Milano','Concorrente diretto','Ha lanciato un modulo per la logistica: entra nello stesso segmento.','Blog aziendale · 6 nov [7]',3,'a'],
                ['LD','Logica Dati · Bologna','Concorrente diretto','Assume consulenti di vendita in Emilia, dove Valtera sta crescendo.','Annunci di lavoro · 30 ott [8]',2,'b'],
                ['BC','Brera Cloud · Milano','Concorrente indiretto','Vende software simile, ma solo a grandi gruppi.','Sito aziendale [9]',1,'c'],
                ['AH','Alpen Handelssoftware · Innsbruck','Da tenere d\'occhio','Forte in Austria, vicino alla nuova sede di Monaco.','Sito aziendale [10]',2,'d']],
        conf:'Sovrapposizione con Valtera',note:'Aziende inventate.'},
      p3:{lead:'I segnali, dal più recente',w:{3:'Peso alto',2:'Peso medio',1:'Peso basso'},
        sig:[['12 nov 2026','Tre annunci per commerciali junior in due settimane','Pagina “lavora con noi” [4]',3],
             ['28 ott 2026','Annunciata una nuova sede in Emilia','Comunicato stampa [5]',2],
             ['3 ott 2026','Bilancio 2025 depositato: ricavi +22%, personale +19','Bilancio depositato [2]',2],
             ['16 set 2026','Apre una sede a Monaco per entrare in Germania','Comunicato stampa [6]',2]],
        read:'Letti insieme',readT:'Conti in crescita, una sede nuova, una squadra da costruire: è il momento in cui si decide come lavorerà il commerciale.'},
      p4:{quote:'Parti dalla squadra che sta costruendo, non dal tuo prodotto.',
        steps:['Muoviti questa settimana, mentre la squadra prende forma.','Porta un numero: quanto tempo perde oggi chi entra nella squadra a costruirsi una lista.','Parla del mercato tedesco: è dove stanno andando.'],
        askL:'Poi chiedi quello che ti serve',qa:[
          ['Quando conviene contattarli?','Nelle prossime settimane. Gli annunci per i tre commerciali sono di metà novembre [4]: chi entra troverà un metodo di lavoro ancora da decidere.'],
          ['Quanto conta la Germania per loro?','È la prima sede all\'estero, aperta a Monaco a settembre [6]. Quanto venda già in Germania, nessuna fonte lo dice.'],
          ['Chi si trovano di fronte?','Nordica Sistemi ha appena lanciato un modulo per la logistica [7]. Logica Dati assume consulenti in Emilia [8], proprio dove Valtera apre la nuova sede [5].']]},
      p5:{lead:'Cosa le fonti non dicono',mt:['Non trovato','Trovato, ma non verificato'],miss:[['Quota di mercato','Nessun dato nelle fonti consultate.'],['Conti del 2026','Il bilancio non è ancora depositato.'],['Vendite in Germania','La sede di Monaco c\'è [6], ma nessuna fonte dice quanto vende.']],
          unv:[['Oltre 320 clienti','Lo scrive il sito dell\'azienda [3]. Nessun\'altra fonte lo conferma e i nomi non sono pubblici.']],
        srcL:'Fonti',one:'Fonte',tap:'Tocca un numero tra parentesi per vedere da dove viene il dato',read:'Lette il 14 nov 2026',src:['Registro delle imprese','Bilancio 2025 · 3 ott 2026','Sito aziendale, senza data','Pagina “lavora con noi” · 12 nov 2026','Comunicato stampa · 28 ott 2026','Comunicato stampa · 16 set 2026','Blog di Nordica Sistemi · 6 nov 2026','Annunci di Logica Dati · 30 ott 2026','Sito di Brera Cloud, senza data','Sito di Alpen Handelssoftware, senza data']}
    },
    en:{
      head:'LYNX · Company analysis',file:'Dossier 0427',date:'14 Nov 2026',demo:'Illustrative sample · company, competitors and signals invented',
      tabs:['Overview','Market','Signals','Where to start','What\'s missing'],page:'Page',of:'of',
      p1:{name:'Valtera Software',sub:'Business software for distribution companies · Padua',
        sum:'Opened an office in Munich in September and is building a sales team for the first time.',
        facts:[['Employees','84','+19 in a year [2]'],['Founded','2014','Padua [1]'],['2025 revenue','€9.8m','+22% on 2024 [2]'],['Offices','2','Padua and Munich [6]']],
        scoreL:'Affinity',scoreS:'with your ideal profile, out of 100',
        bars:[['Sector',90],['Size',76],['Area',94],['Signals wanted',68]],
        revL:'Revenue, in millions of euros [1]',rev:[[2021,'4.9',4.9],[2022,'5.8',5.8],[2023,'6.7',6.7],[2024,'8.0',8],[2025,'9.8',9.8]],
        why:'Why now',whyT:'Three sales hires and a new office: over the next three months they will decide how the team works.'},
      p2:{lead:'Who it competes with',
        people:[['NS','Nordica Sistemi · Milan','Direct competitor','Launched a logistics module: moving into the same segment.','Company blog · 6 Nov [7]',3,'a'],
                ['LD','Logica Dati · Bologna','Direct competitor','Hiring sales consultants in Emilia, where Valtera is growing.','Job ads · 30 Oct [8]',2,'b'],
                ['BC','Brera Cloud · Milan','Indirect competitor','Similar software, but sold only to large groups.','Company site [9]',1,'c'],
                ['AH','Alpen Handelssoftware · Innsbruck','Worth watching','Strong in Austria, not far from the new Munich office.','Company site [10]',2,'d']],
        conf:'Overlap with Valtera',note:'Companies invented.'},
      p3:{lead:'The signals, most recent first',w:{3:'High weight',2:'Medium weight',1:'Low weight'},
        sig:[['12 Nov 2026','Three job ads for junior salespeople in two weeks','Careers page [4]',3],
             ['28 Oct 2026','New office in Emilia announced','Press release [5]',2],
             ['3 Oct 2026','2025 accounts filed: revenue +22%, headcount +19','Filed accounts [2]',2],
             ['16 Sep 2026','Opens a Munich office to enter Germany','Press release [6]',2]],
        read:'Read together',readT:'Growing revenue, a new office, a team to build: this is when they decide how their salespeople will work.'},
      p4:{quote:'Start from the team they are building, not from your product.',
        steps:['Move this week, while the team takes shape.','Bring a number: how long new hires spend building their own list today.','Talk about the German market: that is where they are heading.'],
        askL:'Then ask what you need to know',qa:[
          ['When is a good time to contact them?','In the next few weeks. The ads for the three salespeople date from mid-November [4]: whoever joins will find a way of working still to be decided.'],
          ['How much does Germany matter to them?','It is their first office abroad, opened in Munich in September [6]. How much they already sell in Germany, no source says.'],
          ['Who are they up against?','Nordica Sistemi has just launched a logistics module [7]. Logica Dati is hiring consultants in Emilia [8], right where Valtera is opening its new office [5].']]},
      p5:{lead:'What the sources don\'t say',mt:['Not found','Found, but not verified'],miss:[['Market share','No data in the sources consulted.'],['2026 accounts','Not filed yet.'],['Sales in Germany','The Munich office is there [6], but no source says how much it sells.']],
          unv:[['Over 320 clients','The company website says so [3]. No other source confirms it and the names are not public.']],
        srcL:'Sources',one:'Source',tap:'Tap a number in brackets to see where the fact comes from',read:'Read on 14 Nov 2026',src:['Business register','2025 accounts · 3 Oct 2026','Company website, undated','Careers page · 12 Nov 2026','Press release · 28 Oct 2026','Press release · 16 Sep 2026','Nordica Sistemi blog · 6 Nov 2026','Logica Dati job ads · 30 Oct 2026','Brera Cloud website, undated','Alpen Handelssoftware website, undated']}
    }
  };

  var qa=-1, reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ring(v){var r=44,c=2*Math.PI*r,off=c*(1-v/100);
    return '<svg class="dz-ring" viewBox="0 0 108 108" aria-hidden="true"><circle cx="54" cy="54" r="'+r+'" class="trk"/><circle cx="54" cy="54" r="'+r+'" class="val" style="stroke-dasharray:'+c.toFixed(1)+';--off:'+off.toFixed(1)+';--full:'+c.toFixed(1)+'"/></svg>';}
  function dots(n){var h='';for(var i=1;i<=3;i++)h+='<i class="'+(i<=n?'on':'')+'"></i>';return '<span class="dz-dots" aria-hidden="true">'+h+'</span>';}

  /* numeri di fonte: [n] diventa un tasto che mostra il documento in fondo al foglio */
  function ref(t){return esc(t).replace(/\[(\d+)\]([:.,]?)/g,function(m,k,z){return '<span class="rfw"><button type="button" class="rf" data-r="'+k+'" aria-label="'+esc(D[lang()].p5.one)+' '+k+'">['+k+']</button>'+z+'</span>';});}
  function graph(p){var P=[[212,52],[238,196],[52,216],[44,62]];
    return '<svg class="dz-gr" viewBox="0 0 290 262" aria-hidden="true">'+p.people.map(function(x,k){var a=P[k];return '<line x1="145" y1="130" x2="'+a[0]+'" y2="'+a[1]+'" class="g'+x[5]+'"/>';}).join('')+
      '<circle cx="145" cy="130" r="35" class="gc"/><text x="145" y="135" class="gt">Valtera</text>'+
      p.people.map(function(x,k){var a=P[k];return '<g class="n'+x[5]+'"><circle cx="'+a[0]+'" cy="'+a[1]+'" r="'+(15+x[5]*4)+'"/><text x="'+a[0]+'" y="'+(a[1]+5)+'">'+esc(x[0])+'</text></g>';}).join('')+'</svg>';}

  function missing(p){return '<div class="dz-mm">'+[p.miss,p.unv].map(function(l,k){return '<div class="m'+k+'"><p class="dz-lead">'+esc(p.mt[k])+'</p><ul class="dz-miss">'+l.map(function(t){return '<li><b>'+esc(t[0])+'</b>'+ref(t[1])+'</li>';}).join('')+'</ul></div>';}).join('')+'</div>';}

  function page(i,d){
    if(i===0){var p=d.p1;
      return '<div class="dz-p1"><div class="dz-id"><span class="dz-mono" aria-hidden="true">V</span><div><p class="dz-name">'+esc(p.name)+'</p><p class="dz-sub">'+esc(p.sub)+'</p></div></div>'+
        '<div class="dz-cols"><div><p class="dz-sum">'+esc(p.sum)+'</p><dl class="dz-facts">'+p.facts.map(function(f){return '<div><dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd><dd class="dz-fx">'+ref(f[2])+'</dd></div>';}).join('')+'</dl>'+
        '<div class="dz-rev"><p class="dz-lead">'+ref(p.revL)+'</p><ol>'+p.rev.map(function(r,k){return '<li'+(k===p.rev.length-1?' class="hi"':'')+'><b>'+r[1]+'</b><i style="--h:'+(r[2]/9.8*118).toFixed(0)+'px"></i><span>'+r[0]+'</span></li>';}).join('')+'</ol></div></div>'+
        '<div><div class="dz-score"><div class="dz-ringw">'+ring(82)+'<span class="dz-sv">82</span></div><p class="dz-sl"><b>'+esc(p.scoreL)+'</b> '+esc(p.scoreS)+'</p>'+
        '<ul class="dz-bars">'+p.bars.map(function(b){return '<li><span>'+esc(b[0])+'</span><i><b style="--v:'+b[1]+'%"></b></i><em>'+b[1]+'</em></li>';}).join('')+'</ul></div><div class="dz-why"><b>'+esc(p.why)+'</b><p>'+esc(p.whyT)+'</p></div></div></div></div>';}
    if(i===1){var p=d.p2;
      return '<div class="dz-lrow"><p class="dz-lead">'+esc(p.lead)+'</p><span class="dz-legend">'+dots(3)+esc(p.conf)+'</span></div><div class="dz-cp">'+graph(p)+'<ul class="dz-people">'+p.people.map(function(x){
        return '<li class="dz-person t-'+x[6]+'"><span class="dz-av" aria-hidden="true">'+esc(x[0])+'</span><div class="dz-pb"><span class="dz-role">'+esc(x[1])+'</span><span class="dz-tag">'+esc(x[2])+'</span><p>'+esc(x[3])+'</p><span class="dz-way">'+ref(x[4])+'</span></div><span class="dz-conf" title="'+esc(p.conf)+'">'+dots(x[5])+'</span></li>';}).join('')+
        '</ul></div><p class="dz-fine">'+esc(p.note)+'</p>';}
    if(i===2){var p=d.p3;
      return '<p class="dz-lead">'+esc(p.lead)+'</p><ol class="dz-tl">'+p.sig.map(function(s){
        return '<li class="w'+s[3]+'"><time>'+esc(s[0])+'</time><div><b>'+esc(s[1])+'</b><span class="dz-src">'+ref(s[2])+'</span></div><span class="dz-w">'+esc(p.w[s[3]])+'</span></li>';}).join('')+
        '</ol><div class="dz-why"><b>'+esc(p.read)+'</b><p>'+esc(p.readT)+'</p></div>';}
    if(i===4){var p=d.p5;
      return missing(p)+
        '<div class="dz-why"><b>'+esc(p.srcL)+'</b><p>'+esc(p.read)+'</p><ol class="dz-srcs">'+p.src.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ol></div>';}
    var p=d.p4;
    return '<blockquote class="dz-quote">'+esc(p.quote)+'</blockquote><div class="dz-cols dz-c4"><ol class="dz-steps">'+p.steps.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ol>'+
      '<div class="dz-qa"><p class="dz-lead">'+esc(p.askL)+'</p>'+p.qa.map(function(x,k){return '<div class="qa'+(k===qa?' is-op':'')+'"><button type="button" data-q="'+k+'" aria-expanded="'+(k===qa)+'">'+esc(x[0])+'</button><p'+(k===qa?'':' hidden')+'>'+ref(x[1])+'</p></div>';}).join('')+'</div></div>';
  }

  /* ---- il blocco interattivo: dal nome al dossier, con le fonti sempre accanto ---- */
  var M={"it": {"ch": ["Panoramica", "Mercato", "Segnali", "Da dove partire", "Fai le tue domande", "Cosa manca"], "fl": "Di quale azienda vuoi sapere?", "q": "Valtera", "hits": [["Valtera Software", "Gestionali · Padova"], ["Valtera Impianti", "Impianti elettrici · Rovigo"], ["Valtera Tessile", "Tessuti tecnici · Prato"]], "fh": "Tre aziende hanno questo nome. Scegli quella giusta e il dossier si apre.", "only": "In questo esempio c'è solo il dossier di Valtera Software: apri quello.", "open": "Apri", "srcs": "Le fonti", "st": "Tocca un numero e leggi cosa dice il documento.", "n": "Fonte", "in": "Citata in", "here": "citata qui", "ask": "Scegli una domanda.", "keep": "Ogni risposta resta nel dossier, per tutto il team.", "back": "Cambia azienda", "next": "Prossimo capitolo", "again": "Torna all’inizio", "x": "Azienda, concorrenti e segnali inventati", "al": "I capitoli del dossier", "me": "Tu", "doc": ["Valtera Software Srl, sede legale a Padova, costituita nel 2014. Bilanci depositati dal 2021 al 2024.", "Ricavi delle vendite: 9.812.000 €. Numero medio dei dipendenti: 84, contro i 65 dell'anno prima.", "«Oltre 320 aziende hanno scelto Valtera.» La pagina non riporta una data.", "Tre posizioni aperte: commerciale junior, sede di Padova. Pubblicate tra il 30 ottobre e il 12 novembre.", "Valtera annuncia l'apertura di una nuova sede in Emilia entro la primavera del 2027.", "Aperto a Monaco di Baviera il primo ufficio fuori dall'Italia, per seguire il mercato tedesco.", "Nordica Sistemi presenta il nuovo modulo per la gestione dei magazzini.", "Logica Dati cerca due consulenti di vendita per l'Emilia-Romagna.", "Brera Cloud lavora con gruppi oltre i 500 dipendenti.", "Alpen Handelssoftware, gestionali per il commercio, sede a Innsbruck."]}, "en": {"ch": ["Overview", "Market", "Signals", "Where to start", "Ask your questions", "What's missing"], "fl": "Which company do you want to know about?", "q": "Valtera", "hits": [["Valtera Software", "Business software · Padua"], ["Valtera Impianti", "Electrical systems · Rovigo"], ["Valtera Tessile", "Technical fabrics · Prato"]], "fh": "Three companies share this name. Pick the right one and the dossier opens.", "only": "This example only has the Valtera Software dossier: open that one.", "open": "Open", "srcs": "The sources", "st": "Tap a number and read what the document says.", "n": "Source", "in": "Quoted in", "here": "quoted here", "ask": "Pick a question.", "keep": "Every answer stays in the dossier, for the whole team.", "back": "Change company", "next": "Next chapter", "again": "Back to the start", "x": "Company, competitors and signals invented", "al": "The chapters of the dossier", "me": "You", "doc": ["Valtera Software Srl, registered office in Padua, founded in 2014. Accounts filed from 2021 to 2024.", "Sales revenue: €9,812,000. Average headcount: 84, up from 65 the year before.", "“Over 320 companies have chosen Valtera.” The page carries no date.", "Three open roles: junior salesperson, Padua office. Posted between 30 October and 12 November.", "Valtera announces a new office in Emilia by spring 2027.", "First office outside Italy opened in Munich, to follow the German market.", "Nordica Sistemi presents its new warehouse management module.", "Logica Dati is looking for two sales consultants for Emilia-Romagna.", "Brera Cloud works with groups of over 500 employees.", "Alpen Handelssoftware, business software for trade, based in Innsbruck."]}};
  var op=false,ch=0,sr=0,asked=[],no=false;
  function body(k,d,m){var p;
    if(k<3)return page(k,d);
    if(k===3){p=d.p4;return '<blockquote class="dz-quote">'+esc(p.quote)+'</blockquote><ol class="dz-steps">'+p.steps.map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+'</ol>';}
    if(k===4){p=d.p4;return '<div class="lx-c" aria-live="polite">'+(asked.length?asked.map(function(q){return '<p class="lx-me">'+esc(p.qa[q][0])+'</p><p class="lx-an">'+ref(p.qa[q][1])+'</p>';}).join(''):'<p class="lx-0">'+esc(m.ask)+'</p>')+'</div>'+
      '<div class="lx-q">'+p.qa.map(function(x,q){return asked.indexOf(q)<0?'<button type="button" data-ask="'+q+'">'+esc(x[0])+'</button>':'';}).join('')+'</div><p class="dz-fine">'+esc(m.keep)+'</p>';}
    return missing(d.p5);}
  function cites(d,m,n){var r=[];for(var k=0;k<6;k++){var h=k===4?d.p4.qa.map(function(x){return x[1];}).join(''):k===3?'':body(k,d,m);if(h.indexOf(k===4?'['+n+']':'data-r="'+n+'"')>=0)r.push(k);}return r;}
  function docs(d,m){var s=d.p5.src;
    return '<p class="lx-st"><b>'+esc(m.srcs)+'</b>'+(sr?'':esc(m.st))+'</p><div class="lx-n">'+s.map(function(t,k){return '<button type="button" data-n="'+(k+1)+'" aria-pressed="'+(sr===k+1)+'" aria-label="'+esc(m.n)+' '+(k+1)+'">'+(k+1)+'</button>';}).join('')+'</div>'+
      (sr?'<div class="lx-d"><b>'+esc(s[sr-1])+'</b><p>'+esc(m.doc[sr-1])+'</p><div><small>'+esc(m.in)+'</small>'+cites(d,m,sr).map(function(k){return '<button type="button" data-ch="'+k+'"'+(k===ch?' class="now"':'')+'>'+esc(m.ch[k])+'</button>';}).join('')+'</div></div>':'');}
  function mark(){root.querySelectorAll('.lx-b .rf').forEach(function(e){e.classList.toggle('on',+e.getAttribute('data-r')===sr);});}
  function draw(anim){var L=lang(),d=D[L],m=M[L];
    var nav='<ol aria-label="'+esc(m.al)+'">'+m.ch.map(function(t,k){return '<li><button type="button" data-ch="'+k+'" aria-current="'+(op&&k===ch?'step':'false')+'"><i>0'+(k+1)+'</i>'+esc(t)+'</button></li>';}).join('')+'</ol>';
    var card=op?'<div class="lx-h"><b>'+esc(d.p1.name)+'<small>'+esc(d.p1.sub)+'</small></b><button type="button" class="lnk" data-back>'+esc(m.back)+'</button></div><div class="lx-g"><div class="lx-b'+(anim&&!reduce?' in':'')+'"><h3>'+esc(m.ch[ch])+'</h3>'+body(ch,d,m)+'</div><aside class="lx-s">'+docs(d,m)+'</aside></div>'+
        '<div class="mx-f">'+'<button type="button" class="btn mx-n" data-next>'+esc(ch===5?m.again:m.next)+'</button><small>'+esc(m.x)+'</small></div>'
      :'<div class="lx-f"><p>'+esc(m.fl)+'</p><p class="lx-in">'+esc(m.q)+'<i aria-hidden="true"></i></p><p class="lx-fh">'+esc(no?m.only:m.fh)+'</p><ul>'+m.hits.map(function(h,k){return '<li><button type="button" data-hit="'+k+'"><b>'+esc(h[0])+'</b><small>'+esc(h[1])+'</small><span>'+esc(m.open)+'</span></button></li>';}).join('')+'</ul></div>';
    root.className='mx mx-l dz'+(op?' is-open':'');
    root.innerHTML='<div class="mx-s">'+nav+'</div><div class="mx-p">'+card+'</div>';mark();
    document.querySelectorAll('.dz-print').forEach(function(a){a.href='assets/esempi/'+a.getAttribute('data-f')+'-'+L+'.pdf';});}
  function first(){var L=lang(),d=D[L],m=M[L];if(sr&&cites(d,m,sr).indexOf(ch)>=0)return;for(var n=1;n<11;n++)if(cites(d,m,n).indexOf(ch)>=0){sr=n;return;}}
  function up(){var p=root.querySelector('.mx-p'),b=(document.getElementById('sn')||{}).offsetHeight||68,r=p.getBoundingClientRect();
    if(r.top<b||r.top>window.innerHeight*.5)(window.siftGo||function(y){window.scrollTo(0,y);})(window.scrollY+r.top-b-16);}
  function foc(q){var e=root.querySelector(q);if(e)e.focus({preventScroll:true});}
  function pick(n,fromText){var L=lang();sr=n;root.querySelector('.lx-s').innerHTML=docs(D[L],M[L]);mark();
    if(fromText&&window.innerWidth<1000){var a=root.querySelector('.lx-s'),r=a.getBoundingClientRect();if(r.bottom>window.innerHeight||r.top<0)a.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'});}}
  root.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var v;
    if((v=b.getAttribute('data-hit'))!==null){if(v==='0'){op=true;ch=0;sr=2;no=false;draw(true);up();foc('[data-ch="0"]');}else{no=true;draw();foc('[data-hit="0"]');}return;}
    if((v=b.getAttribute('data-ch'))!==null){op=true;ch=+v;first();draw(true);up();foc('.mx-s [data-ch="'+v+'"]');return;}
    if(b.hasAttribute('data-next')){ch=(ch+1)%6;first();draw(true);up();foc('[data-next]');return;}
    if(b.hasAttribute('data-back')){op=false;sr=0;asked=[];draw(true);up();return;}
    if((v=b.getAttribute('data-r'))!==null)return pick(+v,true);
    if((v=b.getAttribute('data-n'))!==null){pick(+v);foc('[data-n="'+v+'"]');return;}
    if((v=b.getAttribute('data-ask'))!==null){asked.push(+v);draw();var q=root.querySelector('.lx-c .lx-an:last-child');if(q&&!reduce)q.classList.add('in');foc('[data-ask]');}
  });
  draw();
  /* Stampa: tutte le pagine in A4, una per foglio */
  function buildPrint(){
    var d=D[lang()],old=document.getElementById('dzPrint');if(old)old.remove();
    var logo=document.querySelector('.head .logo'),mark=logo?logo.innerHTML:'';
    var box=document.createElement('div');box.id='dzPrint';box.setAttribute('aria-hidden','true');
    box.innerHTML=d.tabs.map(function(t,i){
      return '<article class="dzp-sheet dz"><header class="dzp-top"><span class="dzp-logo">'+mark+'</span><span class="dzp-meta">'+esc(d.head)+' · '+esc(d.file)+' · '+esc(d.date)+'</span></header>'+
        '<h2 class="dzp-h"><span>0'+(i+1)+'</span>'+esc(t)+'</h2><section class="dz-page">'+page(i,d)+'</section>'+
        '<footer class="dz-foot"><span>'+esc(d.demo)+'</span><span class="dz-pn">'+esc(d.page)+' '+(i+1)+' '+esc(d.of)+' '+d.tabs.length+'</span></footer></article>';
    }).join('');
    document.body.appendChild(box);
  }
  window.__sample=function(){buildPrint();document.documentElement.classList.add('dz-printing');}; /* usata solo per generare i PDF in assets/esempi */
  new MutationObserver(function(){draw();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
