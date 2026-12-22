/* סאונד למשחק: מוזיקת רקע בלופ ואפקטים לרגעים של המשחק (נוצרו ב-ElevenLabs).
   המוזיקה נחלשת כשסרטון התרחיש מתנגן עם קול. כפתור השתקה בפינה, וההעדפה נשמרת. */
(()=>{
const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
const ctx=new AC(),master=ctx.createGain(),musicGain=ctx.createGain();
master.connect(ctx.destination);musicGain.connect(master);
const FILES=['music','announce','click','suspense','correct','coins','wrong','scan','whoosh'];
const VOL={announce:.8,click:.6,suspense:.7,correct:.85,coins:.6,wrong:.7,scan:.55,whoosh:.45};
const MUSIC=.22,DUCK=.05;
const buf={};
FILES.forEach(n=>fetch('assets/sound/'+n+'.mp3').then(r=>r.arrayBuffer()).then(a=>ctx.decodeAudioData(a)).then(b=>{buf[n]=b;if(n==='music')startMusic()}).catch(()=>{}));

let muted=false;try{muted=localStorage.getItem('taxi-muted')==='1'}catch(e){}
master.gain.value=muted?0:1;musicGain.gain.value=MUSIC;

window.sfxLog=[];
function play(n){sfxLog.push(n);const b=buf[n];if(!b||ctx.state!=='running')return;const s=ctx.createBufferSource(),g=ctx.createGain();g.gain.value=VOL[n]||.7;s.buffer=b;s.connect(g).connect(master);s.start()}
let music=null;
/* המוזיקה ממשיכה מאותה נקודה בין שאלות (כל שאלה בלומדה היא טעינה חדשה של המשחק) */
const POS='taxi-music-pos';let t0=0,off=0;
function startMusic(){if(music||!buf.music||ctx.state!=='running')return;try{off=(+sessionStorage.getItem(POS)||0)%buf.music.duration}catch(e){}
  music=ctx.createBufferSource();music.buffer=buf.music;music.loop=true;music.connect(musicGain);t0=ctx.currentTime;music.start(0,off);
  setInterval(()=>{try{sessionStorage.setItem(POS,((off+ctx.currentTime-t0)%buf.music.duration).toFixed(2))}catch(e){}},500)}
function fadeMusic(v,t=.6){const g=musicGain.gain,now=ctx.currentTime;g.cancelScheduledValues(now);g.setValueAtTime(g.value,now);g.linearRampToValueAtTime(v,now+t)}

/* הדפדפן מאפשר סאונד רק אחרי לחיצה; בלחיצה הראשונה מתחילים */
const unlock=()=>{ctx.resume().then(startMusic)};
['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,unlock,{passive:true}));
ctx.resume().then(startMusic).catch(()=>{});

/* כפתור השתקה */
const btn=document.createElement('button');btn.id='mute';btn.type='button';
const paint=()=>{btn.setAttribute('aria-label',muted?'הפעלת סאונד':'השתקת סאונד');btn.setAttribute('aria-pressed',muted);
  btn.innerHTML=muted?'<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>':'<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM16 9c1.5 1.5 1.5 4.5 0 6M18.5 6.5c3 3 3 8 0 11"/></svg>'};
paint();btn.onclick=e=>{e.stopPropagation();muted=!muted;master.gain.setTargetAtTime(muted?0:1,ctx.currentTime,.05);try{localStorage.setItem('taxi-muted',muted?'1':'0')}catch(x){}paint()};
document.getElementById('stage').append(btn);
const css=document.createElement('style');css.textContent='#mute{position:absolute;top:30px;left:1610px;width:84px;height:84px;border-radius:22px;border:1.5px solid #ffffff2e;background:#16226ae6;display:grid;place-items:center;cursor:pointer;z-index:30}#mute svg{width:40px;height:40px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}#mute:focus-visible{outline:4px solid #fff;outline-offset:3px}';
document.head.append(css);

/* מחברים את הסאונד לרגעים במשחק דרך מעבר המצבים (go) */
const _go=window.go;let last=null;
window.go=function(m){
  if(m!==last){
    if(m==='announce'){play('announce');fadeMusic(MUSIC)}
    else if(m==='story')fadeMusic(DUCK,.4);               // סרטון התרחיש מתנגן עם קול
    else if(m==='question'&&last==='story')fadeMusic(MUSIC);
    else if(m==='suspense'){play('click');setTimeout(()=>play('suspense'),120)}
    else if(m==='win')play('correct');
    else if(m==='lose')play('wrong');
    else if(m==='drive'&&last&&last!=='drive')play('whoosh');
  }
  last=m;return _go.apply(this,arguments)};
const _pay=window.pay;if(_pay)window.pay=function(){setTimeout(()=>play('coins'),350);return _pay.apply(this,arguments)};
const _open=window.openCase;if(_open)window.openCase=function(){setTimeout(()=>play('scan'),3150);return _open.apply(this,arguments)};
window.sfx=play;window.sfxState=()=>({ctx:ctx.state,music:!!music,musicVol:+musicGain.gain.value.toFixed(2),muted});
})();
