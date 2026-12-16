import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
function setup(){
 const listeners=new Map(),windowListeners=new Map(),moves=[],classes=new Set(),captures=new Set();
 const anchor={closest:()=>null},field={closest:()=>true};
 const emit=(type,props={})=>{const e={pointerId:1,pointerType:'touch',button:0,isPrimary:true,clientX:100,clientY:100,cancelable:true,target:anchor,detail:1,preventDefault(){this.prevented=true;},stopImmediatePropagation(){this.stopped=true;},...props};for(const callback of listeners.get(type)||[])callback(e);return e;};
 const body={dataset:{activeView:'home'},classList:{add:c=>classes.add(c),remove:c=>classes.delete(c)},hasPointerCapture:id=>captures.has(id),setPointerCapture(id){captures.add(id);emit('lostpointercapture',{pointerId:id,target:anchor});},releasePointerCapture(id){captures.delete(id);emit('lostpointercapture',{pointerId:id,target:body});}};
 const context=vm.createContext({document:{body,addEventListener(type,callback){if(!listeners.has(type))listeners.set(type,[]);listeners.get(type).push(callback);}},window:{addEventListener:(type,callback)=>windowListeners.set(type,callback)},innerWidth:390,innerHeight:844,HubMelee:{setPointer:(x,y)=>moves.push([x,y])}});
 vm.runInContext(readFileSync(new URL('./menu-drag.js',import.meta.url),'utf8'),context);
 return {emit,body,anchor,field,moves,classes,captures,windowListeners};
}
test('touch capture handoff does not cancel rotation; release centers and consumes the drag click',()=>{
 const h=setup();h.emit('pointerdown');const motion=h.emit('pointermove',{clientX:180,clientY:140});
 assert.equal(motion.prevented,true);assert.equal(h.classes.has('menu-dragging'),true);assert.deepEqual(h.moves.at(-1),[80/195,40/200]);
 h.emit('pointermove',{clientX:210,clientY:160});assert.deepEqual(h.moves.at(-1),[110/195,60/200]);
 h.emit('pointerup');assert.deepEqual(h.moves.at(-1),[0,0]);assert.equal(h.captures.size,0);
 const click=h.emit('click');assert.equal(click.prevented,true);assert.equal(click.stopped,true);
});
test('a tap remains a link tap, including after a previous drag',()=>{
 const h=setup();h.emit('pointerdown');h.emit('pointermove',{clientX:103});h.emit('pointerup');assert.equal(h.emit('click').prevented,undefined);
 h.emit('pointerdown');h.emit('pointermove',{clientX:190});h.emit('pointerup');h.emit('pointerdown');h.emit('pointerup');assert.equal(h.emit('click').prevented,undefined);
});
test('secondary touches/cancellations do not interrupt the active finger; genuine capture loss centers',()=>{
 const h=setup();h.emit('pointerdown');h.emit('pointerdown',{pointerId:2,isPrimary:false});h.emit('pointermove',{clientX:160});
 h.emit('pointercancel',{pointerId:2});h.emit('pointermove',{clientX:170});assert.deepEqual(h.moves.at(-1),[70/195,0]);
 h.emit('lostpointercapture',{target:h.body});assert.deepEqual(h.moves.at(-1),[0,0]);assert.equal(h.classes.has('menu-dragging'),false);
});
test('desktop drag still clamps, keyboard activation is preserved, and leaving the menu resets',()=>{
 const h=setup();h.emit('pointerdown',{pointerType:'mouse'});h.emit('pointermove',{pointerType:'mouse',clientX:1000,clientY:-1000});assert.deepEqual(h.moves.at(-1),[1,-1]);h.emit('pointerup');assert.equal(h.emit('click',{detail:0}).prevented,undefined);
 h.emit('pointerdown');h.emit('pointermove',{clientX:150});h.windowListeners.get('hashchange')();assert.deepEqual(h.moves.at(-1),[0,0]);
});
test('feature pages rotate with mouse or horizontal touch; vertical touch keeps native scrolling',()=>{
 const h=setup();h.body.dataset.activeView='codex';h.emit('pointerdown');h.emit('pointermove',{clientX:200});assert.deepEqual(h.moves.at(-1),[100/195,0]);h.emit('pointerup');assert.deepEqual(h.moves.at(-1),[0,0]);
 h.emit('pointerdown');const vertical=h.emit('pointermove',{clientY:200});assert.equal(vertical.prevented,undefined);assert.equal(h.classes.has('menu-dragging'),false);
 h.emit('pointerdown',{pointerType:'mouse'});h.emit('pointermove',{pointerType:'mouse',clientY:150});assert.deepEqual(h.moves.at(-1),[0,50/200]);
});
test('fields, chart controls and secondary mouse buttons keep their own gestures',()=>{
 const h=setup();h.body.dataset.activeView='codex';h.emit('pointerdown',{target:h.field});h.emit('pointerdown',{pointerType:'mouse',button:2});h.emit('pointermove',{clientX:200});assert.equal(h.moves.length,0);
});
