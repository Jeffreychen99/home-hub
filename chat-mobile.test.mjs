import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';

test('EO mobile fallback renders a reply without redundant author or idle status',async()=>{
 const nodes=new Map();const node=()=>({value:'',setAttribute(){},querySelector(){return {toggleAttribute(){}};},addEventListener(){},closest(){return null},children:[],hidden:false,disabled:true,textContent:'',scrollHeight:100,scrollTop:0,clientHeight:100,append(...children){this.children.push(...children);},replaceChildren(...children){this.children=children;}});
 const get=id=>{if(['session-list','session-title'].includes(id))return null;if(!nodes.has(id))nodes.set(id,node());return nodes.get(id);};const intervals=[];let revision=1,activeTurn=null;
 const mutations=[];
 const document={hidden:false,body:{dataset:{chatApi:'/api/eo-chat/'}},getElementById:get,createElement:node,addEventListener(){}};
 const state=()=>({bridgeId:'test',revision,activeTurn,status:'Ready',messages:[{role:'user',text:'Testing'},{role:'assistant',text:'Recovered reply'}],prompts:[],workspace:'/test'});
 const fetch=async (url,options)=>options?.method==='POST'?(mutations.push(url.split('/').pop()),{ok:true,json:async()=>({ok:true})}):url==='/api/status'?{ok:true,json:async()=>({token:'token'})}:url.endsWith('state')?{ok:true,json:async()=>state()}:{ok:true,body:{getReader:()=>({read:()=>new Promise(()=>{})})}};
 vm.runInNewContext(await readFile(new URL('./public/chat.js',import.meta.url),'utf8'),{window:{addEventListener(){}},document,fetch,AbortController,TextDecoder,URLSearchParams,setInterval:fn=>intervals.push(fn),setTimeout:()=>0,clearTimeout(){}});
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(get('chat-messages').children[0].children.length,1);assert.equal(get('chat-messages').children[0].children[0].textContent,'Testing');assert.equal(get('chat-status').hidden,true);assert.equal(get('chat-messages').children[1].children.length,1);assert.equal(get('chat-messages').children[1].children[0].textContent,'Recovered reply');assert.equal(get('chat-send').disabled,true);
 get('chat-messages').scrollHeight=1000;get('chat-messages').scrollTop=0;revision=2;await intervals[0]();
 // Latest replies provides an explicit path to the latest response even if the user scrolled up.
 await get('chat-latest').onclick();assert.equal(get('chat-messages').scrollTop,1000);
 const input=get('chat-input'),send=get('chat-send');
 assert.equal(send.type,'submit');
 activeTurn='running';revision++;await intervals[0]();
 assert.equal(send.type,'button');
 assert.equal(send.disabled,false);
 await send.onclick();assert.deepEqual(mutations,['stop']);
 input.value='Follow up';revision++;await intervals[0]();
 assert.equal(send.type,'submit');
 await get('chat-form').onsubmit({preventDefault(){}});
 assert.deepEqual(mutations,['stop','message']);
 assert.equal(input.value,'');
 assert.equal(send.type,'button');
});

test('leaving a mounted chat aborts its stream and pauses reads; returning resumes',async()=>{
 const nodes=new Map(),events=new Map();let hidden=false,streamSignal,reads=0;
 const node=()=>({value:'',setAttribute(){},querySelector(){return {toggleAttribute(){}};},addEventListener(){},closest(){return hidden?{}:null},children:[],hidden:false,disabled:true,textContent:'',scrollHeight:100,scrollTop:0,clientHeight:100,append(...children){this.children.push(...children)},replaceChildren(...children){this.children=children}});
 const get=id=>{if(['session-list','session-title'].includes(id))return null;if(!nodes.has(id))nodes.set(id,node());return nodes.get(id)};
 const intervals=[],document={hidden:false,body:{dataset:{}},getElementById:get,createElement:node,addEventListener:(name,fn)=>events.set(name,fn)};
 const fetch=async(url,options={})=>{if(url==='/api/status')return {ok:true,json:async()=>({token:'token'})};if(url.endsWith('state')){reads++;return {ok:true,json:async()=>({bridgeId:'test',revision:1,status:'Ready',messages:[],prompts:[],workspace:'/test'})}}streamSignal=options.signal;return {ok:true,body:{getReader:()=>({read:()=>new Promise(()=>{})})}}};
 vm.runInNewContext(await readFile(new URL('./public/chat.js',import.meta.url),'utf8'),{window:{addEventListener:(name,fn)=>events.set(name,fn)},document,fetch,AbortController,TextDecoder,URLSearchParams,setInterval:fn=>intervals.push(fn),setTimeout:()=>0,clearTimeout(){}});
 await new Promise(resolve=>setImmediate(resolve));assert.ok(streamSignal);hidden=true;events.get('hashchange')();assert.equal(streamSignal.aborted,true);
 const before=reads;await intervals[0]();assert.equal(reads,before);
 hidden=false;events.get('hashchange')();await new Promise(resolve=>setImmediate(resolve));assert.ok(reads>before);assert.equal(streamSignal.aborted,false);
});
