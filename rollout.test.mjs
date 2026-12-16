import test from 'node:test';
import assert from 'node:assert/strict';
import {ChatBridge} from './chat.mjs';
function bridge(){const b=new ChatBridge('/tmp',{workspace:'/game',developerInstructions:'Game scope'});b.publish=()=>{};b.connect=async()=>{};return b;}
test('first message starts a thread and sends its turn without resuming an unsaved rollout',async()=>{
 const b=bridge(),calls=[];b.rpc=async(m,p)=>{calls.push([m,p]);if(m==='thread/start')return {thread:{id:'new',cwd:'/game'}};if(m==='thread/resume')throw Error('no rollout found for thread id new');return {};};
 await b.message('Test');assert.deepEqual(calls.map(x=>x[0]),['thread/start','turn/start']);assert.equal(calls[0][1].developerInstructions,'Game scope');assert.equal(calls[1][1].threadId,'new');assert.equal(b.resumedThread,'new');
});
test('empty missing rollout recovers once and retains game scope',async()=>{
 const b=bridge();b.state.threadId='missing';const calls=[];b.rpc=async(m,p)=>{calls.push(m);if(m==='thread/resume')throw Error('no rollout found for thread id missing');return {thread:{id:'replacement'}};};await b.resumeSelected();assert.deepEqual(calls,['thread/resume','thread/start']);assert.equal(b.state.threadId,'replacement');assert.equal(b.cwd,'/game');
});
test('existing history and unrelated failures never silently replace a chat',async()=>{
 for(const [messages,error] of [[[{role:'user',text:'Keep me'}],'no rollout found for thread id missing'],[[],'Connection failed']]){
 const b=bridge();b.state.threadId='missing';b.state.messages=messages;b.rpc=async m=>{assert.equal(m,'thread/resume');throw Error(error);};await assert.rejects(b.resumeSelected(),{message:error});assert.equal(b.state.threadId,'missing');assert.deepEqual(b.state.messages,messages);
 }
});
