/* SIFT · il setaccio dell'hero. Ogni punto è un'azienda inventata: passano solo quelle sopra la soglia di affinità.
   Nessuna richiesta di rete, nessun salvataggio. Si ferma fuori schermo; con "riduci movimento" resta un fermo immagine. */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var field=document.getElementById('sieve');if(!field)return;
  var cv=field.querySelector('canvas'),ctx=cv.getContext('2d');
  var T={it:{thr:'soglia di affinità',read:'Aziende lette',pass:'In linea',ill:'Esempio illustrativo',al:'Illustrazione: le aziende passano dal setaccio solo se la loro affinità con il profilo ideale supera la soglia, e sotto diventano una lista ordinata.'},en:{thr:'affinity threshold',read:'Companies read',pass:'Matching',ill:'Illustrative example',al:'Illustration: companies pass the sieve only if their affinity with the ideal profile clears the threshold, and below they become a ranked list.'}};
  function lang(){return (document.documentElement.lang||'en').slice(0,2)==='it'?'it':'en'}
  function labels(){var t=T[lang()];field.setAttribute('aria-label',t.al);field.querySelectorAll('[data-sv]').forEach(function(e){e.textContent=t[e.getAttribute('data-sv')]})}
  var W=0,H=0,dpr=1,P=[],rows=[],read=0,passed=0,mouse={x:-999,y:-999},tight=0,t=0;
  var nRead=field.querySelector('.sv-read'),nPass=field.querySelector('.sv-pass'),running=false,visible=true,MAXR=6;
  var INK='#F7FCFA',DEEP='#5CF2B4',MINT='#5CF2B4',NODE='#5CF2B4';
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
  function init(){P=[];MAXR=H<460?5:6;var n=Math.round(Math.max(160,Math.min(520,W*H/850)));for(var i=0;i<n;i++)P.push(spawn({},false));rows=[];}
  function poke(x,f,w){w=w||3;var i=idx(x);for(var j=-w;j<=w;j++){var q=i+j;if(q>=0&&q<N)vel[q]+=f*(1-Math.abs(j)/(w+1))}}
  function addRow(p){var live=rows.filter(function(r){return!r.dead}),sc=p.a;
    var taken=function(v){return live.some(function(r){return r.score===v})};while(taken(sc)&&sc<95)sc++;while(taken(sc)&&sc>60)sc--;
    var r={score:sc,y:p.y,ty:p.y,w:0,a:0,dead:false,fade:1,fresh:1};rows.push(r);live.push(r);
    if(live.length>MAXR){live.sort(function(a,b){return a.score-b.score});live[0].dead=true}return r}
  function slot(i){var top=SY()+70,h=(H-top-12)/MAXR;return top+i*h+h/2}
  function holdOpen(x){var j=idx(x);for(var q=-5;q<=5;q++){var z=j+q;if(z>=0&&z<N)open[z]=Math.min(1,open[z]+.2*(1-Math.abs(q)/6))}}
  function step(){
    t+=1;var sy=SY(),n=meshN(),th=thr();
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
          if(p.y>sy+22){p.st=2;p.row=addRow(p);rings.push({x:p.ex,y:sy,r:5,a:1});poke(p.ex,-3.2,6)}}
      }else if(p.st===2){var r=p.row,ri=liveS.indexOf(r);
        if(r.dead||ri<0){spawn(p,true);continue}
        var tx=16,ty=slot(ri);p.x+=(tx-p.x)*.09;p.y+=(ty-p.y)*.09;if(Math.abs(p.x-tx)<1.5&&Math.abs(p.y-ty)<1.5){r.a=1;spawn(p,true)}}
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
  function draw(){
    ctx.clearRect(0,0,W,H);var sy=SY(),n=meshN(),th=thr();
    /* punti: il tono dice l'affinità */
    for(var i=0;i<P.length;i++){var p=P[i];if(p.st===2&&p.row&&p.row.a)continue;
      var al=(.18+p.a/100*.6)*(p.st===3?Math.min(1,p.life*1.6):1);var rr=p.st===1?p.r+1.5:p.r;
      if(p.st===1||p.st===2){var gr=18+(p.st===1&&p.hold>0&&p.hold<50?Math.sin(p.hold/50*Math.PI)*8:0);var gl=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,gr);gl.addColorStop(0,'rgba(92,242,180,.65)');gl.addColorStop(1,'rgba(92,242,180,0)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(p.x,p.y,gr,0,6.283);ctx.fill();ctx.fillStyle='#F7FCFA'}
      else ctx.fillStyle='rgba('+Math.round(134-p.a*.4)+','+Math.round(211+p.a*.3)+','+Math.round(186-p.a*.05)+','+al.toFixed(3)+')';
      ctx.beginPath();ctx.arc(p.x,p.y,rr,0,6.283);ctx.fill()}
    /* la trama: due fili che si incrociano; ogni occhio è una maglia, e si apre quando passa un'azienda */
    var A=7+3*(1-tight);
    for(var s=-1;s<=1;s+=2){ctx.beginPath();
      for(i=0;i<N;i++){var x=i/(N-1)*W,ph=Math.sin(x/W*n*Math.PI),y=sy+disp[i]+s*(A*Math.abs(ph)*(1+2.6*open[i]));
        if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)}
      ctx.strokeStyle='rgba(247,252,250,.85)';ctx.lineWidth=1.6;ctx.stroke()}
    for(i=0;i<N;i++){if(open[i]>.05){var xx=i/(N-1)*W,ph2=Math.abs(Math.sin(xx/W*n*Math.PI)),hh=A*ph2*(1+2.6*open[i]);ctx.fillStyle='rgba(92,242,180,'+(open[i]*.5).toFixed(3)+')';ctx.fillRect(xx-W/(N-1)/2,sy+disp[i]-hh,W/(N-1)+.5,hh*2)}}
    /* nodi della trama */
    for(var k=0;k<=n;k++){var xk=W*k/n,yk=sy+disp[idx(xk)];ctx.fillStyle=NODE;ctx.beginPath();ctx.arc(xk,yk,2.4,0,6.283);ctx.fill()}
    rings.forEach(function(g){ctx.strokeStyle='rgba(92,242,180,'+g.a.toFixed(3)+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(g.x,g.y,g.r*1.6,g.r*.7,0,0,6.283);ctx.stroke()});
    /* etichetta della soglia */
    ctx.font='500 12px Inter,system-ui,sans-serif';var lb=T[lang()].thr+' '+th,lw=ctx.measureText(lb).width;ctx.fillStyle='rgba(10,81,67,.92)';ctx.fillRect(W-lw-12,sy-46,lw+12,24);ctx.fillStyle='#C7F1E0';ctx.textAlign='right';ctx.fillText(lb,W-4,sy-30);
    /* la lista, in ordine di affinità */
    ctx.strokeStyle='rgba(134,211,186,.2)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,sy+44);ctx.lineTo(W,sy+44);ctx.stroke();
    rows.forEach(function(r){if(!r.a)return;var y=r.y,al=Math.max(0,r.fade);ctx.globalAlpha=al;
      if(r.fresh>.05){ctx.fillStyle='rgba(92,242,180,'+(r.fresh*.18).toFixed(3)+')';ctx.fillRect(0,y-14,W,28)}
      ctx.fillStyle=DEEP;ctx.beginPath();ctx.arc(16,y,4,0,6.283);ctx.fill();
      var bw=W-110;ctx.fillStyle='rgba(134,211,186,.18)';ctx.fillRect(34,y-2,bw,4);ctx.fillStyle=MINT;ctx.fillRect(34,y-2,bw*Math.max(0,r.w),4);var tx2=34+bw*(th-40)/60;ctx.fillStyle=INK;ctx.fillRect(tx2-.5,y-6,1.5,12);
      ctx.fillStyle=INK;ctx.font='600 16px Sora,system-ui,sans-serif';ctx.textAlign='right';ctx.fillText(String(r.score),W-4,y+6);ctx.globalAlpha=1});
  }
  function loop(){if(!visible||document.hidden){running=false;return}step();draw();requestAnimationFrame(loop)}
  function start(){if(reduce||running)return;running=true;requestAnimationFrame(loop)}
  field.addEventListener('pointermove',function(e){var r=field.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
  field.addEventListener('pointerleave',function(){mouse.x=mouse.y=-999});
  addEventListener('scroll',function(){var r=field.getBoundingClientRect();tight=Math.max(0,Math.min(1,(innerHeight*.15-r.top)/(r.height*.6)))},{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible)start()}).observe(field);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)start()});
  new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});labels();
  var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){var w=W;size();if(Math.abs(W-w)>40)init();if(reduce)still()},150)});
  size();init();
  function still(){init();for(var z=0;z<3000;z++)step();rows.forEach(function(r){r.a=1;r.w=(r.score-40)/60;r.y=r.ty});draw()}
  if(reduce)still();else{for(var w0=0;w0<700;w0++)step();rows.forEach(function(r){r.y=r.ty});start()}
})();
