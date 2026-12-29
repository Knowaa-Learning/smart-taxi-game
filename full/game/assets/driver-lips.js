/* שפתיים בתנועה רציפה. בכל תמונת פנים מסומנות 12 נקודות (זוויות הפה, שפה עליונה, שפה תחתונה, סנטר).
   בכל פריים מחשבים איפה הנקודות אמורות להיות, מכופפים אליהן את התמונות הפעילות ומערבבים ביניהן.
   כך השפתיים עצמן זזות מצורה לצורה, ולא רק נמוגות. window.lipMorph(W,H) מחזיר null אם אין WebGL. */
(()=>{
/* נקודות: 0 זווית שמאל, 1 זווית ימין, 2-3 שפה עליונה מבחוץ, 4-5 מבפנים, 6-7 שפה תחתונה מבפנים, 8-9 מבחוץ, 10 קצה ימני של השפה התחתונה, 11 סנטר
   (נמדדו על הגדלה פי 6 שמתחילה בנקודה 25,130 של תמונת הפנים) */
const P={
smile:[122,92,540,225,255,140,420,185,255,163,400,222,255,222,430,290,270,270,400,352,478,310,370,600],
mm:[140,108,530,245,260,150,420,200,260,189,410,242,260,197,410,250,270,232,410,308,490,285,365,594],
eh:[172,150,528,248,280,168,420,200,280,202,410,243,280,262,420,300,285,308,410,362,478,330,365,598],
ah:[135,112,540,230,255,130,420,185,255,160,410,218,235,262,410,342,260,315,400,400,470,355,370,614],
oh:[238,215,518,285,330,203,430,200,340,245,430,266,350,264,425,300,325,335,420,378,490,335,370,602],
half:[182,180,520,270,280,185,420,208,280,215,410,262,280,262,420,295,290,310,410,360,470,335,365,602],
ee:[122,110,545,232,255,140,420,188,255,158,400,222,235,262,420,325,265,310,400,378,472,345,370,600],
fv:[165,145,530,255,270,160,410,190,270,188,400,235,265,232,420,295,275,285,410,350,470,330,370,600],
sh:[222,218,522,295,310,188,430,195,320,225,430,245,325,285,425,318,305,345,420,388,495,340,370,606],
excited:[130,110,545,228,255,140,420,185,255,162,410,220,235,262,410,335,260,310,400,392,470,350,370,622],
curious:[165,145,520,268,290,178,420,205,280,205,410,245,280,213,410,253,290,250,410,308,490,290,365,596],
joy:[112,85,552,205,245,110,420,165,245,130,410,190,215,250,400,335,245,310,400,392,470,350,370,620],
almost:[148,108,528,240,270,170,420,205,265,182,410,239,265,190,410,247,275,235,400,298,480,290,365,590],
pout:[210,235,520,285,310,200,430,205,310,217,430,232,310,225,430,241,320,262,420,292,500,300,365,588]};
/* נקודות שלא זזות: האף, הלחי, הצוואר וקצה הפנים */
const FIX=[380,70,470,110,570,80,300,40,30,60,20,220,40,400,190,540,640,190,570,330,470,470,-140,-300,-140,200,-140,680,980,-300,980,200,980,680,420,-420,420,690,180,690];
const NL=12,NF=FIX.length/2,N=NL+NF,GX=30,GY=38;
const at=(a,i,d)=>a[i*2+d]/6+(d?130:25);
/* הופך מטריצה (גאוס-ז'ורדן) */
function invert(A){const n=A.length,M=A.map((r,i)=>[...r,...r.map((_,j)=>+(i===j))]);
  for(let c=0;c<n;c++){let p=c;for(let r=c+1;r<n;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;[M[c],M[p]]=[M[p],M[c]];const d=M[c][c];for(let k=0;k<2*n;k++)M[c][k]/=d;
    for(let r=0;r<n;r++)if(r!==c){const f=M[r][c];if(f)for(let k=0;k<2*n;k++)M[r][k]-=f*M[c][k]}}
  return M.map(r=>r.slice(n))}
window.lipMorph=(W,H)=>{
  const cv=Object.assign(document.createElement('canvas'),{width:W,height:H}),g=cv.getContext('webgl',{antialias:false,alpha:false,premultipliedAlpha:false,preserveDrawingBuffer:true});if(!g)return null;
  const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},pr=g.createProgram();
  g.attachShader(pr,sh(g.VERTEX_SHADER,'attribute vec2 p,u;varying vec2 v;uniform vec2 r;void main(){v=u/r;gl_Position=vec4(p.x/r.x*2.-1.,1.-p.y/r.y*2.,0.,1.);}'));
  g.attachShader(pr,sh(g.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D t;uniform float a;void main(){gl_FragColor=vec4(texture2D(t,v).rgb,a);}'));
  g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))return null;g.useProgram(pr);
  g.uniform2f(g.getUniformLocation(pr,'r'),W,H);const uA=g.getUniformLocation(pr,'a'),lp=g.getAttribLocation(pr,'p'),lu=g.getAttribLocation(pr,'u');
  const V=(GX+1)*(GY+1),uv=new Float32Array(V*2),pos=new Float32Array(V*2),idx=[];
  for(let j=0;j<=GY;j++)for(let i=0;i<=GX;i++){const v=j*(GX+1)+i;uv[v*2]=i/GX*W;uv[v*2+1]=j/GY*H;if(i<GX&&j<GY){const b=v+GX+1;idx.push(v,v+1,b,v+1,b+1,b)}}
  const bu=g.createBuffer(),bp=g.createBuffer(),bi=g.createBuffer();
  g.bindBuffer(g.ARRAY_BUFFER,bu);g.bufferData(g.ARRAY_BUFFER,uv,g.STATIC_DRAW);g.enableVertexAttribArray(lu);g.vertexAttribPointer(lu,2,g.FLOAT,false,0,0);
  g.bindBuffer(g.ARRAY_BUFFER,bp);g.bufferData(g.ARRAY_BUFFER,pos,g.DYNAMIC_DRAW);g.enableVertexAttribArray(lp);g.vertexAttribPointer(lp,2,g.FLOAT,false,0,0);
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,bi);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),g.STATIC_DRAW);
  g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.viewport(0,0,W,H);
  const S={},cur=new Float32Array(NL*2);
  /* לכל תמונה: כמה כל נקודה מושכת כל קודקוד ברשת. מחושב פעם אחת */
  function add(name,src){const X=[],Y=[];for(let i=0;i<NL;i++){X.push(at(P[name],i,0));Y.push(at(P[name],i,1))}for(let i=0;i<NF;i++){X.push(at(FIX,i,0));Y.push(at(FIX,i,1))}
    const phi=(a,b,c,d)=>Math.hypot(a-c,b-d),I=invert(X.map((x,i)=>X.map((_,j)=>phi(x,Y[i],X[j],Y[j])-(i===j?.15:0)))),w=new Float32Array(V*NL);
    for(let v=0;v<V;v++){const x=uv[v*2],y=uv[v*2+1],k=X.map((q,i)=>phi(x,y,q,Y[i])),edge=Math.min(1,x/16,(W-x)/8,y/16,(H-y)/6);
      for(let l=0;l<NL;l++){let s=0;for(let i=0;i<N;i++)s+=k[i]*I[i][l];w[v*NL+l]=s*edge}}
    const tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,src);
    for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);
    const p=new Float32Array(NL*2);for(let i=0;i<NL;i++){p[i*2]=X[i];p[i*2+1]=Y[i]}S[name]={tex,w,p}}
  /* weights: כמה מכל צורה. jaw: פתיחת לסת נוספת בפיקסלים. corner: זוויות הפה למטה (+) או למעלה (-) */
  function draw(weights,jaw,corner){const use=Object.entries(weights).filter(([n,v])=>v>.004&&S[n]).sort((a,b)=>b[1]-a[1]);if(!use.length)return false;
    let sum=0;cur.fill(0);for(const[n,v]of use){sum+=v;for(let i=0;i<NL*2;i++)cur[i]+=S[n].p[i]*v}for(let i=0;i<NL*2;i++)cur[i]/=sum;
    for(const[i,k]of[[6,1],[7,1],[8,1],[9,1],[10,.9],[11,.8]])cur[i*2+1]+=jaw*k;cur[1]+=corner;cur[3]+=corner*.5;
    let acc=0;for(const[n,v]of use){const s=S[n];acc+=v;
      const d=[];for(let l=0;l<NL*2;l++)d.push(cur[l]-s.p[l]);
      for(let q=0;q<V;q++){let dx=0,dy=0;const o=q*NL;for(let l=0;l<NL;l++){const w=s.w[o+l];dx+=w*d[l*2];dy+=w*d[l*2+1]}pos[q*2]=uv[q*2]+dx;pos[q*2+1]=uv[q*2+1]+dy}
      g.bufferSubData(g.ARRAY_BUFFER,0,pos);g.bindTexture(g.TEXTURE_2D,s.tex);g.uniform1f(uA,v/acc);g.drawElements(g.TRIANGLES,idx.length,g.UNSIGNED_SHORT,0)}
    return true}
  return {canvas:cv,add,draw,has:n=>!!S[n],points:()=>cur}};
})();
