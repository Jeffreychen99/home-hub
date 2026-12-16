import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';
import {replyTimings,readChatTimings} from './chat-timing.mjs';
const completed=(text,ms)=>JSON.stringify({type:'event_msg',payload:{type:'task_complete',last_agent_message:text,duration_ms:ms}});
test('only actual completed durations for unique visible assistant replies are returned',()=>{
 const messages=[{id:'a',role:'assistant',text:'Done'},{id:'b',role:'user',text:'Private'}];
 assert.deepEqual(replyTimings(['invalid',completed('Done',70000),completed('Private',4000),completed('Unrelated',5)],messages),{a:70000});
 assert.deepEqual(replyTimings([completed('Done',-1)],messages),{});
 assert.deepEqual(replyTimings([completed('Done',100)],messages.concat({id:'c',role:'assistant',text:'Done'})),{});
});
test('selected thread lookup returns metadata only and confines rollout paths',async()=>{
 const root=await mkdtemp(path.join(os.tmpdir(),'hub-timing-'));
 try{
  const file=path.join(root,'run.jsonl');await writeFile(file,completed('Done',68000)+'\n');
  const db=new DatabaseSync(path.join(root,'state_5.sqlite'));db.exec('CREATE TABLE threads(id TEXT,rollout_path TEXT)');db.prepare('INSERT INTO threads VALUES (?,?)').run('selected',file);db.prepare('INSERT INTO threads VALUES (?,?)').run('outside',fileURLToPath(import.meta.url));db.close();
  const state={threadId:'selected',messages:[{id:'reply',role:'assistant',text:'Done'}]};
  assert.deepEqual(await readChatTimings(state,root),{reply:68000});assert.deepEqual(await readChatTimings({...state,threadId:'missing'},root),{});assert.deepEqual(await readChatTimings({...state,threadId:'outside'},root),{});
 }finally{await rm(root,{recursive:true,force:true});}
});
