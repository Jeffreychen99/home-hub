/* Shared Home Hub controls: preserve the control itself, its listeners and text updates. */
(() => {
 if(window.hubControlsInstalled)return;window.hubControlsInstalled=true;
 // A click inside the already-focused panel does not reset :focus-visible
 // in Chrome. Track pointer input separately for the panel outline only.
 let pointerPanel;
 function clearPanelPointerFocus(){
  pointerPanel?.removeAttribute('data-pointer-focused');
  pointerPanel=undefined;
 }
 document.addEventListener('pointerdown',event=>{
  clearPanelPointerFocus();
  pointerPanel=event.target.closest?.('.app-screen');
  pointerPanel?.setAttribute('data-pointer-focused','');
 },true);
 document.addEventListener('keydown',clearPanelPointerFocus,true);
 const selector='button:not(.feature-card):not(.explain-number):not(.sort-column):not(.category-toggle),a.button,a.brand,.app-tabs>a,.codex-toolbar>a,.upload-label';
 let sequence=0;
 const ids=new WeakMap(),artwork=new WeakMap(),labels=new WeakMap();
 function draw(control){
  const height=control.clientHeight,width=control.clientWidth;
  if(!height||!width||control.classList.contains('hub-compact')||control.classList.contains('hub-utility-tool'))return;
  let art=control.querySelector(':scope>.hub-control-art')||artwork.get(control);
  const {w,c,outer,hole,counter}=HubMelee.geometry(width,height);if(w<150)return;
  if(!ids.has(control))ids.set(control,'hub-control-'+(++sequence));
  const id=ids.get(control);
  if(!art){art=document.createElementNS('http://www.w3.org/2000/svg','svg');art.setAttribute('class','hub-control-art');art.setAttribute('aria-hidden','true');art.setAttribute('focusable','false');artwork.set(control,art);}if(art.parentElement!==control)control.prepend(art);
  const key=`${width}:${height}`;if(art.dataset.size===key)return;art.dataset.size=key;
  art.setAttribute('viewBox',`0 0 ${w} 100`);
  art.innerHTML=`<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="${w+40}" height="140"><rect x="-20" y="-20" width="${w+40}" height="140" fill="white"/><path d="${hole} ${counter}" fill="black"/></mask><linearGradient id="${id}-fade" x1="0" y1="8" x2="0" y2="92" gradientUnits="userSpaceOnUse"><stop stop-color="#99752b" stop-opacity=".1"/><stop offset=".12" stop-color="#99752b"/><stop offset=".88" stop-color="#99752b"/><stop offset="1" stop-color="#99752b" stop-opacity=".1"/></linearGradient></defs><path class="hc-surface" d="${outer}"/><path class="hc-fill" d="M46 17H${c-2}V83H28L14 63Z"/><g mask="url(#${id})"><path class="hc-aura" fill-rule="evenodd" d="${outer} ${hole} ${counter}"/></g><path class="hc-rim" fill="url(#${id}-fade)" fill-rule="evenodd" d="${outer} ${hole} ${counter}"/><circle class="hc-halo" cx="${c}" cy="50" r="35"/>${HubMelee.rings(c,"hc-waves","hc-wave-image")}<path class="hc-glint" d="M28 83L14 63L46 17H${c}"/>`;
  art.querySelector('.hc-rim').style.setProperty('--hc-idle',`url(#${id}-fade)`);
 }
 const resize=new ResizeObserver(entries=>entries.forEach(({target})=>draw(target)));
 function decorate(control){
   if(control.matches('.screen-nav>button,.finance-tabs>a:not(.hub-return)'))control.classList.add('hub-nav-tab');
   if(control.closest('.feature-menu')||control.matches('.account-name-editor>button,.melee-row,.hub-utility-tool,.melee-back'))return;
   if(!control.classList.contains('hub-control')){
    const compact=(control.textContent.trim().length<3||control.matches('.account-name-editor>button,.melee-row,.hub-utility-tool,.melee-back'));
    control.classList.add('hub-control');if(compact)control.classList.add('hub-compact');
    if(/^(kill playtest|stop|delete|remove|cancel)/i.test(control.textContent.trim()))control.classList.add('hub-danger');
    resize.observe(control);
   }
   if(!control.classList.contains('hub-compact')){for(const node of [...control.childNodes]){if(node.nodeType===Node.TEXT_NODE&&node.textContent.trim()){const label=labels.get(control)||document.createElement('span');label.className='hub-control-label';if(label.textContent!==node.textContent)label.textContent=node.textContent;labels.set(control,label);node.replaceWith(label);}}}
   draw(control);
 }
 function scan(){document.querySelectorAll(selector).forEach(decorate);}
 let pending=false;
 new MutationObserver(records=>{
  for(const record of records){
   // Repair legacy whole-control writes before the browser can present a blank frame.
   const control=record.target.closest?.('.hub-control');
   if(control?.isConnected&&!record.target.closest?.('.hub-control-art'))decorate(control);
   for(const node of record.removedNodes){if(node.nodeType===Node.ELEMENT_NODE&&!node.isConnected){if(node.classList.contains('hub-control'))resize.unobserve(node);node.querySelectorAll('.hub-control').forEach(e=>resize.unobserve(e));}}
  }
  if(records.every(r=>r.target.closest?.('.hub-control-art')))return;
  if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;scan()});}
 }).observe(document.body,{childList:true,subtree:true});
 scan();
})();

// Optional local-asset renderer; CSS remains available if graphics initialization fails.
(() => {
 if(document.querySelector('script[data-melee-background]'))return;
 const current=document.currentScript;if(!current)return;
 const script=document.createElement('script');script.src=new URL('melee-background.js',current.src).href;script.dataset.meleeBackground='true';document.head.append(script);
})();

/* Original rigid-mesh sprite adapter. Text and controls remain accessible DOM. */
(()=>{
 let fontReady=0;
 const fitCache=new WeakMap();
 const fit=e=>{
  const title=e.querySelector('.feature-card h2');
  const label=title||e.querySelector(':scope>.hub-control-label');
  if(!label||!e.clientWidth)return;
  const computed=typeof getComputedStyle==='function'?getComputedStyle(e):null;
  const left=parseFloat(computed?.paddingLeft)||0,right=parseFloat(computed?.paddingRight)||0;
  const key=[e.clientWidth,e.clientHeight,label.textContent,fontReady,left,right].join(':');
  if(fitCache.get(e)===key)return;
  const available=Math.max(1,e.clientWidth-e.clientHeight*(title?1.2:1.65)-6);
  const width=label.scrollWidth;
  if(!width)return;
  const scale=Math.min(title ? .96 : 1,available/width);
  e.style.setProperty(title?'--native-label-fit':'--native-control-fit',scale);
  if(!title)e.style.setProperty('--native-control-shift',(-e.clientHeight*.175-(left-right)/2)+'px');
  fitCache.set(e,key);
 };

 const inView=new Set(),visibility=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)inView.add(e.target);else inView.delete(e.target);}}),cache=new Map();let cachePixels=0;
 const controls=new Map(),selected=e=>e.matches('.is-selected,[aria-selected=true],[aria-current=page],[aria-current=true],[aria-pressed=true],[aria-expanded=true],.hub-control:hover:not(:disabled),.hub-control:focus-visible');
 let interactionPending=false;
 const resize=new ResizeObserver(entries=>{for(const {target,contentRect}of entries){const s=controls.get(target);if(s){s.w=target.clientWidth;s.h=target.clientHeight;s.frame=-1;fit(target);}}});
 function scan(){for(const [e,s]of controls)if(!e.isConnected||e.matches('.melee-row,.hub-utility-tool,.melee-back')){s.canvas.remove();e.classList?.remove('native-art-ready');resize.unobserve(e);visibility.unobserve(e);inView.delete(e);controls.delete(e);}document.querySelectorAll('.feature-card,.hub-control:not(.hub-compact):not(.melee-row):not(.hub-utility-tool):not(.melee-back)').forEach(e=>{const old=controls.get(e);if(old){if(!old.canvas.isConnected)e.prepend(old.canvas);fit(e);return;}const art=document.createElement('canvas');art.className='native-button-art';art.width=art.height=0;art.setAttribute('aria-hidden','true');e.prepend(art);e.classList?.remove('native-art-ready');controls.set(e,{canvas:art,w:e.clientWidth,h:e.clientHeight,frame:-1});resize.observe(e);visibility.observe(e);fit(e);});}
 const interaction=event=>{const control=event.target?.closest?.('.hub-control,.feature-card');if(controls.has(control))interactionPending=true;};
 for(const type of ['pointerover','pointerout','focusin','focusout','click','keydown'])document.addEventListener?.(type,interaction,true);
 let pending=false;new MutationObserver(records=>{
  for(const record of records){
   if(record.type==='attributes'){if(controls.has(record.target))interactionPending=true;continue;}
   const control=record.target?.closest?.('.hub-control,.feature-card'),state=controls.get(control);
   if(state&&control.isConnected&&!state.canvas.isConnected)control.prepend(state.canvas);
  }
  if(records.length&&records.every(r=>r.type==='attributes'))return;
  if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;scan();});}
 }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-expanded','aria-selected','aria-current','aria-pressed','class','disabled']});scan();
 function commit(e,s,active){
  if(s.active!==active){e.setAttribute?.('data-native-selected',String(active));s.active=active;}
  if(!s.painted){e.classList?.add('native-art-ready');s.painted=true;globalThis.HubUIReady?.settle();}
 }
 let last=0;
 const epoch=performance.now(),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const phone=matchMedia('(max-width: 700px) and (pointer: coarse)');
 function paint(now){requestAnimationFrame(paint);if(!interactionPending&&now-last<1000/(phone.matches?20:30))return;interactionPending=false;last=now;const image=document.body?.dataset.meleePresentation==='fallback'?null:globalThis.HubMelee?.buttonSheet;if(!image||document.hidden)return;const phase=reduced.matches?0:Math.floor((now-epoch)*.06)%50;
  for(const [e,s]of controls){if(!inView.has(e)||!s.w||!s.h)continue;const count=globalThis.HubMelee.buttonFrames||50,active=selected(e),frame=(active?count:0)+(phone.matches&&!active?0:Math.floor(phase*count/50)),dpr=Math.min(devicePixelRatio||1,phone.matches?3:2),w=Math.round(s.w*dpr),h=Math.round(s.h*dpr);if(frame===s.frame&&s.canvas.width===w&&s.canvas.height===h)continue;s.frame=frame;if(s.canvas.width!==w||s.canvas.height!==h){s.canvas.width=w;s.canvas.height=h;}const ctx=s.canvas.getContext('2d',{colorSpace:globalThis.HubMelee.buttonColorSpace||'srgb'});if(!ctx)continue;const key=`${w}:${h}:${frame>=count}`;let cached=cache.get(key);
   if(!cached){const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;cached={canvas,frame:-1};while(cachePixels+w*h>3000000&&cache.size){const [oldKey,old]=cache.entries().next().value;cache.delete(oldKey);cachePixels-=old.canvas.width*old.canvas.height;old.canvas.width=old.canvas.height=0;}if(w*h<=3000000){cache.set(key,cached);cachePixels+=w*h;}}
   const rc=cached.canvas.getContext('2d',{colorSpace:globalThis.HubMelee.buttonColorSpace||'srgb'});
   if(cached.frame!==frame&&rc)rc.clearRect(0,0,w,h);
   if(cached.frame===frame||(rc&&globalThis.HubMelee.paintButton?.(rc,w,h,frame))){cached.frame=frame;ctx.clearRect(0,0,w,h);ctx.drawImage(cached.canvas,0,0);commit(e,s,active);continue;}
   ctx.clearRect(0,0,w,h);const scale=Math.min(h/150,w/360),left=Math.round(140*scale),right=Math.round(188*scale),mid=w-left-right,y=Math.floor(frame/10)*150,sourceX=frame%10*768;
   ctx.imageSmoothingEnabled=true;ctx.globalCompositeOperation='copy';const slice=(sx,sw,x,width)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,width,h);ctx.clip();ctx.drawImage(image,sourceX+sx,y,sw,150,x,0,width,h);ctx.restore();};slice(0,140,0,left);slice(140,440,left,Math.max(0,mid));slice(580,188,w-right,right);commit(e,s,active);
  }
 }
 document.fonts.ready.then(()=>{fontReady++;for(const e of controls.keys())fit(e);});
 requestAnimationFrame(paint);
})();
