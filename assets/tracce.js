/* SIFT · trame di sfondo (23/12/2026). punti: il simbolo che si mette a fuoco (home); righe: le aziende che si stringono in lista (ARGUS);
   anelli: un'azienda sempre più da vicino (LYNX); onde: chiusura. Un solo dettaglio per volta nel colore del prodotto.
   Nessuna richiesta di rete. Con "riduci movimento" resta un fermo immagine. */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var OR='#FF7A2F',LI='#D4FF3A',VE='#0A5143',ME='#6FEBBD';
  function rnd(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);}
  function ease(t){return t<0?0:t>1?1:1-Math.pow(1-t,3);}
  function seg(px,py,ax,ay,bx,by){var dx=bx-ax,dy=by-ay,t=((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy);t=t<0?0:t>1?1:t;return Math.hypot(px-ax-dx*t,py-ay-dy*t);}
  /* distanza dal simbolo SIFT (stesse misure del marchio: cerchio 50.8, due angoli) */
  function sym(x,y){return Math.min(Math.abs(Math.hypot(x,y)-50.8),seg(x,y,-41.5,-54,-70.5,0),seg(x,y,-70.5,0,-41.5,54),seg(x,y,41.5,-54,70.5,0),seg(x,y,70.5,0,41.5,54));}

  var D={
    punti:function(c,w,h,t){var m=w<761,s=m?9:Math.max(10,Math.min(14,w/118)),R=m?Math.min(w*.42,h*.175):Math.min(w*.235,h*.4),cx=m?w*.5:w-R*1.38-Math.max(0,(w-1240)/5),cy=m?h*.2:h*.43,k=R/62,f=ease(t/2.2),i=0;
      for(var y=s/2;y<h;y+=s)for(var x=s/2;x<w;x+=s){i++;var r=rnd(i),d=sym((x-cx)/k,(y-cy)/k),far=Math.hypot(x-cx,y-cy)/(R*2.1);
        if(d<3.4){var a=ease((t-r*1.1)/1.2),tw=.86+.14*Math.sin(t*1.1+r*40);var qt=m?1:Math.max(ease((x-w*.68)/(w*.08)),ease((h*.5-y)/(h*.1)));c.globalAlpha=(.16+.84*a)*tw*(.13+.87*qt);c.fillStyle=ME;var q=s*(.12+.2*a);c.beginPath();c.arc(x+(1-f)*(r-.5)*26,y+(1-f)*(rnd(i+9)-.5)*26,q,0,7);c.fill();}
        else if(far<1){c.globalAlpha=(1-far)*(.13+.1*Math.sin(t*.7+r*30));if(c.globalAlpha>.02){c.fillStyle='#9FE8CD';c.beginPath();c.arc(x,y,s*.1,0,7);c.fill();}}}
      /* due aziende accese: una ARGUS, una LYNX */
      [[.12,-.3,OR],[-.24,.2,LI]].forEach(function(p,j){var a=ease((t-2-j*.35)/.7),x=Math.round((cx+p[0]*R-s/2)/s)*s+s/2,y=Math.round((cy+p[1]*R-s/2)/s)*s+s/2;if(!a)return;c.fillStyle=p[2];c.globalAlpha=a;c.beginPath();c.arc(x,y,s*.42,0,7);c.fill();c.globalAlpha=a*.22*(1+.35*Math.sin(t*2+j));c.beginPath();c.arc(x,y,s*1.05,0,7);c.fill();});},
    righe:function(c,w,h,t){var m=w<761,g=m?7:9,n=Math.floor(h/g),x0=m?w*.3:w*.5,hit=Math.round(n*.62),f=ease(t/1.8);
      for(var i=0;i<n;i++){var y=i*g+4,p=i/n,len=(w-x0)*(1.05-Math.pow(p,.8)*.8),a=.62-.42*p,x=w-len*f,on=i===hit,e=w,j=i*50;
        if(p>.93)break;c.lineWidth=on?3.5:1+rnd(i)*1.4;c.strokeStyle=on?OR:VE;
        x+=on?0:Math.sin(t*.25+i*.5)*9;
        while(x<e){j++;var l=on?e-x:12+rnd(j)*78,gap=3+rnd(j+.5)*9;c.globalAlpha=on?ease((t-1.3)/.8):a*(.3+.7*rnd(j+.2));c.beginPath();c.moveTo(x,y);c.lineTo(Math.min(e,x+l),y);c.stroke();x+=l+gap;}}},
    anelli:function(c,w,h,t){var m=w<761,cx=m?w*.7:w*.79,cy=m?h*.42:h*.48,R=m?w*.6:Math.min(w*.29,h*.72),N=m?13:19,f=ease(t/1.9);
      c.lineCap='butt';for(var i=0;i<N;i++){var r=R*(i+1)/N*(.55+.45*f),ry=r*.52,o=rnd(i)*6.28+t*(i%2?.035:-.028),k=0,j=i*20;
        while(k<6.28){j++;var l=.35+rnd(j)*1.5,on=i>2&&rnd(j+.7)>.9;c.globalAlpha=f*(on?.95:.2+.32*rnd(j+.3));c.strokeStyle=on?VE:'#5F9C89';c.lineWidth=on?2.4:1.2;c.beginPath();c.ellipse(cx,cy,r,ry,-.09,o+k,o+Math.min(6.2,k+l));c.stroke();k+=l+.05+rnd(j+.1)*.1;}}
      var a=ease((t-1.2)/.9);c.globalAlpha=a;c.fillStyle=VE;c.beginPath();c.arc(cx,cy,m?9:13,0,7);c.fill();c.fillStyle=LI;c.beginPath();c.arc(cx,cy,m?5:7.5,0,7);c.fill();},
    onde:function(c,w,h,t){var s=w<761?13:17,rows=17,base=h*.6;c.fillStyle=ME;
      for(var r=0;r<rows;r++){var d=r/rows,y0=base+Math.pow(d,1.5)*h*.42;for(var x=-(r%2)*s/2;x<w;x+=s){var z=Math.sin(x*.006+t*.35+r*.24)*Math.cos(x*.0021-t*.16+r*.12);c.globalAlpha=(.07+.3*d)*(.55+.45*z);if(c.globalAlpha>.02){c.beginPath();c.arc(x,y0+z*20*(1.25-d),.9+d*1.1,0,7);c.fill();}}}}
  };
  document.querySelectorAll('canvas.tr').forEach(function(cv){var f=D[cv.getAttribute('data-tr')],c=cv.getContext&&cv.getContext('2d');if(!f||!c)return;
    var w,h,see=false,t0=0,last=0,run=false;
    function size(){var r=cv.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);w=r.width;h=r.height;if(!w)return;cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0);if(reduce||!see)paint(reduce?60:0);}
    function paint(t){c.clearRect(0,0,w,h);f(c,w,h,t);c.globalAlpha=1;}
    function loop(n){if(!see||document.hidden){run=false;return;}if(!t0)t0=n;if(n-last>32&&w){last=n;paint((n-t0)/1000);}requestAnimationFrame(loop);}
    function start(){if(!reduce&&see&&!run){run=true;requestAnimationFrame(loop);}}
    size();window.addEventListener('resize',size);document.addEventListener('visibilitychange',start);
    if(reduce||!('IntersectionObserver' in window)){paint(60);return;}
    new IntersectionObserver(function(es){see=es[es.length-1].isIntersecting;start();},{rootMargin:'60px'}).observe(cv);
  });
})();
