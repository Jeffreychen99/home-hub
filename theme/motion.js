/* Shared Home Hub motion: source-backed geometry, clocks and camera response. */
(() => {
 const clamp=(value,min=-1,max=1)=>Math.max(min,Math.min(max,value));
 function axisAngle(input){const x=clamp(input);return Math.abs(x)<=.4?0:30*(x-Math.sign(x)*.4)/.6;}
 function loopFrame(frame,{start,end,loop}){if(frame<start)return start;if(loop==null)return Math.min(frame,end);return frame<end?frame:loop+(frame-end)%(end-loop);}
 function geometry(width,height){const w=width/height*100,c=w-50;return {w,c,outer:`M42 8H${c}A42 42 0 0 1 ${c} 92H24L5 64Z`,hole:`M46 17H${c}A33 33 0 0 1 ${c+4} 82.8V94H${c-1}V68C${c+23} 64 ${c+23} 32 ${c-2} 31V83H28L14 63Z`,counter:`M${c+4} 43V55C${c+12} 53 ${c+12} 45 ${c+4} 43Z`};}
 function keyValue(keys,time){let k=keys[0];for(const next of keys){if(next.time>time)break;k=next;}if(!k)return 0;if(k.kind==='Constant')return k.p0;const t=clamp(k.duration?(time-k.time)/k.duration:1,0,1);if(k.kind==='Linear')return k.p0+(k.p1-k.p0)*t;return (2*t*t*t-3*t*t+1)*k.p0+(t*t*t-2*t*t+t)*k.d0+(-2*t*t*t+3*t*t)*k.p1+(t*t*t-t*t)*k.d1;}
 const api={axisAngle,loopFrame,geometry,keyValue,camera:{pitch:0,yaw:0},target:{pitch:0,yaw:0}};
 api.ringTracks=[[{"kind":"Linear","time":0,"duration":59,"p0":0.149993896484375,"p1":0},{"kind":"Linear","time":59,"duration":59,"p0":0,"p1":0},{"kind":"Linear","time":118,"duration":1,"p0":0,"p1":0.249969482421875},{"kind":"Linear","time":119,"duration":50,"p0":0.249969482421875,"p1":0},{"kind":"Linear","time":169,"duration":49,"p0":0,"p1":0},{"kind":"Linear","time":218,"duration":1,"p0":0,"p1":0.25},{"kind":"Linear","time":219,"duration":50,"p0":0.25,"p1":0},{"kind":"Constant","time":269,"p0":0}],[{"kind":"Linear","time":0,"duration":29,"p0":0.029998779296875,"p1":0},{"kind":"Constant","time":29,"p0":0},{"kind":"Linear","time":60,"duration":50,"p0":0.20831298828125,"p1":0},{"kind":"Linear","time":110,"duration":39,"p0":0,"p1":0},{"kind":"Linear","time":149,"duration":1,"p0":0,"p1":0.249969482421875},{"kind":"Linear","time":150,"duration":60,"p0":0.249969482421875,"p1":0},{"kind":"Linear","time":210,"duration":39,"p0":0,"p1":0},{"kind":"Linear","time":249,"duration":1,"p0":0,"p1":0.249969482421875},{"kind":"Linear","time":250,"duration":60,"p0":0.249969482421875,"p1":0},{"kind":"Constant","time":310,"p0":0}],[{"kind":"Linear","time":0,"duration":59,"p0":0.149993896484375,"p1":0},{"kind":"Constant","time":59,"p0":0},{"kind":"Linear","time":70,"duration":10,"p0":0.041656494140625,"p1":0},{"kind":"Linear","time":80,"duration":40,"p0":0,"p1":0},{"kind":"Linear","time":120,"duration":0,"p0":0,"p1":0.249969482421875},{"kind":"Linear","time":120,"duration":60,"p0":0.249969482421875,"p1":0},{"kind":"Linear","time":180,"duration":38,"p0":0,"p1":0},{"kind":"Linear","time":218,"duration":2,"p0":0,"p1":0.249969482421875},{"kind":"Linear","time":220,"duration":60,"p0":0.249969482421875,"p1":0},{"kind":"Constant","time":280,"p0":0}]];
 globalThis.HubMelee=api;
 if(typeof document==='undefined')return;
 const base=document.currentScript?.src||location.href;api.ringURL=new URL('melee-assets/ring.png',base).href;
 api.rings=(center,groupClass,waveClass)=>`<g class="${groupClass}" transform="translate(${center} 50)">${[0,1,2].map(i=>`<image class="${waveClass}" data-ring="${i}" x="-36" y="-36" width="72" height="72" href="${api.ringURL}"/>`).join('')}</g>`;
 api.setPointer=(x,y)=>{api.target.yaw=axisAngle(x?Math.sign(x)*(.4+.6*Math.abs(clamp(x))):0);api.target.pitch=axisAngle(y?Math.sign(y)*(.4+.6*Math.abs(clamp(y))):0);};
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let last=performance.now(),cameraFrame=0;
 const pointer=api.setPointer;api.setPointer=(x,y)=>{pointer(x,y);wakeCamera();};
 let previousStage=null,previousTransform='';
 function wakeCamera(){if(!cameraFrame&&!document.hidden){last=performance.now();cameraFrame=requestAnimationFrame(cameraStep);}}
 function cameraStep(now){cameraFrame=0;const dt=Math.min(Math.max((now-last)/1000,.001),.1);last=now;
  for(const axis of ['pitch','yaw']){const target=reduced.matches?0:api.target[axis];api.camera[axis]+=(target-api.camera[axis])*(1-Math.exp(-dt*12));if(Math.abs(api.camera[axis]-target)<.001)api.camera[axis]=target;}
  const stage=window.HubFeatures?.scene()?.root||(document.body.dataset.activeView==='codex'?document.querySelector('#chat'):null)||document.querySelector('#app-content')||document.querySelector('main');
  if(stage){if(!stage.classList.contains('melee-camera-stage'))stage.classList.add('melee-camera-stage');
   let transform='none';
   if(!reduced.matches&&(api.camera.pitch||api.camera.yaw)){const p=api.camera.pitch*Math.PI/180,y=api.camera.yaw*Math.PI/180,cp=Math.cos(p),sp=Math.sin(p),cy=Math.cos(y),sy=Math.sin(y);const matrix=[cy,sy*sp,sy*cp,0,0,cp,-sp,0,-sy,cy*sp,cy*cp,0,0,0,0,1];const distance=stage.clientHeight/(2*Math.tan(41.53899765*Math.PI/360));transform=`perspective(${distance}px) matrix3d(${matrix.join(',')})`;}
   if(stage!==previousStage||transform!==previousTransform){stage.style.setProperty('--menu-camera',transform);previousStage=stage;previousTransform=transform;}
  }
  if(!document.hidden&&['pitch','yaw'].some(axis=>api.camera[axis]!== (reduced.matches?0:api.target[axis])))cameraFrame=requestAnimationFrame(cameraStep);
 }
 window.addEventListener('resize',wakeCamera);window.addEventListener('hashchange',wakeCamera);document.addEventListener('visibilitychange',wakeCamera);reduced.addEventListener('change',wakeCamera);
 wakeCamera();document.body.classList.add('melee-motion-ready');
 const selected=e=>e.matches('.is-selected,[aria-current=page],[aria-current=true],[aria-selected=true],[aria-pressed=true]');
 const motionRoots=new Set([document]);
 api.watchRoot=root=>{motionRoots.add(root);const observer=new MutationObserver(()=>watch());observer.observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['class','aria-current','aria-selected','aria-pressed']});watch();return ()=>{observer.disconnect();motionRoots.delete(root);for(const a of timelines)if(a.effect?.target?.getRootNode()===root){a.cancel();timelines.delete(a)}}};api.refreshMotion=()=>watch();
 const ringAnimations=new WeakMap(),known=new WeakMap(),epoch=performance.now(),timelines=new Set();
 reduced.addEventListener('change',()=>{for(const a of timelines){if(!a.effect?.target?.isConnected){a.cancel();timelines.delete(a);}else if(reduced.matches)a.pause();else a.play();}});
 function watch(){for(const a of timelines)if(!a.effect?.target?.isConnected){a.cancel();timelines.delete(a);}
 [...motionRoots].flatMap(root=>[...root.querySelectorAll('.feature-card,.hub-control')]).forEach(control=>{
  const was=known.get(control),is=selected(control)&&control.getClientRects().length>0;if(was===undefined||was!==is){known.set(control,is);control.dataset.motionState=is?'selected':'idle';
   if(is&&was===false&&!reduced.matches){const rim=control.querySelector('.continuous-rim,.hc-rim');rim?.animate([{opacity:.65},{opacity:1}],{duration:10/60*1000,easing:'linear'});}
  }
  control.querySelectorAll('[data-ring]').forEach(ring=>{
   if(!is){const old=ringAnimations.get(ring);if(old){old.cancel();timelines.delete(old);ringAnimations.delete(ring);delete ring.dataset.motionBound;}return;}
   if(ring.dataset.motionBound)return;ring.dataset.motionBound='true';const keys=api.ringTracks[Number(ring.dataset.ring)];
   const frames=Array.from({length:201},(_,i)=>{const scale=keyValue(keys,50+i)/.25*2.15;return {offset:i/200,transform:`scale(${Math.max(0,scale)})`,opacity:scale>.005?1:0};});
   const animation=ring.animate(frames,{duration:200/60*1000,iterations:Infinity,easing:'linear'});animation.currentTime=performance.now()-epoch;timelines.add(animation);ringAnimations.set(ring,animation);if(reduced.matches)animation.pause();
  });
 });}
 let pending=false;new MutationObserver(records=>{if(records.every(r=>r.type==='attributes'&&r.attributeName==='data-motion-state'))return;if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;watch();})}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','aria-current','aria-selected','aria-pressed']});
 // A panel transition has an explicit exit, entrance, then idle phase.
 const panel=document.querySelector('.menu-preview'),pane=panel?.querySelector('.preview-pane');let transition=0;
 if(panel&&pane){new MutationObserver(()=>{const ticket=++transition;pane.getAnimations().forEach(a=>a.cancel());panel.dataset.motionState='exit';if(reduced.matches){panel.dataset.motionState='idle';return;}
  const exit=pane.animate([{opacity:1},{opacity:0}],{duration:5/60*1000,fill:'forwards'});
  exit.finished.then(()=>{if(ticket!==transition)return;panel.dataset.motionState='enter';exit.cancel();const enter=pane.animate([{opacity:0,translate:'12px 0'},{opacity:1,translate:'0 0'}],{duration:50/60*1000,easing:'cubic-bezier(.18,.8,.25,1)',fill:'both'});enter.finished.then(()=>{if(ticket===transition){panel.dataset.motionState='idle';enter.cancel();}}).catch(()=>{});}).catch(()=>{});
 }).observe(panel,{attributes:true,attributeFilter:['data-feature']});}
 watch();
})();
