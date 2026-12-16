/* Source-backed match-start cue. No game/task control and no persistent graphics loop. */
(()=>{
 const assets=globalThis.HubMeleeStartAssets;
 if(!assets)return;
 function sample(tracks,type,time,fallback=0){
  const keys=tracks?.find(t=>t.type===type)?.keyframes;if(!keys?.length)return fallback;
  let k=keys[0];for(const next of keys){if(next.time>time)break;k=next;}
  return k.kind==='Linear'&&k.duration>0?k.p0+(k.p1-k.p0)*Math.min(1,Math.max(0,(time-k.time)/k.duration)):k.p0;
 }
 // An accepted start only arms the cue. A presented frame begins the complete sequence.
 function createMachine(){let state='idle',generation=0;return{
  get state(){return state},begin(id){generation=id;state='armed'},
  frame(id){if(state!=='armed'||id!==generation)return false;state='ready';return true},
  go(){if(state!=='ready')return false;state='go';return true},
  cancel(){state='idle'},finish(){state='idle'}
 };}
 function preload(){
  if(globalThis.HubMeleeStartImages)return globalThis.HubMeleeStartImages;
  const pending=Promise.all(Object.entries(assets).map(async([name,model])=>{
   const entries=await Promise.all(Object.entries(model.images).map(async([id,b64])=>{
    const blob=new Blob([Uint8Array.from(atob(b64),c=>c.charCodeAt(0))],{type:'image/png'});
    let image;
    if(typeof createImageBitmap==='function')image=await createImageBitmap(blob);
    else{const url=URL.createObjectURL(blob);try{image=new Image();image.src=url;await image.decode();}finally{URL.revokeObjectURL(url)}}
    return[id,image];
   }));
   return[name,Object.fromEntries(entries)];
  })).then(Object.fromEntries);
  globalThis.HubMeleeStartImages=pending;pending.catch(()=>{if(globalThis.HubMeleeStartImages===pending)delete globalThis.HubMeleeStartImages});return pending;
 }
 function create(host){
  const machine=createMachine(),overlay=document.createElement('div'),canvas=document.createElement('canvas'),status=document.createElement('span');
  overlay.className='melee-start-cue';overlay.hidden=true;canvas.width=640;canvas.height=480;canvas.setAttribute('aria-hidden','true');status.className='melee-start-status';status.setAttribute('role','status');overlay.append(canvas,status);host.append(overlay);
  const ctx=canvas.getContext('2d'),scratch=document.createElement('canvas'),paint=scratch.getContext('2d');
  let images,raf=0,timer=0,epoch=0,started=0,last=-1,lastPhase='',frameSeen=false;
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  function render(name,time){
   const model=assets[name],root=model.rows[0].translation;ctx.clearRect(0,0,640,480);
   for(const row of model.rows){
    let [x,y,z]=row.translation; x=sample(row.tracks,5,time,x);y=sample(row.tracks,6,time,y);z=sample(row.tracks,7,time,z);
    if(row!==model.rows[0]){x+=root[0];y+=root[1];z+=root[2]}
    // Fit the fullscreen source rush to an embedded viewer: preserve its timing
    // and rebound, but reduce forward travel so the complete GO stays visible.
    if(name==='go'&&z>0)z*=8/56.51063919067383;
    const sy=240/Math.tan(41.539*Math.PI/360)/Math.max(1,64-z),sx=sy*(640/480)/1.216667;
    const project=v=>[320+(v[0]+x)*sx,240-(v[1]+y)*sy];
    for(const mesh of row.meshes){
     const points=mesh.vertices.map(project),tl=points[1],tr=points[3],bl=points[0];
     let image=images[name][mesh.frames[Math.round(sample(mesh.textureTracks,1,time))]||mesh.image];
     ctx.save();
     if(image){
      const rgb=['r','g','b'].map((c,i)=>Math.round(255*sample(mesh.tracks,i+4,time,mesh.color[c])));
      if(rgb.some(v=>v!==255)){
       scratch.width=image.width;scratch.height=image.height;paint.drawImage(image,0,0);paint.globalCompositeOperation='multiply';paint.fillStyle=`rgb(${rgb.join(',')})`;paint.fillRect(0,0,scratch.width,scratch.height);paint.globalCompositeOperation='destination-in';paint.drawImage(image,0,0);paint.globalCompositeOperation='source-over';image=scratch;
      }
      ctx.setTransform((tr[0]-tl[0])/image.width,(tr[1]-tl[1])/image.width,(bl[0]-tl[0])/image.height,(bl[1]-tl[1])/image.height,tl[0],tl[1]);
      // Source bar translation uses clamp-to-edge, not an invented countdown fill.
      ctx.beginPath();ctx.rect(0,0,image.width,image.height);ctx.clip();
      const shift=sample(mesh.textureTracks,2,time)*image.width;
      ctx.drawImage(image,-shift,0);if(shift>0)ctx.drawImage(image,image.width-1,0,1,image.height,image.width-shift,0,shift,image.height);
     }else{ctx.beginPath();ctx.moveTo(...points[0]);for(const i of[1,3,2])ctx.lineTo(...points[i]);ctx.closePath();ctx.fillStyle='#000';ctx.fill()}
     ctx.restore();
    }
   }
  }
  function cancel(){epoch++;window.cancelAnimationFrame(raf);clearTimeout(timer);machine.cancel();overlay.hidden=true;host.removeAttribute('data-start-cue');status.textContent='';ctx.clearRect(0,0,640,480)}
  function tick(now){
   if(!['ready','go'].includes(machine.state)||document.hidden||!host.isConnected){cancel();return;}
   const elapsed=(now-started)*.06;
   if(elapsed>=assets.ready.endFrame+assets.go.endFrame){cancel();return;}
   const name=elapsed>=assets.ready.endFrame?'go':'ready';
   const frame=elapsed-(name==='go'?assets.ready.endFrame:0);
   // One continuous source clock: render GO on the very frame READY ends.
   // Carry overshoot instead of restarting the clock or waiting on another network frame.
   // GO's three-frame entrance needs every source frame, not a 30fps throttle.
   if(name!==lastPhase||Math.floor(frame)!==last){
    render(name,reduced()?(name==='go'?7:0):frame);last=Math.floor(frame);lastPhase=name;
    if(name==='go')machine.go();
    status.textContent=name==='go'?'Go!':'Ready';
   }
   raf=requestAnimationFrame(tick);
  }
  function start(){
   if(!images||!frameSeen||machine.state!=='armed')return;
   if(document.hidden||!host.isConnected){cancel();return;}
   machine.frame(current);clearTimeout(timer);started=performance.now();last=-1;lastPhase='';
   host.setAttribute('data-start-cue','playing');overlay.hidden=false;
   tick(started);
   timer=setTimeout(cancel,(assets.ready.endFrame+assets.go.endFrame)/60*1000+1000);
  }
  let current=0;
  return {preload,cancel,async previewFrame(frame){
    cancel();const version=epoch;
    try{images=await preload()}catch{return;}
    if(version!==epoch)return;
    const name=frame>=assets.ready.endFrame?'go':'ready';
    render(name,frame-(name==='go'?assets.ready.endFrame:0));
    overlay.hidden=false;status.textContent=name==='go'?'Go!':'Ready';
   },frameReady(id){if(id!==current||machine.state!=='armed')return;frameSeen=true;start()},
   async begin(id){
    cancel();current=id;images=null;frameSeen=false;machine.begin(id);const version=epoch;
    // Armed is invisible and has no rendering loop; loading text owns this state.
    timer=setTimeout(cancel,120000);
    try{images=await preload()}catch{if(version===epoch)cancel();return;}
    if(version!==epoch)return;
    start();
   },get state(){return machine.state}
  };
 }
 window.HubPlaytestStart={create,preload,createMachine,sample};
 const button=document.getElementById('style-start-preview'),host=document.getElementById('style-start-sample');
 if(button&&host){const cue=create(host);let version=0;
  const scrub=document.getElementById('style-start-frame');
  scrub?.addEventListener('input',()=>cue.previewFrame(Number(scrub.value)));
button.addEventListener('click',async()=>{const id=++version;await cue.begin(id);cue.frameReady(id)});document.addEventListener('visibilitychange',()=>{if(document.hidden)cue.cancel()});window.addEventListener('hashchange',()=>cue.cancel())}
})();
