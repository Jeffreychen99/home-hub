/* Feature layouts follow their named game screens; business nodes stay in place. */
(()=>{
 if(window.HubScenes)return;
 const visible=e=>!e.closest('[hidden]');
 const active=()=>[...document.querySelectorAll('.app-screen:not([hidden])')].find(visible)||(document.body.dataset.activeView==='codex'?document.querySelector('#chat'):document.querySelector('#app-content')||document.querySelector('main'));
 function resolve(){
  if(document.body.dataset.activeView==='app'&&window.HubFeatures?.scene())return window.HubFeatures.scene();
  const panel=active(),id=panel?.id||'',label=panel?.getAttribute('aria-label')||'';
  if(document.body.dataset.activeView==='home')return {kind:'home',section:'Home Hub',title:'Home Hub',root:document.querySelector('main'),panel};
  const adapted=window.HubSceneAdapter?.resolve({panel,id,label});
  if(adapted)return adapted;
  if(document.body.dataset.activeView==='style')return {kind:'options',section:'Style',title:'',root:document.querySelector('#style-library'),panel};
  if(document.body.dataset.activeView==='codex')return {kind:'event',section:'Codex',title:'Chats',root:document.querySelector('#chat'),panel};
  return {kind:'options',section:'Home Hub',title:label||'Computer',root:document.querySelector('main'),panel};
 }
 let last="",queued=false;
 function refresh(){
  queued=false;if(document.body.dataset.activeView==='app')return resolve();const scene=resolve();document.body.dataset.meleeScene=scene.kind;document.body.dataset.meleeSection=scene.section;
  for(const root of document.querySelectorAll('.melee-scene-root'))if(root!==scene.root||scene.kind==='home')root.classList.remove('melee-scene-root');
  window.HubSceneAdapter?.refresh?.(scene);
  if(scene.kind==='home'){document.querySelectorAll('.melee-scene-title').forEach(e=>e.hidden=true);return scene;}
  if(!scene.root)return scene;scene.root.classList.add('melee-scene-root');
  if(scene.root.id!=='chat'){
   const headingHost=scene.root.querySelector(':scope>.finance-shell-header')||scene.root;
   let title=headingHost.querySelector(':scope>.melee-scene-title');
   if(!title){title=document.createElement('div');title.className='melee-scene-title';title.setAttribute('aria-hidden','true');const section=document.createElement('span'),name=document.createElement('strong');title.append(section,name);headingHost.prepend(title);}
   title.hidden=false;if(title.firstChild.textContent!==scene.section)title.firstChild.textContent=scene.section;if(title.lastChild.textContent!==scene.title)title.lastChild.textContent=scene.title;
   for(const h of scene.root.querySelectorAll('.intro h1,.app-screen>header h1,.app-screen>h1'))h.classList.add('scene-caption-source');
  }
  for(const nav of document.querySelectorAll('.finance-screen-host>.screen-nav,#session-list'))for(const [index,button] of [...nav.querySelectorAll('button')].entries()){button.classList.add('melee-row');if(!button.hasAttribute('aria-label'))button.setAttribute('aria-label',button.textContent.trim());button.dataset.rowNumber=String(index+1).padStart(2,'0');}
  for(const row of document.querySelectorAll('.mover-row,.account-line,.session-row'))row.classList.add('melee-data-row');
  const key=scene.kind+':'+scene.title+':'+(scene.panel?.id||'');if(last!==key){last=key;window.dispatchEvent(new CustomEvent('hub:scene',{detail:scene}));}
  return scene;
 }
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(refresh);}};
 window.HubScenes={resolve,active,refresh};
 new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('.app-screen,.youtube-result,.discovery-column,.session-row')||n.querySelector('.app-screen,.youtube-result,.discovery-column,.session-row')))))schedule();}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
 window.addEventListener('hashchange',schedule);refresh();
})();
