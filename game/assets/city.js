/* העיר שעוברת בחוץ. כל רצועה מתחברת לעצמה בקצוות, כך שהלופ חלק. */
function makeCity(polys,lampPolys){
  let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R(),pick=a=>a[Math.floor(R()*a.length)];
  const make=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
  const COOL=['#7fe9ff','#4fb8ff','#c9f4ff'],WARM=['#ffd9a0','#ffb878','#fff0d0'],NEON=['#ff4fc3','#38f0ff','#ff9b3d','#9a6bff'];
  // ציור שממשיך מהקצה הימני לשמאלי
  const wrap=(g,W,fn)=>{for(const dx of[-W,0,W]){g.save();g.translate(dx,0);fn();g.restore()}};
  // טשטוש שמכבד את החיבור, בלי ctx.filter שחסר בספארי
  const soften=(c,k)=>{const W=c.width,H=c.height,[s,sg]=make(W/k,H/k);sg.imageSmoothingQuality='high';sg.drawImage(c,0,0,W/k,H/k);
    const g=c.getContext('2d');g.clearRect(0,0,W,H);g.imageSmoothingQuality='high';g.drawImage(s,0,0,W,H);return c};
  const glow=(g,x,y,r,col,a=1)=>{const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,col);G.addColorStop(.35,col+'aa');G.addColorStop(1,col+'00');g.globalAlpha=a;g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r);g.globalAlpha=1};
  function tower(g,x,y,w,base,o){
    const B=g.createLinearGradient(x,0,x+w,0);B.addColorStop(0,o.edge);B.addColorStop(.18,o.body);B.addColorStop(1,o.dark);g.fillStyle=B;g.fillRect(x,y,w,base-y);
    const pal=R()<.6?COOL:WARM,cw=o.cell,ch=o.cell*1.5;
    for(let yy=y+ch;yy<base-ch;yy+=ch)for(let xx=x+cw*.7;xx<x+w-cw;xx+=cw)if(R()<o.lit){g.globalAlpha=rr(.45,1);g.fillStyle=R()<.8?pick(pal):pick(WARM);g.fillRect(xx,yy,cw*.6,ch*.55)}
    g.globalAlpha=1;
    if(R()<o.crown){const n=pick([...COOL,...NEON]);g.fillStyle=n;g.fillRect(x+w*.08,y-5,w*.84,7);glow(g,x+w/2,y,w*.75,n,.5)}
    if(R()<.4){g.fillStyle=o.edge;g.fillRect(x+w/2-2,y-46,4,46);glow(g,x+w/2,y-46,16,'#ff5a6e',.9)}
  }
  const W=1024,H=512;

  // רחוק: שמיים וקו רקיע
  const[far,f]=make(W,H);let G=f.createLinearGradient(0,0,0,H);[[0,'#02145c'],[.45,'#0a2f9e'],[.78,'#4a3fb8'],[1,'#8a4a9e']].forEach(s=>G.addColorStop(...s));f.fillStyle=G;f.fillRect(0,0,W,H);
  const farT=[];for(let x=0;x<W-30;){const w=rr(34,80);farT.push([x,rr(270,390),w]);x+=w*rr(.8,1.25)}
  farT.forEach(([x,y,w])=>{const s=seed;wrap(f,W,()=>{seed=s;tower(f,x,y,w,H,{edge:'#3f7df0',body:'#143a9c',dark:'#0d2470',cell:9,lit:.4,crown:.35})})});
  soften(far,6);

  // אמצע: בניינים מוארים ואורות רחוב
  const[mid,m]=make(W,H);
  const midT=[];for(let x=10;x<W-130;){const w=rr(85,150);midT.push([x,rr(130,330),w]);x+=w+rr(60,170)}
  midT.forEach(([x,y,w])=>{const s=seed;wrap(m,W,()=>{seed=s;tower(m,x,y,w,H,{edge:'#2f8dff',body:'#0c2a86',dark:'#071650',cell:19,lit:.6,crown:.7})})});
  for(let i=0;i<46;i++){const x=rr(0,W),y=rr(408,500),r=rr(9,22),c=R()<.75?pick(WARM):pick(NEON);wrap(m,W,()=>glow(m,x,y,r,c,rr(.6,1)))}
  soften(mid,5);

  // קרוב: פנסים, שלטים ועצים. מיקומי הפנסים תואמים ל-LAMP שבשיידר
  const[near,n]=make(W,H);
  const lamp=(u,c)=>wrap(n,W,()=>{const x=u*W;n.fillStyle='#050d33';n.fillRect(x-5,90,10,H);n.fillRect(x-5,88,62,8);n.fillStyle='#fff6e0';n.fillRect(x+26,95,36,8);glow(n,x+44,102,78,c,.95)});
  const sign=(u,c,txt)=>wrap(n,W,()=>{const x=u*W;n.fillStyle='#060c30';n.fillRect(x-42,150,84,H);n.strokeStyle=c;n.lineWidth=7;n.strokeRect(x-36,160,72,190);n.fillStyle=c;n.font='900 44px Arial';n.textAlign='center';[...txt].forEach((ch,i)=>n.fillText(ch,x,212+i*52));glow(n,x,255,120,c,.4)});
  const tree=u=>wrap(n,W,()=>{const x=u*W;n.fillStyle='#04113f';n.fillRect(x-5,350,10,H);for(let i=0;i<9;i++){n.beginPath();n.arc(x+Math.sin(i*2.4)*32,335+Math.cos(i*1.9)*34,26,0,7);n.fill()}});
  tree(.24);tree(.5);tree(.74);tree(.98);
  lamp(.12,'#ffbf70');sign(.37,'#ff4fc3','TLV');lamp(.62,'#ffbf70');sign(.86,'#38f0ff','24H');

  const[mask,k]=make(1400,788);k.fillStyle='#000';k.fillRect(0,0,1400,788);const fill=(p,c)=>{k.beginPath();p.forEach(([x,y],i)=>i?k.lineTo(x,y):k.moveTo(x,y));k.closePath();k.fillStyle=c;k.fill()};
  polys.slice(0,-1).forEach(p=>fill(p,'#f00'));fill(polys.at(-1),'#000');
  // מנורות: ערוץ כחול הוא מספר המנורה (מורחב, כדי שהקצוות לא יתערבבו), ערוץ ירוק הוא הצורה
  k.globalCompositeOperation='lighter';
  lampPolys.forEach((p,i)=>{const[c2,g2]=make(1400,110);g2.beginPath();p.forEach(([x,y],j)=>j?g2.lineTo(x,y):g2.moveTo(x,y));g2.closePath();g2.fillStyle=g2.strokeStyle=`rgb(0,0,${(i+1)*20})`;g2.lineWidth=8;g2.lineJoin='round';g2.fill();g2.stroke();
    g2.globalCompositeOperation='lighter';g2.fillStyle=g2.strokeStyle='rgb(0,255,0)';g2.lineWidth=5;g2.fill();g2.stroke();k.drawImage(c2,0,0)});
  return{far,mid,near,mask};
}
