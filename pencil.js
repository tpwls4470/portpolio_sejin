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
 const rand=randomStream(222),ctx=el.getContext('2d'),strokes=[]
 // Hand-set baselines, two passes of pigment and a broken dry edge.
 const add=(w,col,...list)=>list.forEach(d=>{
  const path=document.createElementNS('http://www.w3.org/2000/svg','path')
  path.setAttribute('d',d);const length=path.getTotalLength()
  strokes.push({path,length,w,col})
 })
 add(16,ink,'M131 72Q138 127 154 193','M136 83C246 15 270 123 144 128',
 'M307 77C274 66 239 112 255 143C282 185 365 95 305 77',
 'M395 66L365 176','M397 82C449 35 490 81 395 116Q427 129 447 159',
 'M486 71L559 67','M523 70Q512 119 501 171',
 'M621 55Q604 136 589 199','M620 59Q653 54 685 59','M611 114L672 120',
 'M767 85C738 61 696 110 713 140C739 181 823 109 764 83',
 'M853 84Q832 130 815 170L859 158',
 'M910 96L957 100','M935 98L903 176','M881 177L929 174',
 'M1013 95C977 70 956 141 985 158C1032 180 1043 111 1011 92')
 add(4,blue,'M74 69 Q39 120 46 172 L85 176 M72 70 L104 69','M1090 75 L1124 78 Q1130 125 1109 164 L1074 166')
 add(3.5,blue,'M713 195Q880 175 1044 187Q902 186 837 203')
 let index=0,offset=0,used=0,frame
 const total=strokes.reduce((a,b)=>a+b.length,0)
 ctx.scale(2,2)
 function draw(to){
  while(used<to&&index<strokes.length){
   const {w,col,path,length}=strokes[index],inner=offset/length
   const pt=path.getPointAtLength(offset),radius=w*(.45+.077*Math.sin(inner*9+index)+rand()*.095)
   ctx.fillStyle=col
   for(let i=0;i<radius*5;i++){
    const a=rand()*6.283,d=(rand()**.57)*radius*(.92+.4*rand())
    ctx.globalAlpha=.14+.59*rand()
    const size=.38+.94*rand()
    ctx.fillRect(pt.x+Math.cos(a)*d+Math.sin(offset*.18)*.8,pt.y+Math.sin(a)*d,size*1.38,size*.82)
   }
   offset+=.62;used+=.62
   if(offset>length){offset=0;index++}
  }
  ctx.globalAlpha=1
 }
 let last=0
 const guide=document.createElement('canvas')
 guide.width=el.width;guide.height=el.height
 const sk=guide.getContext('2d')
 sk.scale(2,2);sk.strokeStyle='#57617b25';sk.setLineDash([5,3])
 for(const s of strokes){sk.lineWidth=Math.min(5,s.w*.35);sk.stroke(new Path2D(s.path.getAttribute('d')))}
 ctx.drawImage(guide,0,0,1180,250)
 function write(now){
  const t=calm?1:clamp(scrollY/Math.max(210,innerHeight*.57))
  if(t<last){ctx.clearRect(0,0,1180,250);ctx.drawImage(guide,0,0,1180,250);index=offset=used=0}
  if(last===1&&t===1)return
  last=t
  draw(total*(t*.63+.37*(1-(1-t)**2))+1)
  if(t<1){const path=strokes[index];if(path){const pt=path.path.getPointAtLength(offset);tip.style.left=pt.x/11.8+'%';tip.style.top=pt.y/2.5+'%'}tip.hidden=false}
  else{tip.hidden=true;draw(Infinity);pencil(ctx,1047,188,117,9,.36);shaving(ctx,1024,203,.5,.61);shaving(ctx,1036,193,1,.27,true)}
 }
 const tip=document.createElement('i');tip.className='writing';el.parentNode.append(tip)
 const redraw=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(write)}
 addEventListener('scroll',redraw,{passive:true});addEventListener('resize',redraw);new MutationObserver(redraw).observe(document.body,{attributes:true,attributeFilter:['class']});redraw()
}
function closing(el){
 const small=true,W=650,H=310
 el.width=W*1.5;el.height=H*1.5
 const c=el.getContext('2d',{willReadFrequently:true}),rand=randomStream(927)
 c.scale(1.5,1.5);c.textAlign='center';c.fillStyle='#383239';c.lineWidth=3;c.strokeStyle='#383239';c.font=(small?95:120)+'px Script'
 function text(s,x,y){c.strokeText(s,x,y);c.fillText(s,x,y)}
 if(small){text('짧아진 만큼,',W/2,126);text('선명해졌습니다.',W/2,232)}
 else text('짧아진 만큼, 선명해졌습니다.',W/2-34,168)
 const alpha=c.getImageData(0,0,el.width,el.height).data
 for(let i=0;i<alpha.length;i+=4)if(alpha[i+3]>180&&rand()<.092){
  shaving(c,((i/4)%el.width)/1.5,Math.floor(i/4/el.width)/1.5,rand()*6.28,.18+rand()*.23,rand()<.63)
 }
 
 pencil(c,W*.5+ (small?135:538),small?282:190,98,21,-.48)
 const pile=$('#pile'),pc=pile.getContext('2d');pile.width=innerWidth*2;pile.height=210;pc.scale(2,2)
 for(let i=0;i<innerWidth*.52;i++){
  const x=rand()*innerWidth,mass=.52+.34*Math.cos(x*.02)+.14*Math.sin(x*.047)
  const y=102-rand()**2*75*mass
  shaving(pc,x,y,rand()*6.3,.23+rand()*1.43,rand()<.18)
 }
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
  if(lastX!=null&&!modal.open&&Math.hypot(x-lastX,y-lastY)<115){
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
