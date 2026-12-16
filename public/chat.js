/* Shared Home Hub labels: preserve mounted control artwork and semantics. */
(()=>{
 if(globalThis.HubControlLabels)return;
 globalThis.HubControlLabels={set(control,value){
  if(!control)return;const text=String(value??'');
  const label=control.querySelector?.(':scope>.hub-control-label')||control;
  if(label.textContent!==text)label.textContent=text;
 }};
})();
/* End shared Home Hub labels */
(() => {
 const apiBase=document.body.dataset.chatApi||'/api/chat/';
 const $=id=>document.getElementById(id);let token='',retry=null,controller=null,lastMessages='',lastPrompts='',bridgeId=null,revision=-1,localError='',polling=false,submitting=false,interrupting=false,connected=false,activeTurn=null;
 const input=$('chat-input'),send=$('chat-send');
 let timingThread=null,timingKey='',replyDurations={},renderedReplies=new Map();
 function paintWorkedTimes(){
  for(const [id,article] of renderedReplies){
   const ms=replyDurations[id];if(!Number.isFinite(ms))continue;
   let label=article.querySelector(':scope>.chat-worked-time');if(!label){label=document.createElement('small');label.className='chat-worked-time';article.prepend(label);}
   const seconds=Math.round(ms/1000),minutes=Math.floor(seconds/60);
   label.textContent='Worked for '+(minutes?minutes+'m ':'')+(seconds%60)+'s';
  }
 }
 function syncWorkedTimes(s){
  if(timingThread!==s.threadId){timingThread=s.threadId;timingKey='';replyDurations={};}
  paintWorkedTimes();
  if(!s.threadId||s.activeTurn)return;
  const key=s.threadId+':'+s.messages.length+':'+(s.messages.at(-1)?.id||'');if(key===timingKey)return;timingKey=key;
  const thread=s.threadId;
  fetch(apiBase+'timing',{headers:{'X-Hub-Token':token},cache:'no-store'}).then(r=>r.ok?r.json():null).then(data=>{
   if(data?.threadId!==thread||timingThread!==thread)return;replyDurations=data.timings||{};paintWorkedTimes();
  }).catch(()=>{});
 }
 function setChatStatus(value){
  const status=$('chat-status');status.textContent=value;
  status.hidden=apiBase==='/api/eo-chat/'&&String(value).trim().toLowerCase()==='ready';
 }
 function syncComposer(){
  const hasDraft=!!input.value.trim();
  const interrupt=Boolean(activeTurn&&!hasDraft);
  const label=interrupt?'Interrupt reply':activeTurn?'Send follow-up':'Send message';
  send.type=interrupt?'button':'submit';
  send.setAttribute('aria-label',label);
  send.title=label;
  globalThis.HubControlLabels.set(send,interrupt?'Stop':'Send');
  send.disabled=!connected||submitting||interrupting||(!hasDraft&&!interrupt);
 }
 input.addEventListener('input',syncComposer);
 async function post(route,body={}){
  const r=await fetch(apiBase+route,{method:'POST',headers:{'Content-Type':'application/json','X-Hub-Token':token},body:JSON.stringify(body)});
  const result=await r.json();if(!r.ok)throw Error(result.error||'Could not send request.');return result;
 }
 // Keep recovery controls with this script so hub layout changes cannot remove them.
 if(!$('chat-refresh')){
  const controls=document.createElement('div');controls.className='chat-actions recovery';
  const latest=document.createElement('button');latest.id='chat-latest';latest.className='hub-utility-tool';latest.type='button';latest.hidden=true;latest.textContent='Latest replies ↓';
  const refresh=document.createElement('button');refresh.id='chat-refresh';refresh.type='button';refresh.className='text-button hub-utility-tool';refresh.hidden=true;refresh.textContent='Retry connection';
  controls.append(latest,refresh);$('chat-messages').after(controls);
 }
 const hidden=()=>document.hidden||!!$('chat')?.closest('[hidden]');
 const messages=$('chat-messages');
 const atLatest=()=>messages.scrollHeight-messages.scrollTop-messages.clientHeight<100;
 const syncLatest=()=>$('chat-latest').hidden=atLatest();
 messages.addEventListener('scroll',syncLatest,{passive:true});
 const showError=e=>{localError=e.message;$('chat-error').textContent=e.message;};
 const activityLabels={
  terminal:['Running a command…','Ran a command','Command failed'],
  read:['Reading files…','Read files','Could not read files'],
  search:['Searching files…','Searched files','File search failed'],
  edit:['Editing files…','Edited files','File edit failed'],
  browser:['Using the browser…','Used the browser','Browser action failed'],
  tool:['Using a tool…','Used a tool','Tool failed'],
  image:['Working with an image…','Processed an image','Image operation failed'],
  compact:['Optimizing the conversation · This can take a few minutes','Optimized the conversation','Conversation optimization failed'],
  agent:['Working with an agent…','Used an agent','Agent task failed']
 };
 const activityPaths={
  terminal:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z M7 8l3 3-3 3 M13 15h4',
  browser:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z M3 12h18 M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z',
  read:'M6 3h9l4 4v14H6Z M14 3v5h5 M9 12h7 M9 16h7',
  search:'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z M15 15l6 6',
  edit:'M14 5l5 5 M4 20l5-1L21 7l-4-4L5 15Z',
  tool:'M14 4a5 5 0 0 0-6 6L3 15a3 3 0 0 0 4 4l5-5a5 5 0 0 0 6-6l-3 3-3-3Z',
  compact:'M6 4H4v16h3 M18 20h2V4h-3 M9 7h6 M9 12h4 M9 17h6',
  agent:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4 21v-2a8 8 0 0 1 16 0v2',
  image:'M3 3h18v18H3Z M3 17l6-6 4 4 3-3 5 5 M8 7h.01'
 };
 function activityRow(message){
  const row=document.createElement('div');row.className='chat-activity';row.dataset.state=message.status;
  const labels=activityLabels[message.kind]||activityLabels.tool;
  const label=document.createElement('span');label.textContent=labels[message.status==='running'?0:message.status==='failed'?2:1];
  if(message.status==='interrupted')label.textContent=labels[0].replace(/…$/,'')+' · Interrupted';
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',activityPaths[message.kind]||activityPaths.tool);svg.append(path);row.append(svg,label);return row;
 }
 function render(s){
  if(s.bridgeId===bridgeId&&s.revision<revision)return;bridgeId=s.bridgeId;revision=s.revision;
  if($('session-title')){$('session-title').textContent=s.title||'Codex';$('chat-older').hidden=!s.historyCursor;document.querySelectorAll('[data-thread]').forEach(b=>b.setAttribute('aria-current',b.dataset.thread===s.threadId?'true':'false'));}
  $('chat-refresh').hidden=true;setChatStatus(s.status);$('chat-error').textContent=s.error||localError;
  activeTurn=s.activeTurn;syncComposer();
  const workspace=$('chat-workspace');if(workspace)workspace.textContent=s.workspace;
  const key=JSON.stringify(s.messages);if(key!==lastMessages){
   const box=messages,nearBottom=atLatest();lastMessages=key;
   box.replaceChildren();renderedReplies=new Map();for(const message of s.messages){
    if(message.role==='activity'){box.append(activityRow(message));continue;}
    const article=document.createElement('article');article.className='chat-message '+message.role;
    article.setAttribute('aria-label',message.role==='user'?'Your message':'Codex reply');
    if(message.role==='assistant')renderedReplies.set(message.id,article);
    const text=document.createElement('div');text.className='chat-text';text.textContent=message.text;
    article.append(text);if(message.failed){const warning=document.createElement('small');warning.textContent='Not delivered. Send again when connected.';article.append(warning);}box.append(article);
   }
   if(!s.messages.length){const p=document.createElement('p');p.textContent=document.body.dataset.chatApi==='/api/eo-chat/'?'What would you like to do in Endless Online? Give a task or ask about this playtest.':'What would you like to build? Choose a chat or start something new.';box.append(p);}
   if(nearBottom)box.scrollTop=box.scrollHeight;
   syncLatest();
  }
  syncWorkedTimes(s);
  const prompts=JSON.stringify(s.prompts);if(prompts===lastPrompts)return;lastPrompts=prompts;$('chat-prompts').replaceChildren();
  for(const prompt of s.prompts){
   const card=document.createElement('form');card.className='chat-prompt';
   const title=document.createElement('h3');title.textContent=prompt.method==='item/tool/requestUserInput'?'Codex needs your input':'Approval requested';card.append(title);
   const fields={};
   if(prompt.method==='item/tool/requestUserInput'){
    for(const q of prompt.params.questions){
     const label=document.createElement('label');label.textContent=q.question;const input=document.createElement('input');input.type=q.isSecret?'password':'text';input.required=true;input.maxLength=8000;fields[q.id]=input;label.append(input);card.append(label);
     for(const option of q.options||[]){const b=document.createElement('button');b.type='button';b.className='text-button hub-utility-tool';b.textContent=option.label;b.title=option.description||'';b.onclick=()=>input.value=option.label;card.append(b);}
    }
   }else{
    const detail=document.createElement('pre');detail.textContent=JSON.stringify(prompt.params,null,2);card.append(detail);
   }
   const actions=document.createElement('div');actions.className='chat-actions';
   const approve=document.createElement('button');approve.type='submit';approve.className='hub-utility-tool';approve.textContent=prompt.method==='item/tool/requestUserInput'?'Answer':'Approve';
   const decline=document.createElement('button');decline.type='button';decline.className='text-button hub-utility-tool';decline.textContent=prompt.method==='item/tool/requestUserInput'?'Stop task':'Decline';
   async function answer(decision){approve.disabled=decline.disabled=true;try{await post('answer',{id:prompt.id,decision,answers:Object.fromEntries(Object.entries(fields).map(([id,input])=>[id,input.value]))});}catch(e){showError(e);approve.disabled=decline.disabled=false;}}
   card.onsubmit=e=>{e.preventDefault();answer('accept');};decline.onclick=()=>answer('decline');actions.append(approve,decline);card.append(actions);$('chat-prompts').append(card);
  }
 }
 async function connect(){
  if(hidden())return;
  controller?.abort();controller=new AbortController();clearTimeout(retry);
  try{
   setChatStatus('Connecting…');
   const status=await fetch('/api/status',{signal:controller.signal});if(!status.ok)throw Error('Hub unavailable');token=(await status.json()).token;
   const r=await fetch(apiBase+'events',{headers:{'X-Hub-Token':token},signal:controller.signal});if(!r.ok)throw Error('Unable to connect to chat.');
   connected=true;syncComposer();
   const reader=r.body.getReader(),decoder=new TextDecoder();let buffer='';
   while(true){const {value,done}=await reader.read();if(done)throw Error('Connection closed. Reconnecting…');buffer+=decoder.decode(value,{stream:true});let index;while((index=buffer.indexOf('\n'))>=0){const line=buffer.slice(0,index);buffer=buffer.slice(index+1);if(line.trim())render(JSON.parse(line));}}
  }catch(e){if(e.name==='AbortError')return;setChatStatus('Disconnected · reconnecting');$('chat-refresh').hidden=false;retry=setTimeout(connect,3000);}
 }
 async function refreshState(){
  if(polling||hidden())return;polling=true;
  try{
   if(!token){const status=await fetch('/api/status',{cache:'no-store'});if(!status.ok)throw Error();token=(await status.json()).token;}
   let r=await fetch(apiBase+'state',{headers:{'X-Hub-Token':token},cache:'no-store'});
   if(r.status===403){token='';throw Error();}
   if(!r.ok)throw Error();const state=await r.json();connected=true;render(state);syncComposer();
  }catch{setChatStatus('Connection interrupted · retrying');$('chat-refresh').hidden=false;}
  finally{polling=false;}
 }
 if($('session-list')){
  let sessions=[],cursor=null,loading=false,query='',searchTimer;
  const sidebar=$('session-sidebar');
  function close(){sidebar.classList.remove('is-open');$('sessions-open').setAttribute('aria-expanded','false');$('sessions-open').focus();}
  $('sessions-close').onclick=close;
  $('sessions-open').onclick=()=>{sidebar.classList.add('is-open');$('sessions-open').setAttribute('aria-expanded','true');$('session-search').focus();loadSessions(true);};
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  function draw(){
   const list=$('session-list');list.replaceChildren();const project=$('session-project').value;
   const groups=new Map();for(const t of sessions){if(project&&project!==t.cwd)continue;if(!groups.has(t.cwd))groups.set(t.cwd,[]);groups.get(t.cwd).push(t);}
   for(const [cwd,threads] of groups){const heading=document.createElement('h3');heading.textContent='▱ '+(cwd?.split('/').filter(Boolean).pop()||'Other chats');heading.title=cwd;list.append(heading);
    for(const t of threads){const button=document.createElement('button');button.type='button';button.className='session-row';button.dataset.thread=t.id;button.textContent=t.title;button.title=t.title;
     button.onclick=async()=>{button.disabled=true;try{await post('select',{threadId:t.id});localError='';await refreshState();$('chat-messages').scrollTop=$('chat-messages').scrollHeight;close();}catch(e){showError(e);$('sessions-status').textContent=e.message;}finally{button.disabled=false;}};list.append(button);}
   }
   if(!groups.size)list.textContent='No chats found.';
  }
  async function loadSessions(reset=false){
   if(loading)return;loading=true;$('sessions-status').textContent='Loading chats…';
   try{
    if(!token){const r=await fetch('/api/status');token=(await r.json()).token;}
    const q=new URLSearchParams({q:query});if(!reset&&cursor)q.set('cursor',cursor);
    const r=await fetch(apiBase+'threads?'+q,{headers:{'X-Hub-Token':token},cache:'no-store'});const page=await r.json();if(!r.ok)throw Error(page.error);
    sessions=reset?page.data:[...sessions,...page.data];cursor=page.nextCursor;
    const selected=$('session-project').value,projects=[...new Set(sessions.map(t=>t.cwd).filter(Boolean))];
    $('session-project').replaceChildren(new Option('All projects',''),...projects.map(p=>new Option(p.split('/').filter(Boolean).pop(),p)));if(projects.includes(selected))$('session-project').value=selected;
    draw();$('sessions-more').hidden=!cursor;$('sessions-status').textContent='';
   }catch(e){$('sessions-status').textContent=e.message;}finally{loading=false;}
  }
  $('sessions-more').onclick=()=>loadSessions();$('session-project').onchange=draw;
  $('session-search').oninput=()=>{clearTimeout(searchTimer);searchTimer=setTimeout(async()=>{query=$('session-search').value;while(loading)await new Promise(r=>setTimeout(r,100));loadSessions(true);},300);};
  $('session-new').onclick=async()=>{try{await post('new',{cwd:$('session-project').value||undefined});await refreshState();loadSessions(true);close();$('chat-input').focus();}catch(e){$('sessions-status').textContent=e.message;}};
  $('chat-older').onclick=async()=>{try{await post('older');await refreshState();}catch(e){showError(e);}};
  loadSessions(true);
 }
 $('chat-refresh').onclick=()=>{refreshState();connect();};
 $('chat-latest').onclick=()=>{$('chat-messages').scrollTop=$('chat-messages').scrollHeight;$('chat-latest').hidden=true;};
 $('chat-form').onsubmit=async e=>{
  e.preventDefault();
  const text=input.value;
  if(send.type!=='submit'||send.disabled||!text.trim())return;
  submitting=true;syncComposer();localError='';$('chat-error').textContent='';
  try{
   await post('message',{text});
   if(input.value===text){input.value='';window.HubComposer?.resize(input);}
   messages.scrollTop=messages.scrollHeight;
   await refreshState();
  }catch(e){showError(e);}
  finally{submitting=false;syncComposer();}
 };
 send.onclick=async()=>{
  if(send.type!=='button'||send.disabled)return;
  interrupting=true;syncComposer();
  try{await post('stop');await refreshState();}
  catch(e){showError(e);}
  finally{interrupting=false;syncComposer();}
 };
 const syncVisibility=()=>{if(hidden()){controller?.abort();clearTimeout(retry);}else{refreshState();connect();}};
 document.addEventListener('visibilitychange',syncVisibility);window.addEventListener('hashchange',syncVisibility);
 setInterval(refreshState,3000);refreshState();connect();
})();
