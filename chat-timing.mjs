import {open,readdir,realpath} from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {DatabaseSync} from 'node:sqlite';

const MAX_BYTES=4*1024*1024;
// Return only durations for unambiguous, already-visible final replies.
export function replyTimings(lines,messages){
 const byText=new Map(),result={};
 for(const m of messages||[])if(m.role==='assistant'&&m.text){const ids=byText.get(m.text)||[];ids.push(m.id);byText.set(m.text,ids);}
 for(const line of lines){
  let record;try{record=JSON.parse(line);}catch{continue;}
  const p=record.payload;if(record.type!=='event_msg'||p?.type!=='task_complete')continue;
  const ids=byText.get(p.last_agent_message),ms=p.duration_ms;
  if(ids?.length===1&&Number.isSafeInteger(ms)&&ms>=0)result[ids[0]]=ms;
 }
 return result;
}
export async function readChatTimings(state,codexHome=process.env.CODEX_HOME||path.join(os.homedir(),'.codex')){
 if(!state.threadId)return {};
 const files=(await readdir(codexHome)).filter(n=>/^state_\d+\.sqlite$/.test(n)).sort((a,b)=>Number(b.match(/\d+/)[0])-Number(a.match(/\d+/)[0]));
 if(!files.length)return {};
 const db=new DatabaseSync(path.join(codexHome,files[0]),{readOnly:true});let row;
 try{row=db.prepare('SELECT rollout_path FROM threads WHERE id = ?').get(state.threadId);}finally{db.close();}
 if(!row)return {};
 const base=await realpath(codexHome),file=await realpath(row.rollout_path);
 if(!file.startsWith(base+path.sep))return {};
 const handle=await open(file,'r');
 try{
  const stat=await handle.stat(),start=Math.max(0,stat.size-MAX_BYTES),buffer=Buffer.alloc(Math.min(stat.size,MAX_BYTES));
  const {bytesRead}=await handle.read(buffer,0,buffer.length,start);
  const lines=buffer.subarray(0,bytesRead).toString('utf8').split('\n');if(start)lines.shift();
  return replyTimings(lines,state.messages);
 }finally{await handle.close();}
}
