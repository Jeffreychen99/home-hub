import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
test('repeated and changing labels preserve decorated children without redundant writes',()=>{
 const context=vm.createContext({});vm.runInContext(read('control-labels.js'),context);let text='Send',writes=0;
 const label={get textContent(){return text},set textContent(value){writes++;text=value}};
 const canvas={},art={},control={children:[canvas,art,label],querySelector:()=>label,set textContent(_){throw Error('Destroyed mounted control children')}};
 for(let i=0;i<100;i++)context.HubControlLabels.set(control,'Send');assert.equal(writes,0);
 context.HubControlLabels.set(control,'Send follow-up');assert.equal(writes,1);assert.deepEqual(control.children,[canvas,art,label]);
 context.HubControlLabels.set(control,'Send follow-up');assert.equal(writes,1);
 const raw={textContent:'Play'};context.HubControlLabels.set(raw,'Pause');assert.equal(raw.textContent,'Pause');
});
function renderer({phone=false,reduced=false}={}){
 let canvas,observer,now=0;const frames=[],events=new Map(),classes=new Set(),attributes=new Map(),commits=[];
 const label={textContent:'Stats',scrollWidth:50};
 const button={clientWidth:140,clientHeight:44,isConnected:true,selected:false,hover:false,disabled:false,
  classList:{add:n=>classes.add(n),remove:n=>classes.delete(n)},style:{setProperty(){}},
  closest:()=>button,querySelector:s=>s==='.feature-card h2'?null:label,
  matches:s=>s.startsWith('.is-selected')?(button.selected||button.hover&&(!s.includes(':not(:disabled)')||!button.disabled)):false,
  prepend(c){assert.ok(!canvas||canvas===c,'reuse the already-painted canvas');canvas=c;c.isConnected=true},
  setAttribute(name,value){if(name==='data-native-selected'){assert.equal(value==='true',canvas.nativeFrame>=25,'ink and surface commit together');commits.push(value)}attributes.set(name,value)}
 };
 const document={hidden:false,querySelectorAll:()=>[button],fonts:{ready:{then:f=>f()}},addEventListener:(n,f)=>events.set(n,f),createElement(){const c={width:0,height:0,isConnected:false,setAttribute(){},remove(){this.isConnected=false}};c.getContext=()=>({canvas:c,clearRect(){},drawImage(image){c.nativeFrame=image.nativeFrame}});return c}};
 const context=vm.createContext({document,performance:{now:()=>now},matchMedia:q=>({matches:q.includes('reduced')?reduced:phone}),requestAnimationFrame:fn=>(frames.push(fn),frames.length),devicePixelRatio:1,IntersectionObserver:class{constructor(fn){this.fn=fn}observe(e){this.fn([{target:e,isIntersecting:true}])}unobserve(){}},ResizeObserver:class{observe(){}unobserve(){}},MutationObserver:class{constructor(fn){observer=fn}observe(){}},HubMelee:{buttonSheet:{},buttonFrames:25,paintButton(ctx,w,h,frame){ctx.canvas.nativeFrame=frame;return true}}});
 vm.runInContext(read('controls.js').split('/* Original rigid-mesh sprite adapter. Text and controls remain accessible DOM. */')[1],context);
 return{button,document,classes,attributes,commits,get canvas(){return canvas},notify:records=>observer(records),tick(time){now=time;const work=frames.splice(0);for(const fn of work)fn(time)},event:type=>events.get(type)?.({target:button})};
}
test('legacy whole-control writes restore the same painted surface before a presentation frame',()=>{
 const r=renderer();r.tick(40);const canvas=r.canvas,frame=canvas.nativeFrame,width=canvas.width;assert.ok(r.classes.has('native-art-ready'));
 canvas.isConnected=false;r.notify([{type:'childList',target:r.button,removedNodes:[canvas]}]);assert.equal(r.canvas,canvas);assert.equal(canvas.isConnected,true);assert.equal(canvas.nativeFrame,frame);assert.equal(canvas.width,width);assert.ok(r.classes.has('native-art-ready'));r.tick(45);assert.equal(r.canvas,canvas);
});
test('Stats expansion and focus selection repaint immediately despite idle animation throttling',()=>{
 for(const reduced of[false,true]){const r=renderer({phone:true,reduced});r.tick(60);assert.equal(r.attributes.get('data-native-selected'),'false');r.button.selected=true;r.notify([{type:'attributes',target:r.button,attributeName:'aria-expanded'}]);r.tick(70);assert.equal(r.attributes.get('data-native-selected'),'true');r.button.selected=false;r.event('focusout');r.tick(80);assert.equal(r.attributes.get('data-native-selected'),'false');assert.deepEqual(r.commits,['false','true','false']);}
});
test('disabled hovered controls use the idle surface and label state',()=>{const r=renderer();r.button.hover=true;r.tick(40);assert.equal(r.attributes.get('data-native-selected'),'true');r.button.disabled=true;r.notify([{type:'attributes',target:r.button,attributeName:'disabled'}]);r.tick(45);assert.equal(r.attributes.get('data-native-selected'),'false')});
test('hidden controls do not repaint on interaction notifications',()=>{const r=renderer();r.tick(40);r.document.hidden=true;r.button.selected=true;r.event('click');r.tick(50);assert.equal(r.attributes.get('data-native-selected'),'false');r.document.hidden=false;r.tick(100);assert.equal(r.attributes.get('data-native-selected'),'true')});
