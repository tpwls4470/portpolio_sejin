// All drawings use the same indigo pencil. The tip sits at local (0,0).
const ink='#29282a',blue='#4c5f9e'
function randomStream(seed){return ()=>((seed=seed*16807%2147483647)/2147483647)}
function pencil(c,x,y,l,w,a){
 c.save();c.translate(x,y);c.rotate(a);c.scale(w/10,w/10);l*=10/w
 c.shadowColor='#312a2844';c.shadowBlur=3;c.shadowOffsetY=2
 function poly(col,...p){c.fillStyle=col;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()}
 const wood=c.createLinearGradient(0,-5,0,5)
 ;['#c99468','#ffebd0','#d8b089','#ba8661'].forEach((v,i)=>wood.addColorStop(i/3,v))
 poly(wood,0,0,18,-5,l,-5,l,5,18,5);c.shadowColor='transparent'
 poly('#253868',0,0,5,-1.45,4.5,1.32)
 poly('#8094cd',18,-5,l,-5,l,-2,16,-1.8,15,-3)
 poly('#4c609e',16,-2,l,-2,l,2,17,2,14,0)
 poly('#30477f',17,2,l,2,l,5,18,5,15,3.8)
 poly('#bec9ee',l-5,-5,l-4,-5,l-4,5,l-5,5)
 poly('#263969',l-1,-5,l,-4,l,4,l-1,5)
 const r=randomStream(32)
 for(let i=0;i<100;i++){c.fillStyle=i%2?'#fff2':'#2016371f';c.fillRect(8+r()*(l-16),r()*6-3,r()*7,.24)}
 c.restore()
}
function shaving(c,x,y,a,s,tone){
 c.save();c.translate(x,y);c.rotate(a);c.scale(s,s*.7)
 const g=c.createLinearGradient(-9,0,10,2)
 ;(tone?['#263459','#798ac3','#374878']:['#a67853','#f1dbbd','#b6855a','#ebc89d']).forEach((v,i,arr)=>g.addColorStop(i/(arr.length-1),v))
 c.fillStyle=g;c.beginPath();c.arc(0,0,10,-2.9,-.35);c.arc(1,0,4,-.35,-2.9,true);c.closePath();c.fill()
 c.lineWidth=1.7;c.strokeStyle=blue;c.beginPath();c.arc(0,0,10,-2.9,-.35);c.stroke()
 c.lineWidth=.44;c.strokeStyle='#47342181'
 for(let j=-2.88;j<-.36;j+=.23){c.beginPath();c.moveTo(4*Math.cos(j)+1,4*Math.sin(j));c.lineTo(10*Math.cos(j),10*Math.sin(j));c.stroke()}
 c.restore()
}
function paperGrain(){
 const tile=document.createElement('canvas');tile.width=tile.height=218
 const c=tile.getContext('2d'),img=c.createImageData(218,218),r=randomStream(18)
 for(let i=3;i<img.data.length;i+=4)img.data[i]=r()**2*10
 c.putImageData(img,0,0)
 c.fillStyle='#201d1810'
 for(let i=0;i<440;i++)c.fillRect(r()*218,r()*218,1+4*r(),.55)
 document.documentElement.style.setProperty('--grain','url('+tile.toDataURL()+')')
}
function letterpress(el){
 const ctx=el.getContext('2d'),rand=randomStream(81),strokes=[]
 const glyphs={
 P:['M8 99L9 12Q64 2 66 34Q66 56 9 56'],O:['M40 11C5 9 0 43 6 70C12 108 61 111 71 73C82 33 67 10 40 11Z'],
 R:['M9 99L8 12Q66 4 66 33Q67 56 9 56M35 56L73 100'],
 T:['M3 13Q38 9 82 12M44 13L42 99'],F:['M9 100L8 13L70 12M10 53L61 52'],
 L:['M9 11L8 99L70 98'],I:['M13 12L62 12M38 13L38 99M13 99L63 99']}
 const word='PORTFOLIO'
 for(let n=0;n<word.length;n++)for(const d of glyphs[word[n]]){
  const path=document.createElementNS('http://www.w3.org/2000/svg','path')
  path.setAttribute('d',d);strokes.push({path,length:path.getTotalLength(),x:28+n*108,y:16,w:10.7})
 }
 const len=strokes.reduce((a,b)=>a+b.length,0)
 let i=0,t=0,used=0,frame=0,done=false
 ctx.scale(2,2)
 function paint(limit){
  while(i<strokes.length&&used<limit){
   const a=strokes[i],q=a.path.getPointAtLength(t),x=a.x+q.x,y=a.y+q.y,r=a.w*(.41+.06*Math.sin(t*.14+i)+rand()*.07)
   ctx.fillStyle='#344b80'
   for(let k=0;k<r*5;k++){
    const f=rand()*Math.PI*2,d=r*Math.pow(rand(),.62),size=.5+.8*rand()
    ctx.globalAlpha=.24+.58*rand();ctx.fillRect(x+Math.cos(f)*d,y+Math.sin(f)*d,size*1.5,size*.8)
   }
   t+=.5;used+=.5;if(t>a.length){i++;t=0}
  }
  ctx.globalAlpha=1
 }
 const begun=performance.now()
 function step(now){
  const progress=calm?1:Math.min(1,(now-begun)/1450)
  paint(len*(1-(1-progress)**2)+2)
  if(progress<1)frame=requestAnimationFrame(step)
  else if(!done){done=true;paint(Infinity)}
 }
 step(begun)
}
function pencilCursor(){
 const tip=$('#tip'),tc=tip.getContext('2d'),dust=$('#dust'),dc=dust.getContext('2d')
 const fine=matchMedia('(pointer:fine) and (hover:hover) and (min-width:741px)')
 let x=0,y=0,down=false,over=false,seen=false,lastX,lastY,progress=0,sharpen=0,id=0,parts=[]
 function render(){
  const mobile=!fine.matches
  tip.hidden=calm||(!mobile&&!seen)||modal.open
  tc.clearRect(0,0,236,236);tc.save();tc.scale(2,2)
  pencil(tc,mobile?108:3,114,(mobile?83:102)*(1-progress*.65),mobile?6:9,mobile?-Math.PI/2:-.87+(over?.105:0)+(down?.16:0)+sharpen*.23)
  tc.restore()
  tip.style.transform=mobile?'none':'translate3d('+(x-3)+'px,'+(y-114)+'px,0)'
  document.body.classList.toggle('custom',!mobile&&!tip.hidden)
 }
 function resize(){dust.width=innerWidth;dust.height=innerHeight;render()}
 resize();addEventListener('resize',resize)
 function tick(t){
  dc.clearRect(0,0,dust.width,dust.height)
  let sp=0
  parts=parts.filter(o=>{
   const k=Math.max(0,(t-o.t)/o.life)
   if(k>=1)return false
   dc.globalAlpha=1-k
   if(o.chip){
    sp=Math.sin(k*Math.PI*6)*Math.max(0,1-k*2)
    shaving(dc,o.x+k*o.dx,o.y+k*k*162-k*o.dy,o.r+6*k,o.s,k>.6)
   }else{dc.strokeStyle='#5064a12b';dc.lineWidth=1.2;dc.beginPath();dc.moveTo(o.x,o.y);dc.lineTo(o.a,o.b);dc.stroke()}
   return true
  })
  dc.globalAlpha=1
  if(sharpen!==sp){sharpen=sp;render()}
  id=parts.length?requestAnimationFrame(tick):0
 }
 function start(){if(!id)id=requestAnimationFrame(tick)}
 addEventListener('pointermove',e=>{
  if(!fine.matches||calm||e.pointerType==='touch')return
  x=e.clientX;y=e.clientY;seen=true;over=!!e.target.closest('a,button,summary')
  if(lastX!=null&&!modal.open&&!document.documentElement.classList.contains('freehand-active')&&Math.hypot(x-lastX,y-lastY)<115){
   parts.push({x:lastX,y:lastY,a:x,b:y,t:performance.now(),life:270});start()
  }
  lastX=x;lastY=y;render()
 },{passive:true})
 document.documentElement.addEventListener('pointerleave',()=>{seen=false;render()})
 addEventListener('pointerdown',()=>{down=true;render()})
 addEventListener('pointerup',()=>{down=false;render()})
 new MutationObserver(render).observe(modal,{attributes:true,attributeFilter:['open']})
 return (p,cut)=>{
  progress=p
  if(calm)parts=[]
  render()
  if(!cut||calm)return
  const sx=fine.matches&&seen?x:innerWidth-14,sy=fine.matches&&seen?y:innerHeight/2
  for(let i=0;i<9;i++)parts.push({chip:true,x:sx,y:Math.min(innerHeight-60,sy),s:.24+Math.random()*.65,r:i,life:700+Math.random()*250,dx:Math.random()*85-58,dy:Math.random()*80,t:performance.now()})
  start()
 }
}


// A temporary layer of indigo pigment, anchored to the paper rather than the screen.
// Mouse and pen can draw on ordinary content; controls, mouse gestures and touch
// scrolling keep their normal behavior.
function freehandPencil(){
 const canvas=document.getElementById('sketchpad')
 if(!canvas)return
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 const HOLD=5000,FADE=850,MAX_STROKES=100,MAX_POINTS=10000
 const exclusions='header,dialog,a,button,summary,input,textarea,select,label,iframe,video,audio,[contenteditable],[role="button"],[role="slider"],#items,.drawing,.device,.frame,.wideScreen,[data-lenis-prevent]'
 let strokes=[],active=null,pointer=null,raf=0,timer=0,scale=1,moved=false
 let skipClickUntil=0,downTarget=null
 function schedule(){
  if(timer){clearTimeout(timer);timer=0}
  if(!raf)raf=requestAnimationFrame(render)
 }
 function resize(){
  scale=Math.min(2,devicePixelRatio||1)
  canvas.width=Math.round(innerWidth*scale);canvas.height=Math.round(innerHeight*scale)
  ctx.setTransform(scale,0,0,scale,0,0)
  schedule()
 }
 resize();addEventListener('resize',resize,{passive:true})
 function point(e){return {x:e.clientX+scrollX,y:e.clientY+scrollY}}
 function append(e){
  if(!active)return
  const p=point(e),last=active.points.at(-1)
  if(Math.hypot(p.x-last.x,p.y-last.y)<.8)return
  active.points.push(p)
  // Keep a deliberately long drawing bounded without breaking normal handwriting.
  if(active.points.length>MAX_POINTS)active.points.splice(0,1)
 }
 function trace(points,offsetX=0,offsetY=0){
  ctx.beginPath()
  const first=points[0];ctx.moveTo(first.x+offsetX,first.y+offsetY)
  if(points.length===1){ctx.lineTo(first.x+offsetX+.08,first.y+offsetY+.08);return}
  for(let i=1;i<points.length-1;i++){
   const p=points[i],q=points[i+1]
   ctx.quadraticCurveTo(p.x+offsetX,p.y+offsetY,(p.x+q.x)/2+offsetX,(p.y+q.y)/2+offsetY)
  }
  const last=points.at(-1);ctx.lineTo(last.x+offsetX,last.y+offsetY)
 }
 function paint(stroke,alpha){
  const pts=stroke.points
  ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#4c5f9e'
  // Multiple dry pigment passes make a softly textured, approximately 4 px stroke.
  ctx.globalAlpha=alpha*.20;ctx.lineWidth=5.4;trace(pts,.35,-.2);ctx.stroke()
  ctx.globalAlpha=alpha*.80;ctx.lineWidth=3.4;trace(pts);ctx.stroke()
  ctx.globalAlpha=alpha*.30;ctx.lineWidth=.8;trace(pts,-1.55,.8);ctx.stroke()
  ctx.globalAlpha=alpha*.22;ctx.lineWidth=.65;trace(pts,1.55,-.85);ctx.stroke()
 }
 function render(now){
  raf=0;ctx.clearRect(0,0,innerWidth,innerHeight)
  let next=Infinity,fading=false
  const quiet=document.body.classList.contains('motion')===false
  strokes=strokes.filter(s=>s.end===null||now-s.end<HOLD+(quiet?0:FADE))
  ctx.save();ctx.translate(-scrollX,-scrollY)
  for(const s of strokes){
   const age=s.end===null?0:now-s.end
   if(s.end!==null&&age<HOLD)next=Math.min(next,HOLD-age)
   if(s.end!==null&&age>=HOLD&&!quiet)fading=true
   const f=s.end===null||age<=HOLD?1:Math.max(0,1-(age-HOLD)/FADE)
   paint(s,f*f*(3-2*f))
  }
  ctx.restore();ctx.globalAlpha=1
  if(fading)raf=requestAnimationFrame(render)
  else if(next<Infinity)timer=setTimeout(()=>{timer=0;schedule()},Math.max(1,next+1))
 }
 function finish(e){
  if(!active||e&&e.pointerId!==pointer)return
  if(e?.type==='pointerup')append(e)
  active.end=performance.now();active=null
  if(moved)skipClickUntil=performance.now()+350
  const old=pointer;pointer=null
  document.documentElement.classList.remove('freehand-active')
  if(old!==null&&document.documentElement.hasPointerCapture?.(old))document.documentElement.releasePointerCapture(old)
  schedule()
 }
 document.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||e.pointerType==='touch'||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||active||modal.open)return
  const target=e.target
  if(!(target instanceof Element)||target.closest(exclusions)||!target.closest('main,footer'))return
  pointer=e.pointerId;moved=false;downTarget=target
  active={points:[point(e)],end:null}
  strokes.push(active);if(strokes.length>MAX_STROKES)strokes.splice(0,strokes.length-MAX_STROKES)
  document.documentElement.classList.add('freehand-active')
  e.preventDefault();schedule()
 },{capture:true,passive:false})
 document.addEventListener('pointermove',e=>{
  if(!active||e.pointerId!==pointer)return
  if(e.pointerType==='mouse'&&!(e.buttons&1)){finish();return}
  const p=point(e),first=active.points[0]
  if(!moved&&Math.hypot(p.x-first.x,p.y-first.y)>3){
   moved=true
   try{document.documentElement.setPointerCapture(e.pointerId)}catch{}
  }
  const batch=e.getCoalescedEvents?.()||[]
  if(batch.length)batch.forEach(append)
  append(e);e.preventDefault();schedule()
 },{capture:true,passive:false})
 document.addEventListener('pointerup',finish,true)
 document.addEventListener('pointercancel',finish,true)
 document.addEventListener('lostpointercapture',finish,true)
 document.addEventListener('dragstart',e=>{if(active)e.preventDefault()},true)
 document.addEventListener('selectstart',e=>{if(active)e.preventDefault()},true)
 document.addEventListener('click',e=>{
  if(e.detail&&performance.now()<skipClickUntil&&(e.target===document.documentElement||e.target===downTarget||downTarget?.contains(e.target))){
   e.preventDefault();e.stopImmediatePropagation();skipClickUntil=0
  }
 },true)
 addEventListener('blur',()=>finish())
 document.addEventListener('visibilitychange',()=>{if(document.hidden)finish();else schedule()})
 addEventListener('scroll',()=>{if(strokes.length)schedule()},{passive:true})
 document.addEventListener('playbackchange',schedule)
}

// The ending is a readable written line with real curled shavings and pigment flecks.
// Keep the semantic title as text; the canvas only adds the colored-pencil detail.
function closingPigment(){
 const canvas=$('#closingScraps')
 if(!canvas)return
 const box=canvas.getBoundingClientRect(),w=box.width,h=box.height
 if(w<1||h<1)return
 const dpr=Math.min(devicePixelRatio||1,2)
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
 const c=canvas.getContext('2d'),r=randomStream(927)
 c.scale(dpr,dpr)
 const mask=document.createElement('canvas');mask.width=canvas.width;mask.height=canvas.height
 const m=mask.getContext('2d',{willReadFrequently:true});m.scale(dpr,dpr)
 m.fillStyle='#000';m.textAlign='center';m.textBaseline='alphabetic'
 for(const line of all('#finish .closing h2>span')){
  const rect=line.getBoundingClientRect(),sty=getComputedStyle(line)
  m.font=sty.fontWeight+' '+sty.fontSize+' '+sty.fontFamily
  if('letterSpacing' in m)m.letterSpacing=sty.letterSpacing
  const t=line.textContent,met=m.measureText(t)
  const y=rect.top-box.top+rect.height/2+(met.actualBoundingBoxAscent-met.actualBoundingBoxDescent)/2
  m.fillText(t,rect.left-box.left+rect.width/2,y)
 }
 // Sparse small curls embedded into the lettering; the continuous pigment stays dominant.
 const data=m.getImageData(0,0,mask.width,mask.height).data
 const step=Math.max(3.4,Math.min(5,w/165))
 c.globalAlpha=.68
 for(let y=2;y<h-22;y+=step)for(let x=2;x<w;x+=step){
  const idx=(Math.floor(y*dpr)*mask.width+Math.floor(x*dpr))*4+3
  if(data[idx]>160&&r()<.27)shaving(c,x+(r()-.5)*2,y+(r()-.5)*2,r()*Math.PI*2,.13+r()*.19,r()<.68)
 }
 c.globalAlpha=1
 c.globalCompositeOperation='destination-in';c.drawImage(mask,0,0,w,h);c.globalCompositeOperation='source-over'
 // Loose shaving curls accumulate directly under the final written line.
 const cx=w*.64,cy=h-8,spread=Math.min(w*.25,175)
 c.save();c.shadowColor='#34251c44';c.shadowBlur=1.5;c.shadowOffsetY=1
 for(let i=0;i<Math.min(102,Math.round(w*.16));i++){
  const offset=(r()+r()-1)*spread
  const mound=Math.max(0,1-Math.abs(offset)/spread)
  const y=cy-(r()**1.8)*Math.min(29,h*.14)*mound
  const scale=.18+r()*.53
  shaving(c,cx+offset,y,r()*6.283,scale,r()<.33)
 }
 c.restore()
 // A short indigo pencil rests alongside the shavings rather than obscuring the words.
 const px=Math.min(w-83,w*.78)
 pencil(c,px,cy-5,Math.min(102,w*.16),Math.min(15,w*.024),-.43)
}
