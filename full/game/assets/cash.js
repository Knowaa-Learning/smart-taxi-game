/* אנימציית הזכייה: התפוצצות מהתשובה, שטרות מתהפכים ומטבעות, ואז זרם שנכנס לקופה.
   cashBurst({stage,x,y,tx,ty,sum,onHit,onEnd}) מחזיר פונקציית עצירה. קואורדינטות של 1920×1080. */
window.cashBurst=(()=>{
  const TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a),cache={};
  const paint=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
  const note=(sum,back)=>paint(300,150,(g,w,h)=>{
    const l=g.createLinearGradient(0,0,w,h);(back?['#7fdcc4','#4fb6a2','#2f8f88']:['#c9ffee','#7fe6cb','#43b79f']).forEach((c,i)=>l.addColorStop(i/2,c));
    g.fillStyle=l;g.fillRect(0,0,w,h);
    g.strokeStyle=back?'#d8fff455':'#0f5a5a40';g.lineWidth=1.5;   // קווי גיליוש כמו בשטר אמיתי
    for(let i=0;i<14;i++){g.beginPath();for(let x=0;x<=w;x+=6)g.lineTo(x,h/2+Math.sin(x/26+i*.45)*(12+i*4));g.stroke()}
    g.strokeStyle=back?'#b9ffeaaa':'#ffffffd0';g.lineWidth=5;g.strokeRect(9,9,w-18,h-18);
    g.fillStyle=back?'#e4fff8':'#0d2a4c';g.textAlign='center';g.textBaseline='middle';
    g.beginPath();g.arc(w/2,h/2,46,0,TAU);g.globalAlpha=back?.2:.14;g.fill();g.globalAlpha=1;
    g.font='900 '+(back?70:62)+'px Ploni,Arial';g.fillText(back?'₪':sum,w/2,h/2-3);
    g.font='900 28px Ploni,Arial';g.fillText('₪',34,34);g.fillText('₪',w-34,h-36)});
  const coin=()=>paint(96,96,(g,w)=>{const c=w/2,l=g.createLinearGradient(12,8,84,90);['#fff6c4','#ffd34d','#e89a12'].forEach((k,i)=>l.addColorStop(i/2,k));
    g.fillStyle=l;g.beginPath();g.arc(c,c,46,0,TAU);g.fill();g.strokeStyle='#b8700a';g.lineWidth=3;g.beginPath();g.arc(c,c,36,0,TAU);g.stroke();
    g.fillStyle='#9a5a06';g.font='900 46px Ploni,Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('₪',c,c-2)});
  const glow=rgb=>paint(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,`rgba(${rgb},1)`);r.addColorStop(.25,`rgba(${rgb},.55)`);r.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=r;g.fillRect(0,0,64,64)});

  return function({stage,x,y,tx,ty,sum,onHit,onEnd}){
    const front=cache[sum]||(cache[sum]=note(sum)),back=cache.back||(cache.back=note(sum,true)),gold=cache.coin||(cache.coin=coin()),
      mint=cache.mint||(cache.mint=glow('150,255,225')),warm=cache.warm||(cache.warm=glow('255,214,110'));
    const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;cv.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:5';stage.append(cv);
    const g=cv.getContext('2d'),items=[],dust=[];
    const N=24,C=16;
    for(let i=0;i<N+C;i++){const bill=i<N,a=R(-Math.PI*.93,-Math.PI*.07),v=bill?R(700,1500):R(800,1700);
      items.push({bill,x:x+R(-150,150),y:y+R(-20,20),vx:Math.cos(a)*v*1.15,vy:Math.sin(a)*v,z:R(0,TAU),vz:R(-2.2,2.2),f:R(0,TAU),vf:R(4,9)*(Math.random()<.5?-1:1),
        s:bill?R(.42,.72):R(.42,.66),curl:R(5,13),ph:R(0,TAU),from:R(0,.12),go:.95+i/(N+C)*.95+R(0,.08),dur:R(.62,.78)})}
    items.sort((a,b)=>a.s-b.s);
    const spark=(px,py,n,sp,img,life)=>{for(let i=0;i<n;i++){const a=R(0,TAU),v=R(.2,1)*sp;dust.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,life:R(.5,1)*life,r:R(8,26),img})}};
    spark(x,y,46,1100,mint,.9);spark(x,y,26,800,warm,1);
    let t0=0,last=0,hits=0,raf,done=false;
    const stop=()=>{if(done)return;done=true;cancelAnimationFrame(raf);cv.remove()};
    function drawBill(p,k){   // השטר מצויר ברצועות, כדי שיתעקל כמו נייר
      const c=Math.cos(p.f),img=c>0?front:back,W=300*k,H=150*k*Math.max(.06,Math.abs(c)),n=16,sw=300/n;
      g.save();g.translate(p.x,p.y);g.rotate(p.z);
      const off=i=>Math.sin(i/n*Math.PI*1.25+p.ph+p.f*.5)*p.curl*k*1.5,w=W/n;
      for(let i=0;i<n;i++){const a=off(i),b=off(i+1),sh=Math.cos((i+.5)/n*Math.PI*1.25+p.ph+p.f*.5)*.16+(1-Math.abs(c))*.12;
        g.save();g.transform(1,(b-a)/w,0,1,-W/2+i*w,a);   // כל רצועה נטויה לפי השיפוע, כך שהשוליים חלקים
        g.drawImage(img,i*sw,0,sw,150,0,-H/2,w+.6,H);g.fillStyle=sh>0?`rgba(4,40,60,${sh})`:`rgba(255,255,255,${-sh*1.6})`;g.fillRect(0,-H/2,w,H);g.restore()}
      g.restore()}
    function drawCoin(p,k){const c=Math.cos(p.f),w=96*k*Math.max(.1,Math.abs(c)),h=96*k,e=7*k*Math.sin(p.f);
      g.save();g.translate(p.x,p.y);g.rotate(p.z*.3);g.fillStyle='#a8650a';g.beginPath();g.ellipse(e,0,w/2,h/2,0,0,TAU);g.fill();g.drawImage(gold,-w/2,-h/2,w,h);
      if(Math.abs(c)>.96){g.globalCompositeOperation='lighter';g.globalAlpha=.7;g.drawImage(warm,-h*.8,-h*.8,h*1.6,h*1.6)}g.restore()}
    function frame(ms){
      if(done)return;if(!t0)t0=last=ms;const t=(ms-t0)/1000,dt=Math.min(.04,(ms-last)/1000);last=ms;g.clearRect(0,0,1920,1080);
      if(t<.55){const u=t/.55,q=1-Math.pow(1-u,3);g.globalCompositeOperation='lighter';g.globalAlpha=1-u;const r=180+620*q;g.drawImage(mint,x-r,y-r*.55,r*2,r*1.1);
        g.strokeStyle='#c9fff0';g.lineWidth=14*(1-u);g.beginPath();g.ellipse(x,y,120+760*q,60+380*q,0,0,TAU);g.stroke();g.globalAlpha=1;g.globalCompositeOperation='source-over'}
      let left=0;
      for(const p of items){if(p.end)continue;left++;if(t<p.from)continue;let k=p.s*Math.min(1,(t-p.from)/.16);p.f+=p.vf*dt;p.z+=p.vz*dt;
        if(t<p.go){const drag=Math.exp(-dt*(p.bill?2.9:2));p.vx*=drag;p.vy=p.vy*drag+(p.bill?430:1150)*dt;   // נייר מרחף, מטבע נופל
          p.x+=p.vx*dt+(p.bill?Math.sin(t*5+p.ph)*70*dt:0);p.y+=p.vy*dt;p.x=Math.min(1840,Math.max(80,p.x));p.y=Math.max(60,p.y)}
        else{if(!p.a)p.a={x:p.x,y:p.y,cx:p.x+p.vx*.25+R(-60,60),cy:p.y-R(120,260),dx:R(520,760),dy:R(-40,40)};
          const u=Math.min(1,(t-p.go)/p.dur),e=u*u*(1.6-.6*u),i=1-e,A=p.a;   // עקומה לקופה, מעל בועת הנהג
          p.x=i*i*i*A.x+3*i*i*e*A.cx+3*i*e*e*A.dx+e*e*e*tx;p.y=i*i*i*A.y+3*i*i*e*A.cy+3*i*e*e*A.dy+e*e*e*ty;k*=1-.68*e;
          if(Math.random()<dt*34)dust.push({x:p.x,y:p.y,vx:R(-30,30),vy:R(-10,60),t:0,life:.45,r:R(6,14),img:p.bill?mint:warm});
          if(u>=1){p.end=true;hits++;spark(tx+R(-60,60),ty,5,330,p.bill?mint:warm,.5);onHit(hits/items.length);continue}}
        (p.bill?drawBill:drawCoin)(p,k)}
      g.globalCompositeOperation='lighter';
      for(let i=dust.length;i--;){const d=dust[i];d.t+=dt;if(d.t>=d.life){dust.splice(i,1);continue}const f=Math.exp(-dt*3);d.vx*=f;d.vy=d.vy*f+120*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;const a=1-d.t/d.life,r=d.r*(.5+a*.5);g.globalAlpha=a;g.drawImage(d.img,d.x-r,d.y-r,r*2,r*2)}
      g.globalAlpha=1;g.globalCompositeOperation='source-over';
      if(left||dust.length)raf=requestAnimationFrame(frame);else{stop();onEnd&&onEnd()}}
    raf=requestAnimationFrame(frame);return stop};
})();
