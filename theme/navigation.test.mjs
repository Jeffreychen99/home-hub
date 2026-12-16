import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const tracks=JSON.parse(read('melee-assets/scene-tracks.json'));
function navigation(kind='options',reduced=false,family=false){
 const events={},frames=[],calls=[],assigned=[];let active,observer,media={matches:reduced,addEventListener:(n,f)=>events.reduced=f};
 const element=()=>({classList:{contains:n=>family&&n==='finance-shell'},dataset:{},querySelector:()=>null,animate(keyframes,options){let resolve,reject;const finished=new Promise((r,j)=>{resolve=r;reject=j});const a={cancelled:false,cancel(){this.cancelled=true;reject(Error('Cancelled'))},finished,finish:resolve};calls.push({keyframes,options,a});return a;}});active=element();
 const body={dataset:{},classList:{contains:()=>false}};const w={HubSceneTracks:tracks,HubScenes:{resolve:()=>({kind,panel:active,root:active}),refresh(){}},addEventListener(n,f){(events[n]??=[]).push(f)}};
 const scope={window:w,document:{body,querySelector:()=>active,addEventListener(n,f){(events[n]??=[]).push(f)}},MutationObserver:class{constructor(f){observer=f}observe(){}},matchMedia:()=>media,requestAnimationFrame:f=>frames.push(f),URL,location:{href:'https://hub/',hostname:'hub',origin:'https://hub',pathname:'/',search:'',assign:u=>assigned.push(u)}};
 vm.runInNewContext(read('transitions.js'),scope);
 return {w,events,calls,assigned,media,observer:rs=>observer(rs),flush:()=>{for(let i=0;i<5&&frames.length;i++)frames.splice(0).forEach(f=>f())},switch:(k=kind)=>{kind=k;active=element()},emit:(n,e)=>events[n]?.forEach(f=>f(e))};
}
const settle=async()=>{for(let i=0;i<16;i++)await Promise.resolve()};
test('source profiles preserve direction, timing and constant native screens',()=>{
 assert.match(tracks.options.entry[0].transform,/74\.99/);assert.match(tracks.options.entry.at(-1).transform,/\(0(?:\.0)?deg\)/);assert.equal(tracks.options.duration,19/60*1000);
 assert.equal(parseFloat(tracks.gallery.entry[0].translate),100);assert.equal(parseFloat(tracks.gallery.entry.at(-1).translate),0);assert.equal(parseFloat(tracks.gallery.secondary[2].translate),100);assert.match(tracks.stage.entry[0].clipPath,/inset\(0 0 100(?:\.0)?% 0\)/);assert.match(tracks.stage.entry.at(-1).clipPath,/inset\(0 0 0(?:\.0)?% 0\)/);
 for(const name of ['event','character'])assert.equal(tracks[name].duration,0);
 for(const profile of Object.values(tracks))for(const name of ['entry','exit']){const keys=profile[name];keys.forEach((k,i)=>{assert.ok(k.offset>=0&&k.offset<=1);if(i)assert.ok(k.offset>=keys[i-1].offset)});}
});
test('initial/restored pages do not replay an entrance; a new panel gets opacity only',()=>{
 const n=navigation();n.emit('pageshow');n.flush();assert.equal(n.calls.length,0);
 n.observer([{type:'childList',addedNodes:[{nodeType:3}]}]);n.flush();assert.equal(n.calls.length,0);
 n.switch('stage');n.observer([{type:'attributes'}]);n.flush();assert.equal(n.calls.length,1);
 assert.deepEqual(Object.keys(n.calls[0].keyframes[0]),['opacity']);assert.equal(n.calls[0].options.duration,120);
 n.emit('hub:scene');n.flush();assert.equal(n.calls.length,1);
});
test('local navigation commits immediately and cannot hold a pending exit pose',()=>{
 const n=navigation(),selected=[];n.emit('pageshow');n.flush();
 n.w.HubTransitionSwap(()=>{selected.push('first');n.switch()});assert.deepEqual(selected,['first']);
 n.w.HubTransitionSwap(()=>{selected.push('latest');n.switch()});n.flush();assert.deepEqual(selected,['first','latest']);assert.equal(n.calls.length,1);
 assert.equal(n.calls[0].options.fill,undefined);
});
test('Back cancels motion without replaying it and reduced motion is immediate',()=>{
 const n=navigation();n.emit('pageshow');n.flush();n.w.HubTransitionSwap(()=>n.switch('stage'));n.flush();assert.equal(n.calls.length,1);
 n.emit('popstate');n.switch('options');n.emit('hashchange');n.flush();assert.equal(n.calls[0].a.cancelled,true);assert.equal(n.calls.length,1);
 const r=navigation('options',true);let commits=0;r.w.HubTransitionSwap(()=>{commits++;r.switch()});r.flush();assert.equal(commits,1);assert.equal(r.calls.length,0);
});
test('cross-document navigation is not delayed or held transparent while loading',()=>{
 const n=navigation();const event={button:0,target:{closest:()=>({href:'https://hub/music/',hasAttribute:()=>false})},preventDefault(){this.defaultPrevented=true}};
 n.emit('click',event);assert.equal(event.defaultPrevented,undefined);assert.deepEqual(n.assigned,[]);assert.equal(n.calls.length,0);
});
test('active scene skips nested panels inside a hidden outer screen',()=>{
 const hidden={closest:()=>({})},shown={id:'screen-details',closest:()=>null,getAttribute:()=> 'Details'};const doc={body:{dataset:{activeView:'other'},classList:{contains:()=>false}},querySelectorAll:s=>s==='.app-screen:not([hidden])'?[hidden,shown]:[],querySelector:s=>s==='#search-form'?{}:null};const w={addEventListener(){}};
 vm.runInNewContext(read('feature-scenes.js'),{window:w,document:doc,location:{pathname:'/music/'},MutationObserver:class{observe(){}},requestAnimationFrame(){}});assert.equal(w.HubScenes.active(),shown);assert.equal(w.HubScenes.resolve().kind,'stage');
});
test('screen router hides initial panels immediately and preserves nodes while exiting',()=>{
 const file=readFileSync(new URL('../../music-add/music_add/static/app.js',import.meta.url),'utf8');const start=file.indexOf('function createHubScreens('),end=file.indexOf('\n const main=',start);const source=file.slice(start,end);let swaps=0,commit;
 class Element{children=[];hidden=false;disabled=false;attributes={};classList={add(){}};append(...nodes){this.children.push(...nodes)}setAttribute(k,v){this.attributes[k]=v}}
 const root=new Element(),first=new Element(),second=new Element(),w={HubTransitionSwap(fn){swaps++;commit=fn},addEventListener(){},removeEventListener(){},dispatchEvent(){}};
 const context={window:w,document:{createElement:()=>new Element()},location:{hash:''},Event:class{}};vm.createContext(context);vm.runInContext(source+'\nthis.make=createHubScreens;',context);
 const router=context.make(root,[{id:'one',label:'One',nodes:[first]},{id:'two',label:'Two',nodes:[second]}]);assert.equal(swaps,0);assert.equal(router.panels.get('one').hidden,false);assert.equal(router.panels.get('two').hidden,true);router.select('two',true);assert.equal(swaps,1);assert.equal(router.panels.get('one').hidden,false);commit();assert.equal(router.panels.get('one').hidden,true);assert.equal(router.panels.get('two').hidden,false);assert.equal(router.panels.get('two').children[0],second);
});

test('legacy music routes share search and discovery without detaching the editor',()=>{
 const file=readFileSync(new URL('../../music-add/music_add/static/app.js',import.meta.url),'utf8');const start=file.indexOf('function createHubScreens('),end=file.indexOf('\n const main=',start);const source=file.slice(start,end);
 class Element{children=[];hidden=false;attributes={};classList={add(){}};append(...nodes){this.children.push(...nodes)}setAttribute(k,v){this.attributes[k]=v}}
 for(const hash of ['#trim','#details','#add','#discover']){
  const root=new Element(),workspace=new Element(),discover=new Element(),events={};
  const context={document:{createElement:()=>new Element()},window:{addEventListener:(n,f)=>events[n]=f,dispatchEvent(){}},location:{hash},Event:class{}};vm.createContext(context);vm.runInContext(source+'\nthis.make=createHubScreens;',context);
  const router=context.make(root,[{id:'search',label:'Search',nodes:[discover]},{id:'edit',label:'Edit Song',nodes:[workspace]}]);
  const expected=['#add','#discover'].includes(hash)?'search':'edit';
  assert.equal(router.panels.get(expected).hidden,false);
  router.select('search');assert.equal(router.panels.get('search').children[0],discover);router.select('edit');assert.equal(router.panels.get('edit').children[0],workspace);assert.equal(router.panels.get('edit').hidden,false);
 }
});

test('Finance siblings use their content transition instead of the Options entrance/exit pivot',()=>{const n=navigation('options',false,true);n.emit('pageshow');n.flush();assert.equal(n.calls.length,0);let commits=0,swaps=0;n.w.HubFamilyNavigation={swap(root,update){swaps++;update()}};n.w.HubTransitionSwap(()=>commits++);assert.equal(swaps,1);assert.equal(commits,1);assert.equal(n.calls.length,0)});
