import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('./playtest-start.js',import.meta.url),'utf8'),assets=readFileSync(new URL('./melee-start-assets.js',import.meta.url),'utf8');
function setup(reduced=false){let now=0,id=0;const frames=new Map(),timers=new Map(),draws=[];
 const ctx={clearRect(){},save(){},restore(){},setTransform(...args){draws.push(args)},drawImage(){},fillRect(){},rect(){},clip(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},fill(){}};
 const el=()=>({hidden:false,isConnected:true,attributes:new Map(),append(...children){this.children=children},setAttribute(n,v){this.attributes.set(n,v)},removeAttribute(n){this.attributes.delete(n)},getContext:()=>ctx});
 const document={hidden:false,getElementById:()=>null,createElement:el};
 const context=vm.createContext({document,window:{},matchMedia:()=>({matches:reduced}),performance:{now:()=>now},requestAnimationFrame:fn=>{frames.set(++id,fn);return id},setTimeout:(fn,delay)=>{timers.set(++id,{fn,at:now+delay});return id},clearTimeout:i=>timers.delete(i),console});
 context.window.cancelAnimationFrame=i=>frames.delete(i);vm.runInContext(assets,context);
 const images=Object.fromEntries(Object.entries(context.HubMeleeStartAssets).map(([n,m])=>[n,Object.fromEntries(Object.keys(m.images).map(k=>[k,{width:280,height:84}]))]));context.HubMeleeStartImages=Promise.resolve(images);vm.runInContext(source,context);
 return{api:context.window.HubPlaytestStart,document,frames,timers,draws,host:el(),tick(ms){now=ms;for(const [id,t]of timers)if(t.at<=now){timers.delete(id);t.fn();}const callbacks=[...frames.values()];frames.clear();for(const fn of callbacks)fn(now)}};
}
test('only a newly armed session can start READY; old/repeated frames never replay',()=>{const {api}=setup(),m=api.createMachine();assert.equal(m.frame(1),false);m.begin(2);assert.equal(m.state,'armed');assert.equal(m.frame(1),false);assert.equal(m.frame(2),true);assert.equal(m.state,'ready');assert.equal(m.frame(2),false);assert.equal(m.go(),true);assert.equal(m.state,'go');m.finish();assert.equal(m.frame(2),false);m.begin(3);m.cancel();assert.equal(m.frame(3),false)});
test('a slow connection has no visible cue or RAF until a game frame is presented',async()=>{const s=setup(),cue=s.api.create(s.host);await cue.begin(2);assert.equal(cue.state,'armed');assert.equal(s.host.children[0].hidden,true);assert.equal(s.frames.size,0);cue.frameReady(1);s.tick(35000);assert.equal(cue.state,'armed');assert.equal(s.host.children[0].hidden,true);cue.frameReady(2);assert.equal(cue.state,'ready');assert.equal(s.host.children[0].hidden,false);assert.equal(s.host.attributes.get('data-start-cue'),'playing');assert.ok(s.draws.length);});
test('READY and GO use one clock with no network-dependent hold or extra frame gap',async()=>{const s=setup(),cue=s.api.create(s.host);await cue.begin(5);cue.frameReady(5);s.tick(1416);assert.equal(cue.state,'ready');const before=s.draws.length;s.tick(1417);assert.equal(cue.state,'go');assert.ok(s.draws.length>before,'GO is drawn on the boundary tick');s.tick(2084);assert.equal(cue.state,'idle');assert.equal(s.frames.size,0);assert.equal(s.timers.size,0);assert.equal(s.host.attributes.has('data-start-cue'),false)});
test('a delayed display frame carries source-time overshoot rather than restarting GO',async()=>{const s=setup(),cue=s.api.create(s.host);await cue.begin(1);cue.frameReady(1);s.tick(1800);assert.equal(cue.state,'go');s.tick(2084);assert.equal(cue.state,'idle')});
test('hidden, stopped and connection timeout paths consume armed/playing cues',async()=>{for(const action of['hide','cancel','timeout']){const s=setup(),cue=s.api.create(s.host);await cue.begin(1);if(action==='hide'){cue.frameReady(1);s.document.hidden=true;s.tick(20)}else if(action==='cancel')cue.cancel();else [...s.timers.values()][0].fn();assert.equal(cue.state,'idle');assert.equal(s.frames.size,0);cue.frameReady(1);assert.equal(cue.state,'idle')}});
test('late asset decoding cannot resurrect a cancelled cue',async()=>{const s=setup(),cue=s.api.create(s.host),pending=cue.begin(1);cue.cancel();await pending;assert.equal(cue.state,'idle');assert.equal(s.frames.size,0)});
test('a frame received while assets decode waits invisibly, then starts the full sequence',async()=>{const s=setup(),cue=s.api.create(s.host),pending=cue.begin(1);cue.frameReady(1);assert.equal(cue.state,'armed');assert.equal(s.host.children[0].hidden,true);await pending;assert.equal(cue.state,'ready');s.tick(1417);assert.equal(cue.state,'go')});
test('reduced motion uses settled GO without close-camera zoom or phase delay',async()=>{const s=setup(true),cue=s.api.create(s.host);await cue.begin(1);cue.frameReady(1);s.tick(1417);const first=s.draws.at(-1);s.tick(1600);assert.deepEqual(s.draws.at(-1),first);s.tick(2084);assert.equal(cue.state,'idle')});
test('source tracks preserve the original camera rush and settled GO',()=>{const s=setup(),d=vm.runInNewContext(assets+'HubMeleeStartAssets');assert.match(d.go.source,/\[4\]/);assert.match(d.ready.source,/\[3\]/);assert.equal(d.ready.endFrame,85);assert.equal(d.go.endFrame,40);assert.ok(s.api.sample(d.go.rows[1].tracks,7,0)>56);assert.ok(Math.abs(s.api.sample(d.go.rows[1].tracks,7,7))<.01);assert.equal(Object.keys(d.ready.images).length,28)});

// Exercise the real frame-presentation hook with a decoded fixture, not a live task.
test('the viewer reveals a decoded image and hides placeholder text before signalling the cue',async()=>{
 const entry=readFileSync(new URL('../public/endless.js',import.meta.url),'utf8');
 const frameSource=entry.slice(entry.indexOf(' async function frame(){'),entry.indexOf(' async function loadCatalog('));
 const frames=[],calls=[],elements={'eo-empty':{hidden:false},'eo-status':{textContent:'Connecting'}},gameImage={hidden:true};
 let presentations=0;
 const context=vm.createContext({watchVisible:()=>true,viewer:true,probeFrame:false,gameFrame:{dataset:{},getBoundingClientRect:()=>({width:800,height:600})},gameImage,frameURL:null,lastFrameAt:0,performance:{now:()=>100},startGeneration:4,frameBusy:false,token:'fixture',URLSearchParams,AbortSignal,URL:{createObjectURL:()=> 'blob:fixture',revokeObjectURL(){}},authorizedFetch:async()=>({ok:true,blob:async()=>({})}),Image:class{async decode(){}},$:id=>elements[id],scheduleFrame(){},requestAnimationFrame:fn=>frames.push(fn),startCue:{frameReady(id){assert.equal(gameImage.hidden,false);assert.equal(elements['eo-empty'].hidden,true);assert.equal(context.frameURL,'blob:fixture');assert.equal(presentations,2);calls.push(id)}}});
 vm.runInContext(frameSource,context);await context.frame();assert.equal(calls.length,0);presentations++;frames.shift()();assert.equal(calls.length,0);presentations++;frames.shift()();assert.deepEqual(calls,[4]);
});

test('GO renders consecutive source frames through its fast entrance',async()=>{
 const s=setup(),cue=s.api.create(s.host);await cue.begin(1);cue.frameReady(1);
 s.tick(1417);const first=s.draws.length;
 s.tick(1434);assert.ok(s.draws.length>first);
 const second=s.draws.length;s.tick(1451);assert.ok(s.draws.length>second);
});

test('every GO frame fits the canvas, including the first rush frame',async()=>{
 const s=setup(),cue=s.api.create(s.host);
 for(let frame=85;frame<125;frame+=.25){
  await cue.previewFrame(frame);
  const [a,b,c,d,e,f]=s.draws.at(-1);
  const corners=[[e,f],[e+a*280,f+b*280],[e+c*84,f+d*84],[e+a*280+c*84,f+b*280+d*84]];
  for(const [x,y]of corners){assert.ok(x>=16&&x<=624,`frame ${frame}: x ${x}`);assert.ok(y>=16&&y<=464,`frame ${frame}: y ${y}`);}
 }
});
