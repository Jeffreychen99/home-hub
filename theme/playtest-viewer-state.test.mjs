import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../public/endless.js',import.meta.url),'utf8');
const pure=source.slice(source.indexOf(' function playtestPresentation('),source.indexOf(' async function status('));
const context=vm.createContext({});vm.runInContext(pure,context);const classify=context.playtestPresentation;
test('the actual running-launcher/absent-spectator sequence never becomes No active playtest',()=>{let checks=0;for(let i=0;i<12;i++){const p=classify({state:'inactive',viewer:false,job:{status:'running'}},{checks});assert.equal(p.inactive,false);assert.equal(p.text,'Starting playtest…');checks=p.checks;assert.equal(checks,0)}});
test('a submitted launch suppresses stale inactivity before its job appears',()=>{const p=classify({state:'inactive',viewer:false},{starting:true,checks:5});assert.equal(p.inactive,false);assert.equal(p.checks,0);assert.equal(p.text,'Starting playtest…')});
test('native-host handoffs retain the last game frame and report reconnecting',()=>{const p=classify({state:'inactive',viewer:false,job:{status:'running'}},{hasFrame:true,freshFrame:false,checks:1});assert.equal(p.inactive,false);assert.equal(p.text,'Reconnecting to playtest…')});
test('a fresh displayed frame proves live presentation even if stats/discovery lag',()=>{const p=classify({state:'inactive',viewer:false},{hasFrame:true,freshFrame:true,checks:1});assert.equal(p.inactive,false);assert.equal(p.text,'Playtest running')});
test('a stopped owner still requires confirmed absent process/frame evidence',()=>{let p=classify({state:'inactive',viewer:false,job:{status:'stopped'}});assert.equal(p.inactive,false);p=classify({state:'inactive',viewer:false,job:{status:'stopped'}},{checks:p.checks});assert.equal(p.inactive,true);assert.equal(p.text,'No active playtest')});
function viewer(s){const nodes=new Map();let canceled=0,revoked=0;const get=id=>{if(!nodes.has(id))nodes.set(id,{hidden:false,disabled:false,textContent:'',scrollHeight:0,clientHeight:0,scrollTop:0,removeAttribute(){}});return nodes.get(id)};
 const c=vm.createContext({number:value=>Number.isFinite(value)?value.toLocaleString():'—',document:{hidden:false},statusBusy:false,api:async()=>s,viewer:true,stopRequested:false,stopping:false,connecting:false,setStopping(){},busy:false,inactiveChecks:1,frameURL:'blob:game',lastFrameAt:0,lastSnapshot:null,performance:{now:()=>10000},startCue:{cancel(){canceled++}},scheduleFrame(){},retryMarketOnLive(){},updateSoldListings(){},$:get,metrics(){},loadCatalog(){},renderActivity(){},URL:{revokeObjectURL(){revoked++}}});
 vm.runInContext(pure+source.slice(source.indexOf(' async function status('),source.indexOf(' let frameTimer,')),c);
 return{c,nodes,get,counts:()=>({canceled,revoked})};
}
test('real status handler preserves the visible image/cue during running-owner discovery gaps',async()=>{const r=viewer({state:'inactive',viewer:false,job:{status:'running',target:'Bogoman'}});await r.c.status();assert.equal(r.c.frameURL,'blob:game');assert.equal(r.get('eo-frame').hidden,false);assert.equal(r.get('eo-empty').hidden,true);assert.deepEqual(r.counts(),{canceled:0,revoked:0});assert.equal(r.get('eo-handoff').textContent,'Reconnecting to playtest…')});
test('real status handler clears the picture and cue after confirmed shutdown',async()=>{const r=viewer({state:'inactive',viewer:false,job:{status:'stopped',target:'Bogoman'}});await r.c.status();assert.equal(r.c.frameURL,null);assert.equal(r.get('eo-frame').hidden,true);assert.equal(r.get('eo-empty').hidden,false);assert.deepEqual(r.counts(),{canceled:1,revoked:1});assert.match(r.get('eo-empty').textContent,/No active playtest/)});

test('visible retained Watch streams without an intersection event; hidden panes pause',()=>{const document={hidden:false},pane={hidden:false};const c=vm.createContext({document,gameImage:{closest:()=>pane}});vm.runInContext(source.match(/const watchVisible=([^;]+);/)[0]+'this.visible=watchVisible;',c);assert.equal(c.visible(),true);pane.hidden=true;assert.equal(c.visible(),false);pane.hidden=false;document.hidden=true;assert.equal(c.visible(),false);});

test('Start is disabled for live, reconnecting and running-owner discovery gaps',async()=>{for(const state of [{state:'live',viewer:true},{state:'reconnecting',viewer:false},{state:'inactive',viewer:false,job:{status:'running'}},{state:'inactive',viewer:false,job:{status:'stopping'}}]){const r=viewer(state);await r.c.status();assert.equal(r.get('eo-connect').disabled,true);}});
test('Start is available when disconnected and becomes disabled on unknown status',async()=>{const r=viewer({state:'inactive',viewer:false,job:null});await r.c.status();assert.equal(r.get('eo-connect').disabled,false);r.c.api=async()=>{throw Error('offline')};await r.c.status();assert.equal(r.get('eo-connect').disabled,true);});

test('a blocked Banshee launch clears the stale frame and explains the gate',async()=>{
 const r=viewer({state:'inactive',viewer:false,job:{status:'stopped or failed',target:'Banshee',
  output:'Stopped — needs attention\nGate closed. Two Magician Hats may be lost on the floor. Enable --use-hall-hats to place them.'}});
 r.c.lastFrameAt=9999;
 await r.c.status();
 assert.equal(r.c.frameURL,null);
 assert.equal(r.get('eo-empty').textContent,'Run blocked');
 assert.equal(r.get('eo-handoff').textContent,'The Hall of Pain gate is closed. Opening it can cost up to two Magician Hats.');
 assert.equal(r.get('eo-status').textContent,'');
});

test('a live Hall gate wait names the blocker and clears it when travel resumes',async()=>{
 const waiting=JSON.stringify({status:'hall-gate-waiting',reason:'The Hall gate needs 2 switch offerings.'});
 const s={state:'live',viewer:true,job:{status:'running',target:'Puppet Master',output:waiting}};
 const r=viewer(s);
 await r.c.status();
 assert.match(r.get('eo-job').textContent,/Waiting at Hall gate/);
 assert.equal(r.get('eo-handoff').textContent,'The Hall gate needs 2 switch offerings.');
 assert.equal(r.c.frameURL,'blob:game');
 s.job.output+='\n'+JSON.stringify({status:'hall-gate-wait-ended'});
 await r.c.status();
 assert.equal(r.get('eo-handoff').textContent,'Playtest running');
});
