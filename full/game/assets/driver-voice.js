/* הנהג מדבר: קול לכל שורה, שפתיים שזזות לפי התזמון, הבעות ותנועות ראש, והמוזיקה נחלשת בזמן שהוא מדבר.
   הפנים מצוירות לתוך תמונת המונית עצמה, ולכן הן זזות יחד עם הראש והנשימה.
   בלי קול (חסום או עוד לא נטען) המשחק ממשיך בזמנים הרגילים. */
(()=>{
const bus=window.sfxBus;window.voiceLeft=()=>0;if(!bus||!window.DRIVER_LINES)return;
const {ctx,master}=bus;
const X=100,Y=125,W=190,H=245;                    // אזור הפנים בתמונת המונית
const bufs={},envs={},byText=new Map();
const load=async id=>{const set=DRIVER_LINES[id];if(!set)return;await Promise.all(Object.keys(set).map(key=>{const L=set[key];
  return fetch('assets/voice/'+L.file).then(r=>r.arrayBuffer()).then(a=>ctx.decodeAudioData(a)).then(b=>{envs[L.file]=loud(b);bufs[L.file]=b}).catch(()=>{})}))};
for(const id of ORDER)for(const key in DRIVER_LINES[id]||{})if(!byText.has(QUESTIONS[id][key]))byText.set(QUESTIONS[id][key],Object.assign(DRIVER_LINES[id][key],{key}));   // אותו משפט בשתי שאלות: אותה הקלטה
(async()=>{for(const id of ORDER)await load(id)})();   // לפי סדר השאלות, כדי שהשאלה הראשונה תהיה מוכנה ראשונה

/* הפנים מצוירות בשתי שכבות מעל תמונת המונית: עיניים וגבות לפי ההבעה, ומעליהן הפה.
   פה 0 = הפה של ההבעה הנוכחית (כשהוא לא מדבר). 1 סגור, 2 מעט פתוח, 3 פתוח, 4 או, 5 כמעט סגור, 6 אי, 7 פ/ו, 8 ש/צ */
const MOUTHS=[,'mm','eh','ah','oh','half','ee','fv','sh'],MOODS=['excited','curious','joy','almost','pout'];
const mk=()=>Object.assign(document.createElement('canvas'),{width:W,height:H}),out=mk(),o=out.getContext('2d'),pics={};
const morph=window.lipMorph&&lipMorph(W,H);
for(const n of [...MOUTHS.slice(1),...MOODS]){const im=new Image();im.onload=()=>{pics[n]=im;morph&&morph.add(n,im)};im.src='assets/face/'+n+'.jpg'}
/* שכבה: כל פריים מתקרבת עוד קצת לתמונת היעד, ולכן המעברים רכים גם כשהפה מתחלף מהר. המסכה מטשטשת את השוליים כדי שלא יראו חיבור */
const layer=(speed,sides,rows)=>{const mask=mk(),m=mask.getContext('2d'),c=mk(),x=c.getContext('2d'),v=mk(),y=v.getContext('2d');m.fillRect(0,0,W,H);m.globalCompositeOperation='destination-in';
  for(const [x1,y1,L,st] of [[W,0,W,sides],[0,H,H,rows]]){const g=m.createLinearGradient(0,0,x1,y1);st.forEach((q,i)=>g.addColorStop(q/L,i===0||i===3?'#0000':'#000'));m.fillStyle=g;m.fillRect(0,0,W,H)}
  let to=null,since=-1e9,ready=false,done=false;
  return {set(n){if(n!==to){to=n;since=performance.now();done=false}},busy:()=>!done,
    step(dt){const im=to&&pics[to],full=!ready||performance.now()-since>speed*7;ready=true;x.globalAlpha=full?1:1-Math.exp(-dt*1000/speed);
      if(im)x.drawImage(im,0,0,W,H);else x.drawImage(plate,X,Y,W,H,0,0,W,H);
      if(full&&(!to||im))done=true;this.put(c)},
    put(c){y.globalCompositeOperation='copy';y.drawImage(c,0,0);y.globalCompositeOperation='destination-in';y.drawImage(mask,0,0);o.drawImage(v,0,0)}}};
const eyes=layer(55,[18,34,162,180],[3,21,121,141]),lips=layer(26,[22,42,162,180],[119,139,228,244]);
/* כמה מכל צורת פה יש ברגע הזה. כל צורה מתחילה קצת לפני הזמן שלה ונגמרת קצת אחריו, כמו בדיבור אמיתי */
const SOFT=.036,erf=x=>{const a=Math.abs(x),t=1/(1+.3275911*a),y=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-a*a);return x<0?-y:y};
const nameOf=s=>!s?mood||'smile':s===1&&(mood==='pout'||mood==='almost')?mood:MOUTHS[s];
function target(){const w={};if(!now||ctx.state!=='running'){w[nameOf(0)]=1;return w}
  const t=ctx.currentTime-now.at-(ctx.outputLatency||0),c=now.cues;
  for(let i=-1;i<c.length;i++){const a=i<0?-9:c[i][0],b=i+1<c.length?c[i+1][0]:1e3;if(b<t-.15||a>t+.15)continue;const s=i<0?0:c[i][1];
    const v=(erf((b-t)/SOFT/1.414)-erf((a-t)/SOFT/1.414))/2*(s===1?1.7:s===7?1.4:1);w[nameOf(s)]=(w[nameOf(s)]||0)+v}   // מ/ב/פ: השפתיים חייבות להיסגר
  let sum=0;for(const n in w)sum+=w[n];for(const n in w)w[n]/=sum;return w}
/* עוצמת הקול לאורך ההקלטה, 50 פעם בשנייה */
function loud(b){const d=b.getChannelData(0),n=Math.round(b.sampleRate/50),e=[];for(let i=0;i+n<=d.length;i+=n){let s=0;for(let k=0;k<n;k+=4)s+=d[i+k]*d[i+k];e.push(Math.sqrt(s/n*4))}
  const m=Math.max(...e)||1;return e.map((_,i)=>(e[i-2]||0)*.1+(e[i-1]||0)*.22+e[i]*.36+(e[i+1]||0)*.22+(e[i+2]||0)*.1).map(v=>v/m)}
const DROOP={pout:2.6,almost:.5,excited:-.8,joy:-.5};let W8={smile:1},jaw=0,corner=0,still='';
function mouthStep(dt){const g=target(),k=1-Math.exp(-dt/(now?.014:.075));let move=0;
  for(const n of new Set([...Object.keys(W8),...Object.keys(g)])){const a=W8[n]||0,b=g[n]||0,v=a+(b-a)*k;move=Math.max(move,Math.abs(b-v));if(v<.002&&!b)delete W8[n];else W8[n]=v}
  let e=0;if(now&&now.env&&ctx.currentTime>now.at)e=now.env[Math.floor((ctx.currentTime-now.at-(ctx.outputLatency||0))*50)]||0;
  const talking=now&&ctx.currentTime>now.at,J=talking?(e-.32)*6.5*(1-Math.min(1,(W8.mm||0)+(W8.fv||0)*.6+(W8.pout||0)+(W8.almost||0))):0,C=talking?DROOP[mood]||0:0;
  jaw+=(J-jaw)*(1-Math.exp(-dt/.035));corner+=(C-corner)*(1-Math.exp(-dt/.12));
  const sig=move<.004&&Math.abs(J-jaw)<.02&&Math.abs(C-corner)<.02&&!now?Object.keys(g)[0]:'';if(sig&&sig===still)return false;still=sig;return true}
let smileIn=false;
function draw(dt){if(!plate||!gl||current)return;
  if(morph&&!smileIn){const c=mk();c.getContext('2d').drawImage(plate,X,Y,W,H,0,0,W,H);morph.add('smile',c);smileIn=true}
  const m=morph&&mouthStep(dt),e=eyes.busy();if(!(e||(morph?m:lips.busy())))return;
  o.drawImage(plate,X,Y,W,H,0,0,W,H);eyes.step(dt);
  if(morph){if(m)morph.draw(W8,jaw,corner);lips.put(morph.canvas)}else lips.step(dt);
  gl.texSubImage2D(gl.TEXTURE_2D,0,X,Y,gl.RGB,gl.UNSIGNED_BYTE,out)}

/* הבעה לפי רגע במשחק. בתשובה נכונה: צוחק, מדבר בהתלהבות, וצוחק שוב כשסיים */
let line='',shape=0;
function moodNow(t){const talk=now&&ctx.state==='running'&&ctx.currentTime>=now.at;
  if(mode==='announce')return 'excited';if(mode==='suspense')return 'curious';
  if(mode==='win')return talk||(!now&&!wait4&&t>1.4&&!spoke)?'excited':'joy';
  if(mode==='lose')return line==='lose'?'pout':'almost';
  return mode==='question'&&t<1.2?{hint:'almost',win:'joy',lose:'pout'}[line]||null:null}   // ההבעה נשארת עוד רגע אחרי שסיים
/* תנועות ראש קצרות: הנהון, נענוע והטיה */
const HEAD={excited:t=>[-.022*bump(t,.7),0,-3*bump(t,.6)],curious:t=>[.035*ease(t/.45),2*ease(t/.45),0],
  joy:t=>[-.02*ease(t/.4),0,5.5*Math.sin(t*12)*fall(t,1.1)],almost:t=>[.018*ease(t/.5),0,2.5*Math.sin(t*7)*fall(t,.9)],
  pout:t=>[.022*ease(t/.5),5*Math.sin(t*10)*fall(t,1.3),2.5*ease(t/.6)]};
const ease=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)},bump=(t,d)=>t<d?Math.sin(Math.PI*t/d):0,fall=(t,d)=>t<d?1-ease(t/d):0;
let mood=null,moodT=0,spoke=false,tick0=performance.now();
function act(){const n=performance.now(),dt=Math.min(.1,(n-tick0)/1000),T=n/1000;tick0=n;
  const m=moodNow(T-modeAt),F=window.driverFace;
  if(m!==mood){const closed=mood==='joy'||m==='joy';mood=m;moodT=T;eyes.set(m);if(!closed)F.blink()}   // מצמוץ מסתיר את חילוף העיניים
  F.shut=m==='joy';lips.set(shape===1&&(m==='pout'||m==='almost')?m:shape?MOUTHS[shape]:m);   // פה סגור באמצע דיבור: לפי ההבעה, בלי חיוך כשהוא מאוכזב
  const h=calm||!m?[0,0,0]:HEAD[m](T-moodT),k=1-Math.exp(-dt*16);['rot','dx','dy'].forEach((q,i)=>F[q]+=(h[i]-F[q])*k);draw(dt)}

let now=null,wait4=null;   // wait4: משפט שהקול שלו עוד בטעינה. מחכים לו עד 2.5 שניות, ואז ממשיכים בלעדיו
function stop(){wait4=null;if(!now)return;const n=now;now=null;try{n.gain.gain.setTargetAtTime(0,ctx.currentTime,.03);n.src.stop(ctx.currentTime+.15)}catch(e){}bus.fadeMusic(bus.MUSIC,.5);shape=0}
function speak(L,delay){stop();const b=bufs[L.file];if(ctx.state!=='running')return;
  if(!b){const w=wait4={until:performance.now()+2500},from=performance.now();(function again(){if(wait4!==w)return;
    if(bufs[L.file])speak(L,Math.max(.05,delay-(performance.now()-from)/1000));else if(performance.now()<w.until)setTimeout(again,60);else wait4=null})();return}
  const src=ctx.createBufferSource(),gain=ctx.createGain(),at=ctx.currentTime+delay;src.buffer=b;src.connect(gain).connect(master);src.start(at);
  now={src,gain,at,end:at+b.duration,cues:L.cues,env:envs[L.file]};voiceLog.push(L.file);spoke=true;bus.fadeMusic(.07,.3)}
window.voiceLog=[];
window.voiceLeft=()=>wait4?60:now&&ctx.state==='running'?Math.max(0,(now.end-ctx.currentTime)*1000):0;
/* אפקט ההכרזה או התשובה נשמע רגע לפני הקול */
const DELAY={announce:.7,win:.6,lose:.6};
const _say=window.say;window.say=function(t){const L=t&&byText.get(t);spoke=false;if(L)line=L.key;if(L)speak(L,DELAY[mode]??.3);else stop();return _say.apply(this,arguments)};
(function tick(){if(now){const t=ctx.currentTime-now.at-(ctx.outputLatency||0);
    if(ctx.currentTime>now.end)stop();else{let s=0;if(t>=0)for(const c of now.cues){if(c[0]>t)break;s=c[1]}shape=s}}
  act();requestAnimationFrame(tick)})();
window.mouthNow=()=>shape;window.lipsNow=()=>({w:{...W8},jaw,corner});window.moodNow=()=>mood;
})();
