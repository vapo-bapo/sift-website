/* SIFT · il setaccio dell'hero. Ogni punto è un'azienda inventata: passano solo quelle sopra la soglia di affinità.
   Nessuna richiesta di rete, nessun salvataggio. Si ferma fuori schermo; con "riduci movimento" resta un fermo immagine. */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var field=document.getElementById('sieve');if(!field)return;
  var cv=field.querySelector('canvas'),ctx=cv.getContext('2d');
  var T={it:{co:'Azienda',af:'Affinità',thr:'soglia di affinità',read:'Aziende lette',pass:'In linea',ill:'Esempio illustrativo',al:'Illustrazione: le aziende passano dal setaccio solo se la loro affinità con il profilo ideale supera la soglia, e sotto diventano una lista ordinata.'},en:{co:'Company',af:'Affinity',thr:'affinity threshold',read:'Companies read',pass:'Matching',ill:'Illustrative example',al:'Illustration: companies pass the sieve only if their affinity with the ideal profile clears the threshold, and below they become a ranked list.'}};
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en'}
  function labels(){var t=T[lang()];field.setAttribute('aria-label',t.al);field.querySelectorAll('[data-sv]').forEach(function(e){e.textContent=t[e.getAttribute('data-sv')]})}
  var W=0,H=0,dpr=1,P=[],rows=[],read=0,passed=0,mouse={x:-999,y:-999},tight=0,tg=0,t=0;
  var nRead=field.querySelector('.sv-read'),nPass=field.querySelector('.sv-pass'),running=false,visible=true,MAXR=6;
  var INK='#0B2A23',DEEP='#0A5143',GREEN='#0F7A64',MINT='#6FEBBD',DIM='#3F5A52';
  var NA=['Nord','Val','Aure','Ferro','Tecno','Euga','Lessi','Piave','Brenta','Dolo','Adria','Berico','Sile','Monte','Colli','Astico'],NB=['via','mora','vex','tek','nova','line','mec','lux','ra','sis'];
  function nm(){return NA[Math.floor(Math.random()*NA.length)]+NB[Math.floor(Math.random()*NB.length)]}
  /* la trama: una corda elastica campionata, due fili che si incrociano e formano le maglie */
  var N=160,disp=new Float32Array(N),vel=new Float32Array(N),open=new Float32Array(N),rings=[];
  function size(){var r=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
  function SY(){return H*.46}
  function thr(){return Math.round(60+15*tight)}
  function meshN(){return Math.round(11-5*tight)}            /* quante maglie: meno con la soglia alta */
  function eyeX(k,n){return W*(k+.5)/n}
  function idx(x){return Math.max(0,Math.min(N-1,Math.round(x/W*(N-1))))}
  function rnd(){return Math.random()}
  function aff(){return Math.round(rnd()<.04?60+rnd()*35:5+rnd()*53)} /* quasi tutte basse, poche alte */
  function spawn(p,top){p.x=rnd()*W;p.y=top?-rnd()*H*.35:rnd()*SY()*.7;p.wait=0;p.vx=(rnd()-.5)*.25;p.base=.22+rnd()*.3;p.vy=p.base;
    p.a=aff();p.r=1.1+p.a/100*1.8;p.st=0;p.k=rnd()*1000;p.rej=0;p.hold=0;return p}
  function init(){P=[];MAXR=H<370?5:6;var n=Math.round(Math.max(70,Math.min(190,W*H/2200)));for(var i=0;i<n;i++)P.push(spawn({},false));rows=[];}
  function poke(x,f,w){w=w||3;var i=idx(x);for(var j=-w;j<=w;j++){var q=i+j;if(q>=0&&q<N)vel[q]+=f*(1-Math.abs(j)/(w+1))}}
  function addRow(p){var live=rows.filter(function(r){return!r.dead}),sc=p.a;
    var taken=function(v){return live.some(function(r){return r.score===v})};while(taken(sc)&&sc<95)sc++;while(taken(sc)&&sc>60)sc--;
    var r={score:sc,y:p.y,ty:p.y,w:0,a:0,dead:false,fade:1,fresh:1,n:nm()};rows.push(r);live.push(r);
    if(live.length>MAXR){live[0].dead=true}return r} /* esce la più vecchia: la lista si rinnova e la soglia che sale ha qualcosa da scartare */
  function slot(i){var top=SY()+66,h=(H-top-4)/MAXR;return top+i*h+h/2}
  function holdOpen(x){var j=idx(x);for(var q=-5;q<=5;q++){var z=j+q;if(z>=0&&z<N)open[z]=Math.min(1,open[z]+.2*(1-Math.abs(q)/6))}}
  function step(){
    t+=1;tight+=(tg-tight)*.06;var sy=SY(),n=meshN(),th=thr();
    /* onda sulla trama */
    for(var i=0;i<N;i++){var l=i?disp[i-1]:0,r=i<N-1?disp[i+1]:0;vel[i]+=(l+r-2*disp[i])*.3-disp[i]*.02;vel[i]*=.95;open[i]*=.9}
    for(i=0;i<N;i++)disp[i]+=vel[i];
    if(mouse.y>sy-60&&mouse.y<sy+60&&mouse.x>0)poke(mouse.x,(mouse.y-sy)*.006);
    var busy=0;for(var b0=0;b0<P.length;b0++)if(P[b0].st===1)busy++;
    var liveS=rows.filter(function(z){return!z.dead}).sort(function(a,b){return b.score-a.score});
    for(i=0;i<P.length;i++){var p=P[i];p.k+=.01;
      if(p.st===0){ /* cade piano; dopo un rimbalzo torna alla sua velocità */
        p.vx+=Math.sin(p.k*1.3+i)*.004;if(Math.abs(p.vx)>.3)p.vx*=.97;
        if(p.vy<p.base)p.vy=Math.min(p.base,p.vy+.07);
        p.x+=p.vx;p.y+=p.vy;
        var dx=p.x-mouse.x,dy=p.y-mouse.y,d2=dx*dx+dy*dy;
        if(d2<7000&&d2>1&&p.y<sy-10){var f=(7000-d2)/7000*1.8,d=Math.sqrt(d2);p.x+=dx/d*f;p.y+=dy/d*f*.6}
        if(p.x<0)p.x+=W;if(p.x>W)p.x-=W;
        var ly=sy+disp[idx(p.x)];
        if(p.vy>0&&p.y>=ly-5){
          if(!p.rej)read++;
          if(p.a>=th&&busy<2){busy++;var k=Math.round(p.x/W*n-.5);k=Math.max(0,Math.min(n-1,k));p.ex=eyeX(k,n);p.st=1;p.hold=0;passed++;poke(p.x,.5)}
          else if(p.a>=th){p.st=3;p.y=ly-5;p.life=1;p.wait=1}
          else if(p.rej>=3){p.st=3;p.life=.5;p.y=ly-5}
          else{p.st=3;p.y=ly-5;p.life=1;poke(p.x,.7)}}
      }else if(p.st===1){ /* si centra nella maglia, la maglia resta aperta finché non è passata */
        var cy=sy+disp[idx(p.ex)];holdOpen(p.ex);
        if(p.hold<50){p.x+=(p.ex-p.x)*.16;p.y+=(cy-p.y)*.16;if(Math.abs(p.x-p.ex)<1&&Math.abs(p.y-cy)<1)p.hold++}
        else{p.x=p.ex;p.vy=(p.vy>0?p.vy:0)+.09;p.y+=p.vy;
          if(p.y>sy+22){p.st=2;p.row=addRow(p);poke(p.ex,-3.2,6)}}
      }else if(p.st===2){var r=p.row,ri=liveS.indexOf(r);
        if(r.dead||ri<0){spawn(p,true);continue}
        var tx=30,ty=slot(ri);p.x+=(tx-p.x)*.09;p.y+=(ty-p.y)*.09;if(Math.abs(p.x-tx)<1.5&&Math.abs(p.y-ty)<1.5){r.a=1;spawn(p,true)}}
      else if(p.st===3){ /* appoggiata sulla trama: se la trama si agita, la spara via */
        var q2=idx(p.x),v=vel[q2];p.y=sy+disp[q2]-5;
        if(p.wait&&p.a<th)p.wait=0;
        if(p.wait){if(busy<2&&p.a>=th){busy++;p.wait=0;var k2=Math.round(p.x/W*n-.5);k2=Math.max(0,Math.min(n-1,k2));p.ex=eyeX(k2,n);p.st=1;p.hold=0;passed++}continue}
        p.life-=.006;
        if(Math.abs(v)>.28&&p.life>.15){p.st=0;p.rej++;p.vy=-(1.6+Math.abs(v)*3.2+rnd()*1.4);p.vx=(rnd()-.5)*2.6}
        else if(p.life<=0)spawn(p,true)}
    }
    var live=rows.filter(function(r){return!r.dead}).sort(function(a,b){return b.score-a.score});
    live.forEach(function(r,i){r.ty=slot(i)});
    rows.forEach(function(r){r.y+=(r.ty-r.y)*.1;r.fresh*=.97;if(r.dead){r.fade-=.07;r.ty=r.y}else r.w+=((r.score-40)/60-r.w)*.06});
    rows=rows.filter(function(r){return r.fade>0});
    rings.forEach(function(g){g.r+=1.2;g.a-=.022});rings=rings.filter(function(g){return g.a>0});
    var loc=lang()==='it'?'it-IT':'en-GB';nRead.textContent=read.toLocaleString(loc);nPass.textContent=passed.toLocaleString(loc);
  }
  function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
  /* un'azienda in linea diventa un cartellino con il suo punteggio, come nei report */
  function slip(x,y,a){var w=40,h=20;rr(x-w/2,y-h/2,w,h,4);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle=DEEP;ctx.stroke();
    ctx.fillStyle=GREEN;rr(x-w/2,y-h/2,5,h,2);ctx.fill();ctx.fillStyle=DEEP;ctx.font='600 11.5px Sora,system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(a,x+3,y+.5);ctx.textBaseline='alphabetic'}
  function draw(){
    ctx.clearRect(0,0,W,H);var sy=SY(),n=meshN(),th=thr();
    /* le aziende lette: punti piatti, più scuri quando l'affinità sale */
    for(var i=0;i<P.length;i++){var p=P[i];if(p.st===2&&p.row&&p.row.a)continue;if(p.st===1||p.st===2)continue;
      var al=(.14+p.a/100*.5)*(p.st===3?Math.min(1,p.life*1.6):1);
      ctx.fillStyle='rgba(10,81,67,'+al.toFixed(3)+')';ctx.beginPath();ctx.arc(p.x,p.y,p.r+.4,0,6.283);ctx.fill()}
    /* la trama: due fili verde scuro che si incrociano; la maglia si apre quando passa un'azienda */
    var A=7+3*(1-tight);
    for(i=0;i<N;i++){if(open[i]>.05){var xx=i/(N-1)*W,ph2=Math.abs(Math.sin(xx/W*n*Math.PI)),hh=A*ph2*(1+2.6*open[i]);ctx.fillStyle='rgba(111,235,189,'+(open[i]*.55).toFixed(3)+')';ctx.fillRect(xx-W/(N-1)/2,sy+disp[i]-hh,W/(N-1)+.5,hh*2)}}
    for(var s=-1;s<=1;s+=2){ctx.beginPath();
      for(i=0;i<N;i++){var x=i/(N-1)*W,ph=Math.sin(x/W*n*Math.PI),y=sy+disp[i]+s*(A*Math.abs(ph)*(1+2.6*open[i]));
        if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
      ctx.strokeStyle=DEEP;ctx.lineWidth=1.8;ctx.stroke()}
    for(var k=0;k<=n;k++){var xk=W*k/n,yk=sy+disp[idx(xk)];ctx.fillStyle=MINT;ctx.strokeStyle=DEEP;ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(xk,yk,3,0,6.283);ctx.fill();ctx.stroke()}
    /* le aziende che passano, come cartellini */
    for(i=0;i<P.length;i++){p=P[i];if(p.st===1||(p.st===2&&!(p.row&&p.row.a)))slip(p.x,p.y,p.a)}
    /* etichetta della soglia */
    ctx.font='600 12px Sora,system-ui,sans-serif';var lb=T[lang()].thr+' '+th,lw=ctx.measureText(lb).width+20;rr(W-lw,sy-46,lw,24,12);ctx.fillStyle=DEEP;ctx.fill();ctx.fillStyle=MINT;ctx.textAlign='center';ctx.fillText(lb,W-lw/2,sy-30);
    /* la lista, in ordine di affinità, come le righe di un report. La tacca della soglia scorre con la pagina:
       le aziende che restano sotto diventano grigie e barrate, fuori dalla lista */
    ctx.strokeStyle=DEEP;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,sy+40);ctx.lineTo(W,sy+40);ctx.stroke();
    var nx=10,bx=Math.max(120,W*.42),bw=W-bx-44,thx=bx+bw*(th-40)/60,hy=sy+56,L=T[lang()];
    ctx.font='500 11px Inter,system-ui,sans-serif';ctx.fillStyle=DIM;ctx.textAlign='left';ctx.fillText(L.co,nx,hy+4);ctx.textAlign='right';ctx.fillText(L.af,W-4,hy+4);
    var pl=String(th),pw=ctx.measureText(pl).width+14;rr(thx-pw/2,hy-8,pw,16,8);ctx.fillStyle=DEEP;ctx.fill();ctx.fillStyle=MINT;ctx.font='600 10.5px Sora,system-ui,sans-serif';ctx.textAlign='center';ctx.fillText(pl,thx,hy+3.5);
    var last=-1;rows.forEach(function(r){if(r.a&&!r.dead)last=Math.max(last,r.y)});
    if(last>0){ctx.strokeStyle='rgba(10,81,67,.35)';ctx.setLineDash([2,3]);ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(thx,hy+9);ctx.lineTo(thx,last+8);ctx.stroke();ctx.setLineDash([])}
    rows.forEach(function(r){if(!r.a)return;var y=r.y,al=Math.max(0,r.fade),out=r.score<th;ctx.globalAlpha=al*(out?.45:1);
      if(r.fresh>.05&&!out){ctx.fillStyle='rgba(111,235,189,'+(r.fresh*.3).toFixed(3)+')';ctx.fillRect(0,y-14,W,28)}
      ctx.fillStyle=out?DIM:INK;ctx.font='600 13px Inter,system-ui,sans-serif';ctx.textAlign='left';ctx.fillText(r.n,nx,y+4.5);
      if(out){var nw=ctx.measureText(r.n).width;ctx.fillRect(nx,y,nw,1.3)}
      ctx.fillStyle='#E3F0EA';ctx.fillRect(bx,y-2,bw,5);ctx.fillStyle=out?'#9DB5AC':GREEN;ctx.fillRect(bx,y-2,bw*Math.max(0,r.w),5);ctx.fillStyle=INK;ctx.fillRect(thx-.75,y-6,1.5,13);
      ctx.fillStyle=out?DIM:GREEN;ctx.font='600 15px Sora,system-ui,sans-serif';ctx.textAlign='right';ctx.fillText(String(r.score),W-4,y+5.5);ctx.globalAlpha=1});
  }
  function loop(){if(!visible||document.hidden){running=false;return}step();draw();requestAnimationFrame(loop)}
  function start(){if(reduce||running)return;running=true;requestAnimationFrame(loop)}
  field.addEventListener('pointermove',function(e){var r=field.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
  field.addEventListener('pointerleave',function(){mouse.x=mouse.y=-999});
  addEventListener('scroll',function(){var r=field.getBoundingClientRect();tg=Math.max(0,Math.min(1,(innerHeight*.15-r.top)/(r.height*.6)));if(reduce){tight=tg;draw()}},{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)start()}).observe(field);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)start()});
  new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});labels();
  var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){var w=W;size();if(Math.abs(W-w)>40)init();if(reduce)still()},150)});
  size();init();
  function still(){init();for(var z=0;z<3000;z++)step();seed();rows.forEach(function(r){r.a=1;r.w=(r.score-40)/60;r.y=r.ty});draw()}
  /* la lista parte già con qualche riga, così anche sugli schermi piccoli non resta vuota */
  function seed(){var live=rows.filter(function(r){return!r.dead}).length;while(live<MAXR-1){var r=addRow({a:62+Math.round(rnd()*32),y:SY()+80});r.a=1;r.fresh=0;r.w=(r.score-40)/60;live++}
    rows.filter(function(r){return!r.dead}).sort(function(a,b){return b.score-a.score}).forEach(function(r,i){r.ty=r.y=slot(i)})}
  if(reduce)still();else{for(var w0=0;w0<700;w0++)step();seed();rows.forEach(function(r){r.y=r.ty});start()}
})();
