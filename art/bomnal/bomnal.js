(() => {
  const section=document.getElementById('bomnal');
  if(!section)return;
  const stage=section.querySelector('.bomnal-stage'),deck=section.querySelector('.bomnal-deck'),
    cards=[...section.querySelectorAll('.bomnal-card')],stack=section.querySelector('.bomnal-stack'),
    flip=section.querySelector('.bomnal-flip'),veil=section.querySelector('.bomnal-endveil'),
    meta=section.querySelector('.bomnal-meta'),video=section.querySelector('video'),
    footer=document.querySelector(section.dataset.theme==='paper'?'footer#finish':'footer#contact');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),short=matchMedia('(max-height:530px)');
  const letters=[];
  for(const el of section.querySelectorAll('.bomnal-head > *')){
    const original=el.textContent;el.setAttribute('aria-label',original);el.replaceChildren();
    original.split(/(\s+)/).forEach(word=>{
      if(!word.trim()){el.append(document.createTextNode(word));return;}
      const wrap=document.createElement('span');wrap.className='bomnal-word';wrap.setAttribute('aria-hidden','true');
      for(const ch of Array.from(word)){
        const letter=document.createElement('span');letter.className='bomnal-letter';letter.textContent=ch;wrap.append(letter);letters.push(letter);
      }
      el.append(wrap);
    });
  }
  const sat=v=>Math.min(1,Math.max(0,v)),smooth=(p,a,b)=>{const x=sat((p-a)/(b-a));return x*x*(3-2*x)};
  const set=(node,key,value)=>{if(node.style[key]!==value)node.style[key]=value;};
  let running=false,raf=0,dirty=true,dimensions=null,activePreview=false,manual=false,wasVisible=false,previous=-1,lastLetterPhase=-1;
  const isCalm=()=>reduced.matches||short.matches||document.body.classList.contains('calm')||
    section.dataset.theme==='paper'&&!document.body.classList.contains('motion');
  const relative=node=>{
    let x=node.offsetWidth/2,y=node.offsetHeight/2,cur=node;
    while(cur&&cur!==stage){x+=cur.offsetLeft;y+=cur.offsetTop;cur=cur.offsetParent;}
    return {x,y,w:node.offsetWidth,h:node.offsetHeight};
  };
  function measure(){
    const w=stage.clientWidth,h=stage.clientHeight;
    const rawY=getComputedStyle(section).getPropertyValue('--bGatherY');
    const cy=h*(parseFloat(rawY)/100||.54),cx=w/2;
    const c=cards.map(el=>{const r=relative(el);return {dx:cx-r.x,dy:cy-r.y,w:r.w,h:r.h};});
    const l=letters.map(el=>{const r=relative(el);return {dx:cx-r.x,dy:cy-r.y};});
    dimensions={w,h,c,l,sw:stack.offsetWidth||250,sh:stack.offsetHeight||320,header:parseFloat(getComputedStyle(stage).top)||0};
    if(footer)footer.style.setProperty('--bomnal-overlap',h+'px');
    dirty=false;previous=-1;lastLetterPhase=-1;
  }
  function reset(){
    cards.forEach(el=>{el.style.removeProperty('transform');el.style.removeProperty('opacity');el.style.removeProperty('visibility');el.style.removeProperty('pointer-events');el.inert=false;});
    letters.forEach(el=>{el.style.removeProperty('transform');el.style.removeProperty('opacity');});
    meta.style.removeProperty('visibility');meta.style.removeProperty('opacity');
    meta.inert=false;stack.style.opacity=0;stack.style.visibility='hidden';veil.style.opacity=0;
    previous=-1;lastLetterPhase=-1;dirty=true;
  }
  function refreshMode(){
    const next=!isCalm();
    if(next===running&&section.classList.contains('bomnal-running')===next)return;
    running=next;section.classList.toggle('bomnal-running',next);
    if(footer){footer.classList.toggle('bomnal-linked-footer',next);footer.classList.toggle('bomnal-footer-live',!next);if(!next){footer.inert=false;footer.style.removeProperty('--bomnal-overlap');footer.style.removeProperty('--bomnal-footer-opacity');}else{footer.style.setProperty('--bomnal-overlap',stage.clientHeight+'px');}}
    reset();if(!next){video.pause();activePreview=false;}
    queue();
  }
  function preview(should){
    if(should&&!activePreview){activePreview=true;if(!manual){video.muted=true;video.play().catch(()=>{});}}
    if(!should&&activePreview){activePreview=false;video.pause();}
  }
  video.addEventListener('pointerdown',()=>{manual=true;});
  video.addEventListener('keydown',()=>{manual=true;});
  function showFooter(alpha){
    if(!footer)return;
    footer.style.setProperty('--bomnal-footer-opacity',alpha.toFixed(3));
    const live=alpha>.88;footer.classList.toggle('bomnal-footer-live',live);footer.inert=!live;
  }
  function paint(){
    raf=0;
    if(!running)return;
    const r=section.getBoundingClientRect();
    const viewport=window.innerHeight,visible=r.bottom>0&&r.top<viewport;
    if(!visible){preview(false);if(!video.paused)video.pause();showFooter(r.bottom<=0?1:0);wasVisible=false;return;}
    if(!wasVisible){dirty=true;wasVisible=true;}
    if(dirty||!dimensions)measure();
    const d=dimensions,header=d.header,
       p=sat((header-r.top)/Math.max(1,r.height-d.h));
    if(Math.abs(p-previous)<.0001)return;
    previous=p;
    const gather=smooth(p,.58,.81),turn=smooth(p,.79,.94),finish=smooth(p,.94,1);
    cards.forEach((el,i)=>{
      const rise=i===0?1:smooth(p,.025+i*.057,.13+i*.057);
      const focus=smooth(p,.015+i*.057,.07+i*.057)*(1-smooth(p,.07+i*.057,.17+i*.057));
      const pos=d.c[i],sign=i%2?-1:1;
      const dx=pos.dx*gather+sign*(1-rise)*d.w*.055,
        dy=pos.dy*gather+(1-rise)*Math.min(160,d.h*.20);
      const targetScale=Math.min(d.sw/Math.max(pos.w,1),d.sh/Math.max(pos.h,1));
      const zoom=(1+.08*focus-.14*(1-rise))*(1-gather)+targetScale*gather;
      const rotation=sign*(1-rise)*11+sign*(Math.sin(gather*Math.PI)*8);
      const alpha=rise*(1-smooth(p,.76,.823));
      set(el,'transform','translate3d('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px,0) rotateZ('+rotation.toFixed(2)+'deg) scale('+zoom.toFixed(3)+')');
      set(el,'opacity',alpha.toFixed(3));set(el,'visibility',alpha>.015?'visible':'hidden');
      const inactive=rise<.8||gather>.06;el.inert=inactive;set(el,'pointerEvents',inactive?'none':'auto');
    });
    // Every grapheme follows its own trajectory; layout is measured only once per resize.
    const letterPhase=sat((p-.55)/.28);
    if(letterPhase!==lastLetterPhase){
      lastLetterPhase=letterPhase;
      for(let i=0;i<letters.length;i++){
        const el=letters[i],pos=d.l[i],start=.555+(i%19)*.0025,q=smooth(p,start,.797+(i%9)*.0025);
        const scale=1-.84*q,opacity=1-smooth(q,.74,1);
        set(el,'transform','translate3d('+(pos.dx*q).toFixed(1)+'px,'+(pos.dy*q).toFixed(1)+'px,0) scale('+scale.toFixed(3)+')');
        set(el,'opacity',opacity.toFixed(3));
      }
    }
    const ma=1-smooth(p,.51,.65);set(meta,'opacity',ma.toFixed(3));set(meta,'visibility',ma>.02?'visible':'hidden');meta.inert=ma<.4;
    const footerAlpha=smooth(p,.91,.995);showFooter(footerAlpha);
    const stackAlpha=smooth(p,.74,.81)*(1-footerAlpha),zoom=1+finish*Math.min(1.05,(d.h*.88/d.sh)-1);
    set(stack,'opacity',stackAlpha.toFixed(3));set(stack,'visibility',stackAlpha>.015?'visible':'hidden');
    set(flip,'transform','rotateY('+(turn*180).toFixed(2)+'deg) scale('+Math.max(1,zoom).toFixed(3)+')');
    set(veil,'opacity',smooth(p,.84,1).toFixed(3));
    const playZone=p>=.265&&p<.58&&r.top<viewport*.58&&r.bottom>header;
    preview(playZone);if(gather>.06&&!video.paused)video.pause();
  }
  function queue(){if(!raf)raf=requestAnimationFrame(paint);}
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',()=>{dirty=true;queue();},{passive:true});
  document.fonts?.ready.then(()=>{dirty=true;queue();});
  if('ResizeObserver' in window){new ResizeObserver(()=>{dirty=true;queue();}).observe(stage);}
  new MutationObserver(refreshMode).observe(document.body,{attributes:true,attributeFilter:['class']});
  reduced.addEventListener('change',refreshMode);short.addEventListener('change',refreshMode);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){video.pause();activePreview=false;}else queue();});
  // In motion-off mode the native controls behave normally, without any scroll interception.
  refreshMode();queue();
})();
