import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source=name=>readFileSync(new URL(name,import.meta.url),'utf8');
test('idle camera stops scheduling and removes the page transform after recentering',()=>{
 const frames=[],writes=[],events=new Map();let now=0;
 const stage={clientHeight:800,classList:{contains:()=>true},style:{setProperty:(key,value)=>writes.push(value)}};
 const media={matches:false,addEventListener(){}};
 const context=vm.createContext({document:{hidden:false,body:{dataset:{activeView:'home'},classList:{add(){}}},currentScript:{src:'http://local/app.js'},querySelector:s=>s==='main'?stage:null,querySelectorAll:()=>[],addEventListener:(name,fn)=>events.set(name,fn)},window:{addEventListener:(name,fn)=>events.set(name,fn)},location:{href:'http://local/'},URL,matchMedia:()=>media,performance:{now:()=>now},requestAnimationFrame:fn=>(frames.push(fn),frames.length),MutationObserver:class{observe(){}}});
 vm.runInContext(source('motion.js'),context);
 const tick=()=>{now+=16;frames.shift()?.(now)};
 tick();assert.equal(writes.at(-1),'none');assert.equal(frames.length,0);
 context.HubMelee.setPointer(1,0);for(let i=0;i<20;i++)tick();assert.ok(writes.at(-1).includes('matrix3d'));
 context.HubMelee.setPointer(0,0);for(let i=0;i<100&&frames.length;i++)tick();assert.equal(writes.at(-1),'none');assert.equal(frames.length,0);
 const count=writes.length;events.get('resize')();tick();assert.equal(writes.length,count);
});
test('native buttons render only visible controls and share equal-size frame work',()=>{
 const frames=[],painted=[],ready=[];let gpuDraws=0,clears=0,clock=0;
 const buttons=Array.from({length:100},(_,id)=>({id,classList:{add:()=>ready.push(id),remove(){}},clientWidth:220,clientHeight:46,isConnected:true,querySelector:()=>null,matches:()=>false,prepend(canvas){canvas.isConnected=true;}}));
 const context=vm.createContext({document:{hidden:false,querySelectorAll:()=>buttons,fonts:{ready:{then:fn=>fn()}},createElement:()=>({width:0,height:0,setAttribute(){},getContext:()=>({clearRect(){clears++;},drawImage(){painted.push(1);}})})},globalThis:undefined,performance:{now:()=>clock},matchMedia:()=>({matches:false}),requestAnimationFrame:fn=>frames.push(fn),devicePixelRatio:2,IntersectionObserver:class{constructor(fn){this.fn=fn}observe(e){this.fn([{target:e,isIntersecting:e.id<8}])}unobserve(){}},ResizeObserver:class{observe(){}unobserve(){}},MutationObserver:class{observe(){}},HubMelee:{buttonSheet:{},buttonFrames:25,paintButton(){gpuDraws++;return true;}}});
 // Keep the native JavaScript global binding rather than an application override.
 delete context.globalThis;
 vm.runInContext(source('controls.js').split('/* Original rigid-mesh sprite adapter. Text and controls remain accessible DOM. */')[1],context);
 const tick=time=>{clock=time;frames.shift()(time)};
 tick(40);assert.equal(gpuDraws,1);assert.equal(painted.length,8);assert.equal(ready.length,8);assert.ok(ready.every(id=>id<8));assert.equal(clears,9,'clear the shared surface before drawing translucent artwork');
 tick(80);assert.equal(gpuDraws,2);assert.equal(painted.length,16);
 tick(874);assert.equal(gpuDraws,3);assert.equal(painted.length,24,'each new frame renders once for all visible equal-size controls');
});
test('native labels fit the opening after text, size and font changes without repeat measurements',()=>{
 const frames=[],fits=[];let mutation,resize,fontReady,width=196,reads=0;
 const label={textContent:'Home Hub',get scrollWidth(){reads++;return width}};
 const button={clientWidth:180,clientHeight:48,isConnected:true,matches:()=>false,querySelector:s=>s==='.feature-card h2'?null:label,style:{setProperty:(k,v)=>{if(k==='--native-control-fit')fits.push(Number(v))}},prepend(canvas){canvas.isConnected=true}};
 const context={document:{querySelectorAll:()=>[button],fonts:{ready:{then:f=>fontReady=f}},createElement:()=>({width:0,height:0,setAttribute(){}})},performance:{now:()=>0},matchMedia:()=>({matches:false}),requestAnimationFrame:f=>frames.push(f),devicePixelRatio:1,IntersectionObserver:class{observe(){}unobserve(){}},ResizeObserver:class{constructor(f){resize=f}observe(){}unobserve(){}},MutationObserver:class{constructor(f){mutation=f}observe(){}}};
 vm.runInNewContext(source('controls.js').split('/* Original rigid-mesh sprite adapter. Text and controls remain accessible DOM. */')[1],context);
 const check=()=>assert.ok(width*fits.at(-1)<=button.clientWidth-button.clientHeight*1.65-6+.001);
 check();label.textContent='Longer control label';width=410;mutation([]);frames.pop()();check();button.clientWidth=160;resize([{target:button}]);check();width=430;fontReady();check();assert.ok(reads<15);
});
