import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('./background.ts',import.meta.url),'utf8');
function renderer({phone=false,reduced=false}={}){
 const frames=[],renders=[],events=new Map();let stateObserver;
 const document={hidden:false,body:{classList:{remove(){}},dataset:{activeView:'app',meleeScene:'stage'}},addEventListener:(type,fn)=>events.set(type,fn)};
 const context=vm.createContext({document,failed:false,frame:0,drawn:true,last:0,phone:{matches:phone},reduced:{matches:reduced},performance:{now:()=>0},requestAnimationFrame:fn=>(frames.push(fn),frames.length),MutationObserver:class{constructor(fn){this.fn=fn}observe(target,options){stateObserver={target,options,notify:this.fn}}},canvas:{dataset:{source:null}},renders,ensureFeature(){},features:new Map([['character',true],['stage',true]]),featureKind:()=>['character','stage'].includes(document.body.dataset.meleeScene)?document.body.dataset.meleeScene:null});
 const scheduling=source.slice(source.indexOf(' const visible=()=>'),source.indexOf(' function render(now:number)')).replaceAll('featureKind()!','featureKind()');
 const renderPrefix=source.slice(source.indexOf(' function render(now:number)'),source.indexOf(' const delta=now-last;')).replace('now:number','now');
 const observation=source.match(/ new MutationObserver\(invalidate\)\.observe\(document.body,[^\n]+/)[0];
 const visibility=source.match(/ document.addEventListener\('visibilitychange',invalidate\);/)[0];
 vm.runInContext(scheduling+renderPrefix+"renders.push(document.body.dataset.meleeScene);drawn=true;schedule();}\n"+observation+visibility,context);
 const change=scene=>{document.body.dataset.meleeScene=scene;document.body.dataset.activeView=scene==='home'?'home':'app';stateObserver.notify([{type:'attributes'}])};
 const tick=()=>frames.shift()?.(16);
 return {document,frames,renders,context,change,tick,events,observer:stateObserver};
}
test('Home restarts a stopped background after Music/Playtest without resize or hub:scene',()=>{
 for(const scene of ['gallery']){
  const r=renderer();r.change(scene);assert.equal(r.frames.length,0);
  r.change('home');assert.equal(r.frames.length,1);r.tick();assert.deepEqual(r.renders,['home']);assert.equal(r.frames.length,1);r.tick();assert.deepEqual(r.renders,['home','home']);
 }
});
test('repeated screen signals keep a single pending frame and survive repeated leave/return',()=>{
 const r=renderer();for(let i=0;i<3;i++){r.change('home');r.change('home');assert.equal(r.frames.length,1);r.tick();r.change('gallery');r.tick();assert.equal(r.frames.length,0)}
 assert.equal(r.renders.length,3);
});
test('phone Home resumes while reduced motion stays one-shot',()=>{
 const phone=renderer({phone:true});phone.change('home');phone.tick();assert.equal(phone.frames.length,1);
 const reduced=renderer({reduced:true});reduced.change('home');reduced.tick();assert.equal(reduced.frames.length,0);
 assert.deepEqual(Array.from(reduced.observer.options.attributeFilter),['data-melee-scene','data-active-view']);assert.equal(reduced.observer.options.subtree,undefined);
});
test('hidden documents remain paused and resume on visibility restoration',()=>{
 const r=renderer();r.document.hidden=true;r.change('home');assert.equal(r.frames.length,0);
 r.document.hidden=false;r.events.get('visibilitychange')();assert.equal(r.frames.length,1);r.tick();assert.equal(r.renders.length,1);
});

test('original Character and Stage backgrounds keep one visible loop on desktop and phone',()=>{for(const phone of [false,true])for(const scene of ['character','stage']){const r=renderer({phone});r.change(scene);r.tick();assert.deepEqual(r.renders,[scene]);assert.equal(r.frames.length,1);r.tick();assert.equal(r.renders.length,2);r.change('home');r.tick();assert.equal(r.renders.at(-1),'home');assert.equal(r.frames.length,1);}});
test('feature backgrounds freeze for reduced motion and wait for missing assets',()=>{const r=renderer({reduced:true});r.change('character');r.tick();assert.equal(r.frames.length,0);r.change('stage');r.tick();assert.equal(r.frames.length,0);const pending=renderer();pending.context.features.clear();pending.change('character');assert.equal(pending.frames.length,0);pending.context.features.set('character',true);pending.change('character');assert.equal(pending.frames.length,1);});
