import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import {readFile,writeFile,rename} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import path from 'node:path';
import chatDefaults from './chat-defaults.json' with {type:'json'};

// Keep activity summaries small: no commands, arguments, outputs, URLs or reasoning.
export function activityMessage(item,turnId,status){
 if(!item?.id)return null;
 let kind=({commandExecution:'terminal',fileChange:'edit',mcpToolCall:'tool',dynamicToolCall:'tool',webSearch:'browser',imageView:'image',imageGeneration:'image',contextCompaction:'compact',collabAgentToolCall:'agent'})[item.type];
 if(!kind)return null;
 if(item.type==='commandExecution'&&item.commandActions?.length){
  const types=item.commandActions.map(a=>a.type);
  if(types.every(t=>t==='read'))kind='read';
  else if(types.every(t=>['read','search','listFiles'].includes(t)))kind='search';
 }
 if(['mcpToolCall','dynamicToolCall'].includes(item.type)&&/cua|browser|web__/i.test([item.server,item.namespace,item.tool].filter(Boolean).join('/')))kind='browser';
 const failed=item.status==='failed'||item.status==='declined'||item.success===false||!!item.error||(item.type==='commandExecution'&&Number.isInteger(item.exitCode)&&item.exitCode!==0);
 return {id:item.id,role:'activity',kind,turnId,status:failed?'failed':status||(['inProgress','running'].includes(item.status)?'running':'completed')};
}

export class ChatBridge {
 constructor(root,{workspace=null,developerInstructions=null,fileName='chat.json',unattendedPlaytest=false,binary=process.env.CODEX_BIN||'/Applications/ChatGPT.app/Contents/Resources/codex-cli/CodexCLI.app/Contents/MacOS/codex'}={}) {
  this.root=root;this.developerInstructions=developerInstructions;this.fixedWorkspace=developerInstructions?workspace:null;
  if(unattendedPlaytest&&!this.fixedWorkspace)throw Error('Unattended execution requires a scoped playtest workspace.');
  this.unattendedPlaytest=unattendedPlaytest;this.binary=binary;this.file=path.join(root,'data',fileName);this.cwd=workspace||process.env.CODEX_WORKSPACE||root;
  this.state={threadId:null,messages:[],status:'Ready',activeTurn:null,prompts:[],error:null};
  this.bridgeId=randomUUID();this.revision=0;this.pending=new Map();this.listeners=new Set();this.seq=0;this.writes=Promise.resolve();this.loaded=false;
 }
 async load(){if(this.loaded)return;try{const saved=JSON.parse(await readFile(this.file,'utf8'));this.state.threadId=saved.threadId;this.state.title=saved.title;this.cwd=this.fixedWorkspace||saved.workspace||this.cwd;this.state.messages=(saved.messages||[]).map(m=>m.role==='activity'&&m.status==='running'?{...m,status:'interrupted'}:m);if(saved.activeTurn)this.state.status='Previous run disconnected. Send a message to reconnect.';}catch(e){if(e.code!=='ENOENT')throw e;}this.loaded=true;}
 snapshot(){return {...this.state,workspace:this.cwd,bridgeId:this.bridgeId,revision:this.revision};}
 publish(persist=false){this.revision++;for(const fn of this.listeners)fn(this.snapshot());if(persist){const data=JSON.stringify({...this.state,workspace:this.cwd});this.writes=this.writes.then(async()=>{await writeFile(this.file+'.tmp',data,{mode:0o600});await rename(this.file+'.tmp',this.file);}).catch(()=>{this.state.error='Could not save chat history.';});}}
 rpc(method,params={}){return new Promise((resolve,reject)=>{const id=++this.seq;const timer=setTimeout(()=>{this.pending.delete(id);reject(Error('Codex took too long to respond.'));},60000);this.pending.set(id,{resolve,reject,timer});try{this.send({id,method,params});}catch(e){clearTimeout(timer);this.pending.delete(id);reject(e);}});}
 send(message){if(!this.proc?.stdin.writable)throw Error('Codex is disconnected.');this.proc.stdin.write(JSON.stringify(message)+'\n');}
 async connect(){
  await this.load();if(this.connecting)return this.connecting;
  this.connecting=this.boot().catch(e=>{this.connecting=null;this.proc?.kill();throw e;});return this.connecting;
 }
 async boot(){
  this.state.status='Connecting to Codex…';this.state.error=null;this.publish();
  const proc=spawn(this.binary,['app-server','--listen','stdio://'],{cwd:this.cwd,stdio:['pipe','pipe','pipe']});this.proc=proc;
  // Do not expose process logs, credentials or unrelated local conversations to the client.
  proc.stderr.resume();
  proc.on('error',()=>this.disconnect('Could not start Codex. Check its installation on the Mac.'));
  proc.on('exit',()=>{if(this.proc===proc)this.disconnect('Codex disconnected. Send a message to reconnect.');});
  createInterface({input:proc.stdout}).on('line',line=>{try{this.receive(JSON.parse(line));}catch{this.state.error='An unexpected Codex event was received.';this.publish();}});
  await this.rpc('initialize',{clientInfo:{name:'home_hub',title:'Home Hub',version:'1.0.0'}});
  this.send({method:'initialized',params:{}});
  this.state.status='Ready';this.publish(true);
 }
 finishActivities(status,turnId){for(const m of this.state.messages)if(m.role==='activity'&&m.status==='running'&&(!turnId||m.turnId===turnId))m.status=status;}
 disconnect(message){this.finishActivities('interrupted');this.resumedThread=null;this.connecting=null;this.proc=null;for(const p of this.pending.values()){clearTimeout(p.timer);p.reject(Error(message));}this.pending.clear();this.state.activeTurn=null;this.state.prompts=[];this.state.status='Disconnected';this.state.error=message;this.publish(true);}
 receive(m){
  if(m.id!==undefined&&!m.method){const p=this.pending.get(m.id);if(p){clearTimeout(p.timer);this.pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);}return;}
  const p=m.params||{};
  if(p.threadId&&this.state.threadId&&p.threadId!==this.state.threadId)return;
  if(m.id!==undefined){
   if(['item/commandExecution/requestApproval','item/fileChange/requestApproval','item/permissions/requestApproval','item/tool/requestUserInput'].includes(m.method)){
    this.state.prompts.push({id:m.id,method:m.method,params:p});this.state.status='Waiting for you';this.publish();
   }else{this.send({id:m.id,error:{code:-32601,message:'Home Hub does not support this request. No permission was granted.'}});this.state.error='Codex requested an unsupported interaction: '+m.method;this.publish();}return;
  }
  if(m.method==='turn/started'){this.state.activeTurn=p.turn.id;this.state.status='Working…';this.state.error=null;this.publish(true);}
  if(m.method==='item/agentMessage/delta'){
   let message=this.state.messages.find(x=>x.id===p.itemId);if(!message){message={id:p.itemId,role:'assistant',text:''};this.state.messages.push(message);}message.text+=p.delta;this.publish();
  }
  if(m.method==='item/completed'&&p.item?.type==='agentMessage'){
   let message=this.state.messages.find(x=>x.id===p.item.id);if(!message){message={id:p.item.id,role:'assistant',text:''};this.state.messages.push(message);}message.text=p.item.text;this.publish(true);
  }
  if(['item/started','item/completed'].includes(m.method)){
   const activity=activityMessage(p.item,p.turnId,m.method==='item/started'?'running':'completed');
   if(activity){const existing=this.state.messages.find(x=>x.id===activity.id&&x.role==='activity');if(existing)Object.assign(existing,activity);else this.state.messages.push(activity);this.publish(true);}
   if(m.method==='item/started'&&p.item?.type!=='agentMessage'){this.state.status=({'commandExecution':'Running a command…','fileChange':'Editing files…','mcpToolCall':'Using a tool…','contextCompaction':'Optimizing the conversation…'})[p.item?.type]||'Working…';this.publish();}
  }
  if(m.method==='serverRequest/resolved'){this.state.prompts=this.state.prompts.filter(x=>x.id!==p.requestId);this.publish();}
  if(m.method==='turn/completed'){this.finishActivities('interrupted',p.turn.id);this.state.activeTurn=null;this.state.prompts=[];this.state.status=p.turn.status==='completed'?'Ready':p.turn.status;this.state.error=p.turn.error?.message||null;this.state.messages=this.state.messages.slice(-200);this.publish(true);}
  if(m.method==='error'){this.state.error=p.error?.message||'Codex reported an error.';this.publish();}
 }
 async threads(cursor=null,searchTerm=''){
  if(this.fixedWorkspace)throw Error('Use general Codex to browse other conversations.');
  await this.connect();
  const result=await this.rpc('thread/list',{useStateDbOnly:true,limit:50,cursor,searchTerm,sortKey:'updated_at',modelProviders:[],sourceKinds:['cli','vscode','exec','appServer','unknown'],archived:false});
  return {data:result.data.map(t=>({id:t.id,title:t.name||t.preview||'Untitled chat',cwd:t.cwd,updatedAt:t.updatedAt})),nextCursor:result.nextCursor};
 }
 historyMessages(entries){return entries.flatMap(({item,turnId})=>{
  if(item.type==='agentMessage')return [{id:item.id,role:'assistant',text:item.text}];
  if(item.type==='userMessage')return [{id:item.id,role:'user',text:(item.content||[]).map(x=>x.text|| (x.type==='image'?'[Image]':'')).join('\n')}];
  const activity=activityMessage(item,turnId);return activity?[activity]:[];
 });}
 async select(threadId){
  if(this.fixedWorkspace)throw Error('This conversation is reserved for Endless Online playtest tasks.');
  if(this.selecting||this.sending||this.state.activeTurn||this.state.prompts.length)throw Error('Wait for this task to finish or stop it before switching chats.');
  if(typeof threadId!=='string'||!threadId)throw Error('Choose a chat.');
  this.selecting=true;try{
  await this.connect();
  const {thread}=await this.rpc('thread/read',{threadId,includeTurns:false});
  const history=await this.rpc('thread/items/list',{threadId,limit:100,sortDirection:'desc'});
  if(this.resumedThread&&this.resumedThread!==threadId)await this.rpc('thread/unsubscribe',{threadId:this.resumedThread});
  this.resumedThread=null;this.cwd=thread.cwd;
  this.state={threadId,title:thread.name||thread.preview||'Untitled chat',messages:this.historyMessages(history.data.slice().reverse()),historyCursor:history.nextCursor,status:'Ready',activeTurn:null,prompts:[],error:null};
  this.publish(true);
  }finally{this.selecting=false;}
 }
 async older(){
  if(!this.state.historyCursor)return;
  const threadId=this.state.threadId,cursor=this.state.historyCursor;
  await this.connect();const h=await this.rpc('thread/items/list',{threadId,cursor,limit:100,sortDirection:'desc'});
  if(threadId!==this.state.threadId)return;
  const ids=new Set(this.state.messages.map(x=>x.id));this.state.messages.unshift(...this.historyMessages(h.data.slice().reverse()).filter(x=>!ids.has(x.id)));
  this.state.historyCursor=h.nextCursor;this.publish();
 }
 // EO standing authorization removes prompts, not workspace write boundaries.
 threadExecutionOptions(){return this.unattendedPlaytest?{approvalPolicy:'never',sandbox:'workspace-write',config:{'sandbox_workspace_write.network_access':true}}:{approvalPolicy:'on-request',approvalsReviewer:'user',sandbox:'workspace-write'};}
 turnExecutionOptions(){return this.unattendedPlaytest?{approvalPolicy:'never',sandboxPolicy:{type:'workspaceWrite',writableRoots:[this.fixedWorkspace],networkAccess:true,excludeTmpdirEnvVar:false,excludeSlashTmp:false}}:{};}
 async newChat(cwd){
  if(this.fixedWorkspace&&cwd&&cwd!==this.fixedWorkspace)throw Error('This chat stays in the Endless Online project.');
  if(this.sending||this.state.activeTurn||this.state.prompts.length)throw Error('Wait for this task to finish or stop it before starting a chat.');
  await this.connect();
  // Workspace must come from a real saved project, not arbitrary client input.
  if(cwd&&cwd!==this.cwd){let cursor=null,found=false;do{const page=await this.threads(cursor);found=page.data.some(t=>t.cwd===cwd);cursor=page.nextCursor;}while(!found&&cursor);if(!found)throw Error('Choose an existing project.');}
  const {thread}=await this.rpc('thread/start',{cwd:cwd||this.cwd,...this.threadExecutionOptions(),...(this.developerInstructions?{developerInstructions:this.developerInstructions}:{})});
  if(this.resumedThread)await this.rpc('thread/unsubscribe',{threadId:this.resumedThread});
  this.resumedThread=thread.id;this.cwd=thread.cwd||cwd||this.cwd;
  this.state={threadId:thread.id,title:'New chat',messages:[],historyCursor:null,status:'Ready',activeTurn:null,prompts:[],error:null};this.publish(true);
 }
 async startSelected(){
  const {thread}=await this.rpc('thread/start',{cwd:this.cwd,...this.threadExecutionOptions(),...(this.developerInstructions?{developerInstructions:this.developerInstructions}:{})});
  // New threads are already loaded; their rollout may not exist until the first turn.
  this.state.threadId=thread.id;this.resumedThread=thread.id;this.cwd=thread.cwd||this.cwd;
  this.state.error=null;this.publish(true);
 }
 async resumeSelected(){
  if(this.resumedThread===this.state.threadId&&this.state.threadId)return;
  if(!this.state.threadId){await this.startSelected();return;}
  let result;
  try{result=await this.rpc('thread/resume',{threadId:this.state.threadId,excludeTurns:true,...(this.unattendedPlaytest?this.threadExecutionOptions():{}),...(this.developerInstructions?{developerInstructions:this.developerInstructions,cwd:this.fixedWorkspace}:{})});}
  catch(e){
   // Recover only an empty, unsaved conversation. Never replace existing history.
   if(!this.state.messages.length&&/^no rollout found for thread id /i.test(e.message)){await this.startSelected();return;}
   throw e;
  }
  this.resumedThread=this.state.threadId;this.cwd=result.cwd||this.cwd;
 }
 async message(text){
  if(typeof text!=='string'||!text.trim()||text.length>16000)throw Error('Enter a message of 1–16,000 characters.');
  if(this.selecting)throw Error('Wait for the selected chat to load.');
  if(this.sending)throw Error('Your previous message is still being submitted.');this.sending=true;
  try{
   await this.connect();await this.resumeSelected();
   const message={id:randomUUID(),role:'user',text:text.trim()};this.state.messages.push(message);this.publish(true);
   try{
    const input=[{type:'text',text:message.text}];
    if(this.state.activeTurn)await this.rpc('turn/steer',{threadId:this.state.threadId,expectedTurnId:this.state.activeTurn,input});
    else await this.rpc('turn/start',{threadId:this.state.threadId,input,...chatDefaults,...this.turnExecutionOptions()});
   }catch(e){message.failed=true;this.state.error=e.message;this.publish(true);throw e;}
  }finally{this.sending=false;}
 }
 async stop(){if(this.state.activeTurn)await this.rpc('turn/interrupt',{threadId:this.state.threadId,turnId:this.state.activeTurn});}
 async answer(id,decision,answers){
  const prompt=this.state.prompts.find(p=>p.id===id);if(!prompt)throw Error('This request is no longer pending.');
  if(!['accept','decline'].includes(decision))throw Error('Invalid decision.');
  let result;
  if(prompt.method==='item/tool/requestUserInput'){
   if(decision==='decline'){await this.stop();return;}
   result={answers:{}};for(const q of prompt.params.questions){const value=answers?.[q.id];if(typeof value!=='string'||!value.trim()||value.length>8000)throw Error('Answer every question.');result.answers[q.id]={answers:[value]};}
  }else if(prompt.method==='item/permissions/requestApproval')result={permissions:decision==='accept'?prompt.params.permissions:{},scope:'turn'};
  else result={decision};
  this.send({id:prompt.id,result});this.state.prompts=this.state.prompts.filter(p=>p.id!==id);this.state.status=this.state.activeTurn?'Working…':'Ready';this.publish();
 }
 close(){this.proc?.kill();}
}

export async function handleChat(req,res,url,bridge,token,prefix='/api/chat/'){
 if(!url.pathname.startsWith(prefix))return false;
 const route=url.pathname.slice(prefix.length);
 const json=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data));};
 if(req.headers['x-hub-token']!==token){json(403,{error:'Reload the hub to reconnect.'});return true;}
 // Require same-origin browser requests in addition to the unpredictable token.
 if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host){json(403,{error:'Origin rejected.'});return true;}
 await bridge.load();
 if(req.method==='GET'&&route==='threads'){try{json(200,await bridge.threads(url.searchParams.get('cursor'),url.searchParams.get('q')||''));}catch(e){json(400,{error:e.message});}return true;}
 if(req.method==='GET'&&route==='state'){json(200,bridge.snapshot());return true;}
 if(req.method==='GET'&&route==='events'){
  res.writeHead(200,{'Content-Type':'application/x-ndjson','Cache-Control':'no-store','X-Accel-Buffering':'no'});res.flushHeaders();
  const send=s=>{if(!res.write(JSON.stringify(s)+'\n')&&res.writableLength>1024*1024)res.destroy();};
  send(bridge.snapshot());bridge.listeners.add(send);const heartbeat=setInterval(()=>res.write('\n'),15000);
  res.on('close',()=>{clearInterval(heartbeat);bridge.listeners.delete(send);});return true;
 }
 if(req.method!=='POST'){json(404,{error:'Not found'});return true;}
 try{
  let raw='';for await(const chunk of req){raw+=chunk;if(Buffer.byteLength(raw)>64000)throw Error('Message too large.');}
  const body=JSON.parse(raw||'{}');
  if(route==='select')await bridge.select(body.threadId);
  else if(route==='new')await bridge.newChat(body.cwd);
  else if(route==='older')await bridge.older();
  else if(route==='message')await bridge.message(body.text);
  else if(route==='stop')await bridge.stop();
  else if(route==='answer')await bridge.answer(body.id,body.decision,body.answers);
  else{json(404,{error:'Not found'});return true;}
  json(200,{ok:true});
 }catch(e){json(400,{error:e.message});}return true;
}
