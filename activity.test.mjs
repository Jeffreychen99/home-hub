import test from 'node:test';import assert from 'node:assert/strict';
import {ChatBridge,activityMessage} from './chat.mjs';
test('activity lifecycle stays in transcript order and never retains command payloads',()=>{
 const b=new ChatBridge('/tmp');b.publish=()=>{};b.state.threadId='t';b.state.messages=[{id:'text',role:'assistant',text:'Checking'}];
 const item={id:'cmd',type:'commandExecution',command:'secret',aggregatedOutput:'secret',status:'inProgress'};
 b.receive({method:'item/started',params:{threadId:'other',turnId:'turn',item}});assert.equal(b.state.messages.length,1);
 b.receive({method:'item/started',params:{threadId:'t',turnId:'turn',item}});assert.equal(b.state.messages[1].status,'running');
 b.receive({method:'item/completed',params:{threadId:'t',turnId:'turn',item:{...item,status:'completed',exitCode:0}}});assert.equal(b.state.messages.length,2);assert.equal(b.state.messages[1].status,'completed');assert.ok(!JSON.stringify(b.state.messages).includes('secret'));
});
test('failure, interrupted turn and context compaction have truthful states',()=>{
 const b=new ChatBridge('/tmp');b.publish=()=>{};b.state.threadId='t';
 assert.equal(activityMessage({id:'x',type:'commandExecution',exitCode:1},'t','completed').status,'failed');
 b.receive({method:'item/started',params:{threadId:'t',turnId:'a',item:{id:'compact',type:'contextCompaction'}}});
 assert.equal(b.state.messages[0].kind,'compact');b.receive({method:'turn/completed',params:{threadId:'t',turn:{id:'a',status:'interrupted'}}});assert.equal(b.state.messages[0].status,'interrupted');
});
test('history retains sanitized tool rows and suppresses private reasoning',()=>{
 const b=new ChatBridge('/tmp');const messages=b.historyMessages([{turnId:'t',item:{id:'u',type:'userMessage',content:[{text:'Hi'}]}},{turnId:'t',item:{id:'r',type:'reasoning',content:['secret']}},{turnId:'t',item:{id:'tool',type:'mcpToolCall',server:'cua_repl',tool:'js',arguments:{private:'secret'},status:'completed'}},{turnId:'t',item:{id:'a',type:'agentMessage',text:'Done'}}]);
 assert.deepEqual(messages.map(m=>m.role),['user','activity','assistant']);assert.equal(messages[1].kind,'browser');assert.ok(!JSON.stringify(messages).includes('secret'));
});
