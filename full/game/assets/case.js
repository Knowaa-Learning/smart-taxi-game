/* פרק 2: תיק לקוח דיגיטלי. המלל וארבע התשובות מגיעים מ-questions.js כמו שהם. */
(()=>{
const box=$('#case'),el=(t,c,x)=>Object.assign(document.createElement(t),{className:c||'',textContent:x||''});
/* הקלדה: האותיות כבר במקומן, ונחשפות אחת אחת. marks = קטעים שמודגשים בצבע, בלי לשנות את המלל */
const type=(node,text,ms=28,marks=[])=>{node.setAttribute('aria-label',text);const hot=[...text].map(()=>false);
  marks.forEach(m=>{const i=text.indexOf(m);if(i>=0)for(let k=0;k<m.length;k++)hot[i+k]=true});
  let at=0;node.replaceChildren();text.split(' ').forEach((w,i)=>{if(i){node.append(' ');at++}const b=el('w');b.ariaHidden='true';[...w].forEach(c=>b.append(el('i',hot[at++]?'hot':'',c)));node.append(b)});
  const ch=[...node.querySelectorAll('i')];if(calm)return ch.forEach(c=>c.classList.add('on'));ch.forEach((c,i)=>setTimeout(()=>c.classList.add('on'),i*ms))};
/* טבלת ההשתתפות העצמית מהלומדה (שאלת אלינור), כמו שהיא */
const TABLE={head:['עבר ביטוחי\n(שנים מלאות)','כמות תביעות','נהג בוגר (מעל גיל 24) / נהג ותיק (ותק נהיגה מעל שנה)','נהג צעיר (מתחת לגיל 24)\\ חדש\n(ותק נהיגה מתחת לשנה)'],
  rows:[['3',3,'0','2,490 ₪','3,735 ₪'],[null,0,'1','2,490 ₪','3,735 ₪'],[null,0,'2','7,470 ₪','11,205 ₪'],['2',2,'0','2,490 ₪','3,735 ₪'],[null,0,'1','7,470 ₪','11,205 ₪'],['1',1,'0','4,980 ₪','7,470 ₪']]};
function table(box){const t=el('table');const h=t.insertRow();TABLE.head.forEach(x=>{const c=el('th','',x);h.append(c)});
  TABLE.rows.forEach(([y,span,...v])=>{const r=t.insertRow();if(y){const c=r.insertCell();c.textContent=y;c.rowSpan=span}v.forEach(x=>r.insertCell().textContent=x)});
  const d=el('div','tbl'),x=el('button','x','✕');x.setAttribute('aria-label','סגירה');d.append(x,t);x.onclick=()=>d.remove();box.append(d);x.focus()}
/* אם הטקסט לא נכנס בעמודה (נמדד לפי הפריסה, בלי אנימציית הכניסה של הכפתורים), מקטינים אותו בשלבים עד שנכנס */
function fit(main){main.classList.remove('d1','d2');for(const c of ['d1','d2']){const l=main.lastElementChild;if(l.offsetTop+l.offsetHeight<=main.clientHeight+1)return;main.classList.remove('d1');main.classList.add(c)}}
const RINGS='<svg viewBox="0 0 400 130"><defs><radialGradient id="hg"><stop offset="0" stop-color="#7ff3ff" stop-opacity=".55"/><stop offset="1" stop-color="#18a8ff" stop-opacity="0"/></radialGradient></defs><ellipse cx="200" cy="70" rx="196" ry="56" fill="url(#hg)"/><ellipse class="r1" cx="200" cy="70" rx="176" ry="44"/><ellipse class="r2" cx="200" cy="70" rx="142" ry="34"/><ellipse class="r3" cx="200" cy="70" rx="104" ry="24"/></svg>';

window.openCase=async function(id){
  clear();const mine=run,Q=QUESTIONS[id],wait=ms=>new Promise((ok,no)=>setTimeout(()=>mine===run?ok():no(STOP),calm?Math.min(ms,200):ms)),
    talk=async ms=>{await wait(ms);while(window.voiceLeft?.()>0)await wait(voiceLeft()+250)};   // ממתין עד שהנהג מסיים לדבר
  level=Q.value;$('#call b').textContent=level+' ₪';
  try{
    go('announce');say(Q.announce);await talk(3100);say('');window.sfx?.('scan');
    const card=el('div','idcard'),ph=el('div','photo'),im=new Image(),nm=el('div','name');nm.append(el('b'),el('span'));if(Q.photo){im.src=Q.photo;im.alt='';ph.append(im,el('u'));card.append(ph,nm)}
    const holo=el('div','holo');holo.innerHTML=RINGS;
    let v;if(Q.holo){v=document.createElement('video');Object.assign(v,{muted:true,loop:true,playsInline:true,autoplay:!calm,poster:Q.holo.replace('.mp4','.jpg'),src:Q.holo});v.play().catch(()=>{})}else if(Q.doc){
      /* הגנה משפטית: הולוגרמה של תיק פוליסה ופטיש שופט. קרן סורקת את הדף, שורה אחת נדלקת, ותווית עם שם הסעיף יוצאת ממנה */
      v=el('div','doc');const im=new Image();im.src='assets/cases/legal-doc.png';im.alt='';
      const lab=el('div','clause',Q.doc);lab.setAttribute('aria-hidden','true');
      v.append(im,el('i','scan'),el('i','hit'),el('i','wire'),lab)}
    else{v=new Image();v.src=Q.holoImage;v.alt='';v.className='still'}
    const main=el('div','main'),story=el('div','story'),ask=el('h2'),acts=el('div','acts');if(Q.answers.some(a=>a.length>38))acts.classList.add('long');
    const rows=Q.story.map(()=>{const p=el('p');story.append(p);return p});
    const btns=Q.answers.map((a,i)=>{const b=el('button','',a.replace(/ ₪/g,'\u00a0₪'));b.style.setProperty('--i',i);return b});
    main.append(el('b','chip',`שאלת ${Q.value} ₪`),story,ask);box.replaceChildren(card,holo,v,main);box.classList.toggle('solo',!Q.photo);if(Q.table){const tb=el('button','tablebtn','לטבלת השתתפות עצמית');tb.onclick=()=>table(box);box.append(tb)}if(Q.price){const p=el('div','price','שווי רכב');p.append(el('b','',Q.price));box.append(p)}go('question');box.className='on';
    await wait(500);if(Q.photo){type(nm.firstChild,Q.name,70);await wait(350);type(nm.lastChild,Q.age,45);await wait(900)}else await wait(600);
    for(let i=0;i<rows.length;i++){type(rows[i],Q.story[i],15,Q.mark);await wait(Q.story[i].length*15+80)}
    type(ask,Q.question);await wait(Q.question.length*28+100);acts.append(...btns);main.append(acts);fit(main);

    for(let tries=1;;tries++){
      const b=await new Promise(r=>btns.forEach(x=>x.onclick=()=>r(x)));if(mine!==run)return;
      const open=btns.filter(x=>!x.disabled&&x!==b);btns.forEach(x=>{x.disabled=true;x.onclick=null});box.querySelector('.tbl')?.remove();say('');b.classList.add('lock');go('suspense');await wait(1300);b.classList.remove('lock');
      if(b===btns[Q.correct]){results[id]=tries;b.classList.add('good');box.classList.add('win');go('win');say(Q.win);if(!paid.has(id)){paid.add(id);pay(b,Q.value)}await talk(3400);end(Q,main,false);break}
      b.classList.add('bad');box.classList.add('miss');go('lose');
      if(tries===1){say(Q.hint);await talk(2300);box.classList.remove('miss');go('question');open.forEach(x=>x.disabled=false);continue}
      results[id]=0;say(Q.lose);await wait(1300);btns[Q.correct].classList.add('good');await talk(1500);box.classList.remove('miss');end(Q,main,true);break}
    await wait(500);go('question');
  }catch(e){if(e!==STOP)throw e}};
function end(Q,main,miss){const d=el('div','out'+(miss?' miss':'')),nx=el('button','go','ממשיכים בנסיעה');d.append(el('h3','',miss?'לא נכון':'נכון'),el('p','',miss?Q.missExplain:Q.explain),nx);main.querySelector('.acts').replaceWith(d);fit(main);nx.onclick=()=>$('#next').click();nx.focus({preventScroll:true})}
})();
