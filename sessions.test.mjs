import test from 'node:test';
import assert from 'node:assert/strict';
import {ChatBridge} from './chat.mjs';
test('select reads existing history without starting or resuming a task',async()=>{
 const b=new ChatBridge('/tmp');b.connect=async()=>{};b.publish=()=>{};const calls=[];
 b.rpc=async(m,p)=>{calls.push(m);if(m==='thread/read')return {thread:{cwd:'/project',name:'Existing chat'}};if(m==='thread/items/list')return {data:[{item:{id:'a',type:'agentMessage',text:'Reply'}},{item:{id:'u',type:'userMessage',content:[{type:'text',text:'Question'}]}}],nextCursor:'older'};};
 await b.select('existing');assert.deepEqual(calls,['thread/read','thread/items/list']);assert.deepEqual(b.state.messages.map(x=>x.text),['Question','Reply']);assert.equal(b.cwd,'/project');assert.equal(b.state.historyCursor,'older');
 b.state.activeTurn='busy';await assert.rejects(b.select('another'),/finish/);assert.equal(b.state.threadId,'existing');
});
test('resume preserves the selected session settings',async()=>{
 const b=new ChatBridge('/tmp');b.state.threadId='existing';let params;b.rpc=async(m,p)=>{params=p;return {cwd:'/project'};};await b.resumeSelected();assert.deepEqual(params,{threadId:'existing',excludeTurns:true});assert.equal(b.cwd,'/project');
});

test('Hub turns use the configured model and reasoning effort in both chats',async()=>{
 for(const workspace of [null,'/eo']){
  const options=workspace?{workspace,developerInstructions:'Work in EO',unattendedPlaytest:true}:{};
  const b=new ChatBridge('/tmp',options);b.connect=async()=>{};b.publish=()=>{};
  b.state.threadId=b.resumedThread='existing';
  const calls=[];
  b.rpc=async(method,params)=>calls.push({method,...params});
  await b.message('New turn');
  assert.equal(calls[0].method,'turn/start');
  assert.equal(calls[0].model,'gpt-6.1-sol');
  assert.equal(calls[0].effort,'medium');
  b.state.activeTurn='running';
  await b.message('Follow up');
  assert.equal(calls[1].method,'turn/steer');
  assert.equal(calls[1].expectedTurnId,'running');
 }
});
