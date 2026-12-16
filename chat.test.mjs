import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,readFile,rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import {ChatBridge,handleChat} from './chat.mjs';

test('streamed replies finalize, approvals require a decision, restart retains history',async()=>{
 const root=await mkdtemp(path.join(os.tmpdir(),'hub-chat-test-'));await mkdir(path.join(root,'data'));
 try{
  const bridge=new ChatBridge(root);await bridge.load();bridge.state.threadId='owned';const sent=[];bridge.send=m=>sent.push(m);
  bridge.receive({method:'turn/started',params:{threadId:'owned',turn:{id:'turn'}}});
  bridge.receive({method:'item/agentMessage/delta',params:{threadId:'owned',itemId:'answer',delta:'Hello'}});
  bridge.receive({method:'item/agentMessage/delta',params:{threadId:'unrelated',itemId:'private',delta:'Hidden'}});
  assert.equal(bridge.state.messages.length,1);assert.equal(bridge.state.messages[0].text,'Hello');
  bridge.receive({id:42,method:'item/commandExecution/requestApproval',params:{threadId:'owned',command:'example',turnId:'turn'}});
  assert.equal(sent.length,0);assert.equal(bridge.state.prompts.length,1);
  await bridge.answer(42,'decline');assert.deepEqual(sent[0],{id:42,result:{decision:'decline'}});
  await assert.rejects(()=>bridge.answer(42,'accept'),/no longer pending/);
  bridge.receive({method:'item/completed',params:{threadId:'owned',item:{id:'answer',type:'agentMessage',text:'Hello world'}}});
  bridge.receive({method:'turn/completed',params:{threadId:'owned',turn:{id:'turn',status:'completed'}}});
  await bridge.writes;const restored=new ChatBridge(root);await restored.load();assert.equal(restored.state.messages[0].text,'Hello world');assert.equal(restored.state.threadId,'owned');assert.equal(restored.state.activeTurn,null);
 }finally{await rm(root,{recursive:true,force:true});}
});

test('API rejects missing token, foreign origin, unknown route, oversized input',async()=>{
 const bridge={load:async()=>{},message:async()=>{throw Error('Should not execute');}};
 const server=http.createServer(async(req,res)=>{try{await handleChat(req,res,new URL(req.url,'http://localhost'),bridge,'secret');}catch{res.writeHead(500);res.end();}});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base='http://127.0.0.1:'+server.address().port;
 try{
  assert.equal((await fetch(base+'/api/chat/message',{method:'POST',body:'{}'})).status,403);
  assert.equal((await fetch(base+'/api/chat/message',{method:'POST',headers:{'X-Hub-Token':'secret',Origin:'https://foreign.example'},body:'{}'})).status,403);
  assert.equal((await fetch(base+'/api/chat/unknown',{method:'POST',headers:{'X-Hub-Token':'secret'},body:'{}'})).status,404);
  assert.equal((await fetch(base+'/api/chat/message',{method:'POST',headers:{'X-Hub-Token':'secret'},body:'x'.repeat(65000)})).status,400);
 }finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
});

test('input replies are validated and permissions are scoped to a turn',async()=>{
 const b=new ChatBridge('/tmp');let message;b.send=m=>message=m;
 b.state.prompts=[{id:1,method:'item/tool/requestUserInput',params:{questions:[{id:'q'}]}}];
 await assert.rejects(()=>b.answer(1,'accept',{}),/every question/);await b.answer(1,'accept',{q:'Choice'});assert.deepEqual(message.result,{answers:{q:{answers:['Choice']}}});
 b.state.prompts=[{id:2,method:'item/permissions/requestApproval',params:{permissions:{network:{enabled:true}}}}];
 await b.answer(2,'decline');assert.deepEqual(message.result,{permissions:{},scope:'turn'});
});
