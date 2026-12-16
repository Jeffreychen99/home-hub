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
let token;
let financeDestination=null;
function openFinanceDefault(){return false;}

const $=id=>document.getElementById(id);
async function refresh(){try{const r=await fetch('/api/status');if(!r.ok)throw Error('Server unavailable');const s=await r.json();token=s.token;window.HubFinanceOrigin=new URL(s.financeURL).origin;financeDestination='/finances/investments/#screen/overview';for(const [id,path] of [['finance-link','/'],['finance-investments','/investments/'],['finance-accounts','/connections/']]){const u=new URL('/finances'+path,location.origin);if(['http:','https:'].includes(u.protocol))$(id).href=u.href;}document.querySelector('.feature-card[href="#finance"]')?.setAttribute('href',financeDestination);openFinanceDefault();$('connection').textContent='● Connected';$('hostname').textContent=s.hostname;$('details').textContent=`${(s.memoryTotal/2**30).toFixed(0)} GB memory · Up ${Math.floor(s.uptime/3600)} hours`;$('jobs').replaceChildren();if(!s.jobs.length){const p=document.createElement('p');p.className='empty';p.textContent='No runs yet. Start with a system check.';$('jobs').append(p);}for(const j of s.jobs){const d=document.createElement('details');d.className='job';const summary=document.createElement('summary');const name=document.createElement('span');name.textContent=`✓ ${j.name} · ${j.status}`;const time=document.createElement('time');time.textContent=new Date(j.startedAt).toLocaleString();summary.append(name,time);const pre=document.createElement('pre');pre.textContent=j.output;d.append(summary,pre);$('jobs').append(d);}}catch(e){$('connection').textContent='Offline';$('error').textContent='Cannot reach your Mac. Check its power and connection.';}}
$('run').onclick=async()=>{$('run').disabled=true;$('error').textContent='';try{const r=await fetch('/api/jobs/diagnostics',{method:'POST',headers:{'X-Hub-Token':token}});if(!r.ok)throw Error('Unable to run check. Refresh and try again.');await refresh();$('jobs').firstElementChild.open=true;if(['#computer','#computer/status'].includes(location.hash))location.hash='computer/activity';}catch(e){$('error').textContent=e.message;}finally{$('run').disabled=false;}};
$('refresh').onclick=refresh;refresh();setInterval(refresh,30000);

// Keep the home screen focused; initialize each tool when first opened.
const loadedViews=new Set();
function showView(){
 if(openFinanceDefault())return;
 const aliases={chat:'codex',everyday:'app',finance:'app'};
 const requested=location.hash.slice(1).split('/')[0]||'home';
 const view=aliases[requested]||(['home','codex','finance','computer','style','app'].includes(requested)?requested:'home');
 for(const element of document.querySelectorAll('[data-view]'))element.hidden=element.dataset.view!==view&&!(element.dataset.view==='detail'&&view!=='home');
 document.body.classList.toggle('codex-view',view==='codex');
 document.body.dataset.activeView=view;
 document.title=`${{home:'Home',codex:'Codex',finance:'Finances',computer:'Computer',style:'Style',app:'Home Hub'}[view]} · Home Hub`;
 if(!loadedViews.has(view)&&['codex','finance'].includes(view)){
  loadedViews.add(view);const script=document.createElement('script');script.src=view==='codex'?'/chat.js':'/finance.js';
  script.onerror=()=>{loadedViews.delete(view);document.getElementById(view==='codex'?'chat-error':'finance-status').textContent='Unable to load this tool. Return home and try again.';};document.head.append(script);
 }
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',showView);showView();

// Selection is visual only: each menu link still opens with one tap.
const menuCards=[...document.querySelectorAll('.feature-card')];
// Draw the whole rail and circular end in one coordinate system. Only its straight span changes.
const buttonGeometry=new ResizeObserver(entries=>{
 for(const {target,contentRect} of entries){
  const width=target.clientWidth,height=target.clientHeight;if(!height)continue;
  const {w,c,outer,hole,counter}=HubMelee.geometry(width,height),id='continuous-'+menuCards.indexOf(target);
  let svg=target.querySelector('.button-continuous');
  if(!svg){target.querySelectorAll('.button-rail,.button-round-cap').forEach(e=>e.remove());svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','melee-button-art button-continuous');svg.setAttribute('aria-hidden','true');target.prepend(svg);}
  svg.setAttribute('viewBox',`0 0 ${w} 100`);
  svg.innerHTML=`<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-30" y="-30" width="${w+60}" height="160"><rect x="-30" y="-30" width="${w+60}" height="160" fill="white"/><path d="${hole} ${counter}" fill="black"/></mask><linearGradient id="${id}-fade" x1="0" y1="8" x2="0" y2="92" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#8f6c2c" stop-opacity=".08"/><stop offset=".07" stop-color="#98762e" stop-opacity=".7"/><stop offset=".11" stop-color="#99752b"/><stop offset=".89" stop-color="#99752b"/><stop offset=".93" stop-color="#98762e" stop-opacity=".7"/><stop offset="1" stop-color="#8f6c2c" stop-opacity=".08"/></linearGradient></defs><path class="button-surface" d="${outer}"/><path class="button-body-fill" d="M46 17H${c-2}V83H28L14 63Z"/><g mask="url(#${id})"><path class="button-aura" fill-rule="evenodd" d="${outer} ${hole} ${counter}"/></g><path class="button-rim continuous-rim" fill="url(#${id}-fade)" fill-rule="evenodd" d="${outer} ${hole} ${counter}"/><circle class="continuous-halo" cx="${c}" cy="50" r="35"/>${HubMelee.rings(c,"selection-ripples","selection-ripple")}<path class="button-glint" d="M28 83L14 63L46 17H${c}"/>`;
 }
});menuCards.forEach(card=>buttonGeometry.observe(card));

function selectMenu(card){
 const title=document.getElementById('preview-title'),links=document.getElementById('preview-links');
 const preview=document.querySelector('.menu-preview');if(preview&&preview.dataset.feature!==String(menuCards.indexOf(card))){preview.dataset.feature=menuCards.indexOf(card);preview.classList.remove('changing');void preview.offsetWidth;preview.classList.add('changing');}
 if(title&&links){title.textContent=card.querySelector('h2').textContent;
 const base='/finances';
 const shortcuts=[[['Open Codex','#codex']],[['Search & Discover','/music/#search']],[['Daily changes',base+'/investments/#screen/overview'],['Spending',base+'/'],['Accounts',base+'/connections/']],[['Watch','/endless#watch'],['Tasks','/endless#tasks'],['Ask Codex','/endless#codex']],[['Library','#style/library'],['Skills','#style/skills'],['Theme','#style/theme'],['Rules','#style/rules']]][menuCards.indexOf(card)]||[];
 links.replaceChildren(...shortcuts.map(([name,url])=>{const a=document.createElement('a');a.textContent=name;a.href=url;return a;}));}

 menuCards.forEach(item=>item.classList.toggle('is-selected',item===card));
 document.getElementById('menu-description').textContent=card.querySelector('p').textContent;
}
menuCards.forEach(card=>{card.addEventListener('pointerenter',()=>{selectMenu(card);if(document.activeElement?.classList.contains('feature-card'))card.focus({preventScroll:true});});card.addEventListener('focus',()=>selectMenu(card));});
// Arrow keys move the highlighted feature; normal link activation handles Enter.
document.addEventListener('keydown',event=>{
 if(document.body.dataset.activeView!=='home'||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
 if(event.target.closest('input,textarea,select,button,[contenteditable="true"]'))return;
 const index=Math.max(0,menuCards.findIndex(card=>card.classList.contains('is-selected')));
 const delta={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[event.key];
 if(delta){event.preventDefault();const card=menuCards[(index+delta+menuCards.length)%menuCards.length];selectMenu(card);card.focus({preventScroll:true});}
 else if(event.key==='Enter'&&(!event.target.closest('a')||event.target.closest('.feature-card'))){event.preventDefault();menuCards[index].click();}
});


/* Focused app screens */
(() => {
function createHubScreens(root,entries,{prefix='',initial=entries[0].id,navLabel='Sections',onSelect=()=>{},routing=true,contentOnly=false}={}){
 const nav=document.createElement('nav');nav.className='screen-nav';nav.setAttribute('aria-label',navLabel);
 const stack=document.createElement('div');stack.className='screen-stack';root.classList.add('screen-host');
 const panels=new Map(),buttons=new Map();let selected=null;
 for(const entry of entries){
  const panel=document.createElement('section');panel.className='app-screen';panel.id='screen-'+prefix.replaceAll('/','-')+entry.id;panel.setAttribute('aria-label',entry.label);panel.tabIndex=0;
  for(const node of entry.nodes.filter(Boolean))panel.append(node);
  const button=document.createElement('button');button.type='button';button.textContent=entry.label;button.setAttribute('aria-controls',panel.id);
  button.onclick=()=>select(entry.id,true);nav.append(button);stack.append(panel);panels.set(entry.id,panel);buttons.set(entry.id,button);
 }
 root.append(stack,nav);
 function current(){const hash=location.hash.slice(1);return hash.startsWith(prefix)?hash.slice(prefix.length).split('/')[0]:null;}
 function select(id,push=false,settled=false){if(!panels.has(id)||buttons.get(id)?.disabled)id=[...buttons].find(([,b])=>!b.disabled&&!b.hidden)?.[0]||initial;
  if(!contentOnly&&!settled&&selected!==null&&selected!==id&&window.HubTransitionSwap)return window.HubTransitionSwap(()=>select(id,push,true));
  selected=id;
  for(const [key,panel] of panels){panel.hidden=key!==id;buttons.get(key).setAttribute('aria-current',key===id?'page':'false');}
  if(push&&routing&&location.hash!=='#'+prefix+id)location.hash=prefix+id;
  onSelect(id);window.dispatchEvent(new Event('resize'));
 }
 const hash=()=>select(current());if(routing)window.addEventListener('hashchange',hash);
 select(current()||initial);
 return {select,panels,buttons,dispose(){window.removeEventListener('hashchange',hash)}};
}

 const $=id=>document.getElementById(id);
 const finance=$('everyday'),panel=finance.querySelector('.finance-panel'),content=$('finance-content');
 const columns=panel.querySelector('.finance-columns'),parts=[...columns.children];
 const commonHeader=document.createElement('div');commonHeader.className='screen-heading';
 commonHeader.append(finance.querySelector('.section-title'),panel.querySelector('.finance-heading'),$('finance-status'));finance.prepend(commonHeader);
 const overview=[panel.querySelector('.finance-totals'),panel.querySelector('.finance-note'),panel.querySelector('.finance-links')];
 const freshness=panel.querySelector('.finance-freshness');freshness.open=true;
 createHubScreens(content,[{id:'summary',label:'Summary',nodes:overview},{id:'categories',label:'Categories',nodes:[parts[0]]},{id:'expenses',label:'Expenses',nodes:[parts[1]]},{id:'data',label:'Data',nodes:[freshness]}],{prefix:'finance/',navLabel:'Finance views'});
 columns.remove();
 const style=$('style-library');
 const styleScreens=createHubScreens(style,[
  {id:'library',label:'Library',nodes:[$('style-specimens')]},
  {id:'skills',label:'Skills',nodes:[$('style-skills')]},
  {id:'theme',label:'Theme',nodes:[$('style-theme')]},
  {id:'rules',label:'Rules',nodes:[$('style-rules')]},
 ],{prefix:'style/',navLabel:'Style sections',contentOnly:true});
 for(const button of styleScreens.buttons.values())button.classList.add('hub-nav-tab');
 const specimens=style.querySelectorAll('[data-style-specimen]');
 const defaultSpecimen=specimens[0].textContent;
 $('style-preview-text').addEventListener('input',event=>{
  for(const specimen of specimens)specimen.textContent=event.target.value||defaultSpecimen;
 });
 const descriptions={
  options:'Settings and reference screens',
  event:'Portfolio, spending, and chat',
  stage:'Music search and editing',
  character:'Playtest Watch and Tasks',
 };
 $('style-scene').addEventListener('change',event=>{
  const sample=$('style-scene-sample');
  const choice=event.target.selectedOptions[0];
  sample.dataset.styleScene=choice.value;
  sample.querySelector('p').textContent=choice.textContent;
  sample.querySelector('span').textContent=descriptions[choice.value];
 });
 style.addEventListener('click',async event=>{
  const button=event.target.closest('[data-style-copy]');
  if(!button)return;
  const card=button.closest('article'),title=card.querySelector('h2').textContent;
  const steps=[...card.querySelectorAll('li')].map((step,index)=>(index+1)+'. '+step.textContent);
  const status=style.querySelector('.style-copy-status');
  try{await navigator.clipboard.writeText([title,...steps].join('\n'));status.textContent='Copied '+title.toLowerCase()+'.';}
  catch{status.textContent='Clipboard unavailable. Select and copy the steps directly.';}
 });
 const computer=[...document.querySelectorAll('[data-view="computer"]')];
 const screen=document.createElement('section');screen.dataset.view='computer';screen.hidden=true;computer[0].before(screen);
 computer.forEach(n=>{delete n.dataset.view;n.hidden=false;});
 createHubScreens(screen,[{id:'status',label:'Computer',nodes:computer.slice(0,2)},{id:'activity',label:'Activity',nodes:computer.slice(2)}],{prefix:'computer/',navLabel:'Computer views'});
 showView();
})();

let demoChanges=0;
document.querySelector('.style-navigation-demo')?.addEventListener('click',event=>{
 const button=event.target.closest('[data-demo-view]');if(!button||button.getAttribute('aria-pressed')==='true')return;
 for(const item of document.querySelectorAll('[data-demo-view]'))item.setAttribute('aria-pressed',String(item===button));
 const descriptions={Portfolio:'daily changes',Spending:'monthly progress',Accounts:'connected institutions'};
 document.getElementById('style-demo-content').textContent=button.dataset.demoView+' · '+descriptions[button.dataset.demoView];
 document.getElementById('style-demo-status').textContent='Frame retained · '+(++demoChanges)+' view changes';
});

const computerLink=document.querySelector('.hub-footer a');if(computerLink){computerLink.textContent='Computer';computerLink.className='computer-shortcut hub-utility-tool home-computer';document.body.append(computerLink);}
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
;
/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();

/* Shared Home Hub motion: source-backed geometry, clocks and camera response. */
(() => {
 const clamp=(value,min=-1,max=1)=>Math.max(min,Math.min(max,value));
 function axisAngle(input){const x=clamp(input);return Math.abs(x)<=.4?0:30*(x-Math.sign(x)*.4)/.6;}
 function loopFrame(frame,{start,end,loop}){if(frame<start)return start;if(loop==null)return Math.min(frame,end);return frame<end?frame:loop+(frame-end)%(end-loop);}
 function geometry(width,height){const w=width/height*100,c=w-50;return {w,c,outer:`M42 8H${c}A42 42 0 0 1 ${c} 92H24L5 64Z`,hole:`M46 17H${c}A33 33 0 0 1 ${c+4} 82.8V94H${c-1}V68C${c+23} 64 ${c+23} 32 ${c-2} 31V83H28L14 63Z`,counter:`M${c+4} 43V55C${c+12} 53 ${c+12} 45 ${c+4} 43Z`};}
 function keyValue(keys,time){let k=keys[0];for(const next of keys){if(next.time>time)break;k=next;}if(!k)return 0;if(k.kind==='Constant')return k.p0;const t=clamp(k.duration?(time-k.time)/k.duration:1,0,1);if(k.kind==='Linear')return k.p0+(k.p1-k.p0)*t;return (2*t*t*t-3*t*t+1)*k.p0+(t*t*t-2*t*t+t)*k.d0+(-2*t*t*t+3*t*t)*k.p1+(t*t*t-t*t)*k.d1;}
 const api={axisAngle,loopFrame,geometry,keyValue,camera:{pitch:0,yaw:0},target:{pitch:0,yaw:0}};
 api.ringTracks=[[{"kind":"Linear","time":0,"duration":59,"p0":0.149993896484375,"p1":0},{"kind":"Linear","time":59,"duration":59,"p0":0,"p1":0},{"kind":"Linear","time":118,"duration":1,"p0":0,"p1":0.249969482421875},{"kind":"Linear","time":119,"duration":50,"p0":0.249969482421875,"p1":0},{"kind":"Linear","time":169,"duration":49,"p0":0,"p1":0},{"kind":"Linear","time":218,"duration":1,"p0":0,"p1":0.25},{"kind":"Linear","time":219,"duration":50,"p0":0.25,"p1":0},{"kind":"Constant","time":269,"p0":0}],[{"kind":"Linear","time":0,"duration":29,"p0":0.029998779296875,"p1":0},{"kind":"Constant","time":29,"p0":0},{"kind":"Linear","time":60,"duration":50,"p0":0.20831298828125,"p1":0},{"kind":"Linear","time":110,"duration":39,"p0":0,"p1":0},{"kind":"Linear","time":149,"duration":1,"p0":0,"p1":0.249969482421875},{"kind":"Linear","time":150,"duration":60,"p0":0.249969482421875,"p1":0},{"kind":"Linear","time":210,"duration":39,"p0":0,"p1":0},{"kind":"Linear","time":249,"duration":1,"p0":0,"p1":0.249969482421875},{"kind":"Linear","time":250,"duration":60,"p0":0.249969482421875,"p1":0},{"kind":"Constant","time":310,"p0":0}],[{"kind":"Linear","time":0,"duration":59,"p0":0.149993896484375,"p1":0},{"kind":"Constant","time":59,"p0":0},{"kind":"Linear","time":70,"duration":10,"p0":0.041656494140625,"p1":0},{"kind":"Linear","time":80,"duration":40,"p0":0,"p1":0},{"kind":"Linear","time":120,"duration":0,"p0":0,"p1":0.249969482421875},{"kind":"Linear","time":120,"duration":60,"p0":0.249969482421875,"p1":0},{"kind":"Linear","time":180,"duration":38,"p0":0,"p1":0},{"kind":"Linear","time":218,"duration":2,"p0":0,"p1":0.249969482421875},{"kind":"Linear","time":220,"duration":60,"p0":0.249969482421875,"p1":0},{"kind":"Constant","time":280,"p0":0}]];
 globalThis.HubMelee=api;
 if(typeof document==='undefined')return;
 const base=document.currentScript?.src||location.href;api.ringURL=new URL('melee-assets/ring.png',base).href;
 api.rings=(center,groupClass,waveClass)=>`<g class="${groupClass}" transform="translate(${center} 50)">${[0,1,2].map(i=>`<image class="${waveClass}" data-ring="${i}" x="-36" y="-36" width="72" height="72" href="${api.ringURL}"/>`).join('')}</g>`;
 api.setPointer=(x,y)=>{api.target.yaw=axisAngle(x?Math.sign(x)*(.4+.6*Math.abs(clamp(x))):0);api.target.pitch=axisAngle(y?Math.sign(y)*(.4+.6*Math.abs(clamp(y))):0);};
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let last=performance.now(),cameraFrame=0;
 const pointer=api.setPointer;api.setPointer=(x,y)=>{pointer(x,y);wakeCamera();};
 let previousStage=null,previousTransform='';
 function wakeCamera(){if(!cameraFrame&&!document.hidden){last=performance.now();cameraFrame=requestAnimationFrame(cameraStep);}}
 function cameraStep(now){cameraFrame=0;const dt=Math.min(Math.max((now-last)/1000,.001),.1);last=now;
  for(const axis of ['pitch','yaw']){const target=reduced.matches?0:api.target[axis];api.camera[axis]+=(target-api.camera[axis])*(1-Math.exp(-dt*12));if(Math.abs(api.camera[axis]-target)<.001)api.camera[axis]=target;}
  const stage=window.HubFeatures?.scene()?.root||(document.body.dataset.activeView==='codex'?document.querySelector('#chat'):null)||document.querySelector('#app-content')||document.querySelector('main');
  if(stage){if(!stage.classList.contains('melee-camera-stage'))stage.classList.add('melee-camera-stage');
   let transform='none';
   if(!reduced.matches&&(api.camera.pitch||api.camera.yaw)){const p=api.camera.pitch*Math.PI/180,y=api.camera.yaw*Math.PI/180,cp=Math.cos(p),sp=Math.sin(p),cy=Math.cos(y),sy=Math.sin(y);const matrix=[cy,sy*sp,sy*cp,0,0,cp,-sp,0,-sy,cy*sp,cy*cp,0,0,0,0,1];const distance=stage.clientHeight/(2*Math.tan(41.53899765*Math.PI/360));transform=`perspective(${distance}px) matrix3d(${matrix.join(',')})`;}
   if(stage!==previousStage||transform!==previousTransform){stage.style.setProperty('--menu-camera',transform);previousStage=stage;previousTransform=transform;}
  }
  if(!document.hidden&&['pitch','yaw'].some(axis=>api.camera[axis]!== (reduced.matches?0:api.target[axis])))cameraFrame=requestAnimationFrame(cameraStep);
 }
 window.addEventListener('resize',wakeCamera);window.addEventListener('hashchange',wakeCamera);document.addEventListener('visibilitychange',wakeCamera);reduced.addEventListener('change',wakeCamera);
 wakeCamera();document.body.classList.add('melee-motion-ready');
 const selected=e=>e.matches('.is-selected,[aria-current=page],[aria-current=true],[aria-selected=true],[aria-pressed=true]');
 const motionRoots=new Set([document]);
 api.watchRoot=root=>{motionRoots.add(root);const observer=new MutationObserver(()=>watch());observer.observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['class','aria-current','aria-selected','aria-pressed']});watch();return ()=>{observer.disconnect();motionRoots.delete(root);for(const a of timelines)if(a.effect?.target?.getRootNode()===root){a.cancel();timelines.delete(a)}}};api.refreshMotion=()=>watch();
 const ringAnimations=new WeakMap(),known=new WeakMap(),epoch=performance.now(),timelines=new Set();
 reduced.addEventListener('change',()=>{for(const a of timelines){if(!a.effect?.target?.isConnected){a.cancel();timelines.delete(a);}else if(reduced.matches)a.pause();else a.play();}});
 function watch(){for(const a of timelines)if(!a.effect?.target?.isConnected){a.cancel();timelines.delete(a);}
 [...motionRoots].flatMap(root=>[...root.querySelectorAll('.feature-card,.hub-control')]).forEach(control=>{
  const was=known.get(control),is=selected(control)&&control.getClientRects().length>0;if(was===undefined||was!==is){known.set(control,is);control.dataset.motionState=is?'selected':'idle';
   if(is&&was===false&&!reduced.matches){const rim=control.querySelector('.continuous-rim,.hc-rim');rim?.animate([{opacity:.65},{opacity:1}],{duration:10/60*1000,easing:'linear'});}
  }
  control.querySelectorAll('[data-ring]').forEach(ring=>{
   if(!is){const old=ringAnimations.get(ring);if(old){old.cancel();timelines.delete(old);ringAnimations.delete(ring);delete ring.dataset.motionBound;}return;}
   if(ring.dataset.motionBound)return;ring.dataset.motionBound='true';const keys=api.ringTracks[Number(ring.dataset.ring)];
   const frames=Array.from({length:201},(_,i)=>{const scale=keyValue(keys,50+i)/.25*2.15;return {offset:i/200,transform:`scale(${Math.max(0,scale)})`,opacity:scale>.005?1:0};});
   const animation=ring.animate(frames,{duration:200/60*1000,iterations:Infinity,easing:'linear'});animation.currentTime=performance.now()-epoch;timelines.add(animation);ringAnimations.set(ring,animation);if(reduced.matches)animation.pause();
  });
 });}
 let pending=false;new MutationObserver(records=>{if(records.every(r=>r.type==='attributes'&&r.attributeName==='data-motion-state'))return;if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;watch();})}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','aria-current','aria-selected','aria-pressed']});
 // A panel transition has an explicit exit, entrance, then idle phase.
 const panel=document.querySelector('.menu-preview'),pane=panel?.querySelector('.preview-pane');let transition=0;
 if(panel&&pane){new MutationObserver(()=>{const ticket=++transition;pane.getAnimations().forEach(a=>a.cancel());panel.dataset.motionState='exit';if(reduced.matches){panel.dataset.motionState='idle';return;}
  const exit=pane.animate([{opacity:1},{opacity:0}],{duration:5/60*1000,fill:'forwards'});
  exit.finished.then(()=>{if(ticket!==transition)return;panel.dataset.motionState='enter';exit.cancel();const enter=pane.animate([{opacity:0,translate:'12px 0'},{opacity:1,translate:'0 0'}],{duration:50/60*1000,easing:'cubic-bezier(.18,.8,.25,1)',fill:'both'});enter.finished.then(()=>{if(ticket===transition){panel.dataset.motionState='idle';enter.cancel();}}).catch(()=>{});}).catch(()=>{});
 }).observe(panel,{attributes:true,attributeFilter:['data-feature']});}
 watch();
})();

/* Shared Home Hub menu drag: pointer input, including mobile implicit capture. */
(() => {
 if(window.hubMenuDragInstalled)return;window.hubMenuDragInstalled=true;
 const capture=document.body;
 let drag=null,suppressClick=false;
 const home=()=>capture.dataset.activeView==='home';
 const clamp=value=>Math.max(-1,Math.min(1,value));
 const move=(x,y)=>HubMelee.setPointer(clamp(x),clamp(y));
 function reset(){
  const previous=drag;drag=null;
  capture.classList.remove('menu-dragging');move(0,0);
  if(previous&&capture.hasPointerCapture(previous.id))capture.releasePointerCapture(previous.id);
 }
 document.addEventListener('pointerdown',event=>{
  if(drag||event.isPrimary===false||
     (event.pointerType!=='touch'&&event.button!==0)||
     (event.composedPath?.()[0]||event.target).closest?.('input,textarea,select,button,summary,[contenteditable=true],[role=button],[role=slider],.portfolio-chart,.business-explorer,audio,video'))return;
  suppressClick=false;drag={id:event.pointerId,x:event.clientX,y:event.clientY,moved:false};
 });
 document.addEventListener('pointermove',event=>{
  if(!drag||drag.id!==event.pointerId)return;
  const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
  if(!drag.moved&&Math.hypot(dx,dy)<7)return;
  // Feature pages reserve vertical touch gestures for their lists and forms.
  if(!drag.moved&&!home()&&event.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)){reset();return;}
  drag.moved=true;capture.classList.add('menu-dragging');
  // A touch starts with implicit capture on its original target. Transferring it
  // emits lostpointercapture there; only loss from our owner cancels the drag.
  if(!capture.hasPointerCapture(event.pointerId))capture.setPointerCapture(event.pointerId);
  if(event.pointerType==='touch'&&event.cancelable)event.preventDefault();
  move(dx/Math.min(230,innerWidth*.5),dy/Math.min(200,innerHeight*.35));
 },{passive:false});
 document.addEventListener('pointerup',event=>{
  if(!drag||drag.id!==event.pointerId)return;
  suppressClick=drag.moved;reset();
 });
 document.addEventListener('pointercancel',event=>{if(drag?.id===event.pointerId)reset();});
 document.addEventListener('lostpointercapture',event=>{
  if(event.target===capture&&drag?.id===event.pointerId)reset();
 });
 document.addEventListener('click',event=>{
  if(suppressClick&&event.detail!==0){event.preventDefault();event.stopImmediatePropagation();suppressClick=false;}
 },true);
 document.addEventListener('dragstart',event=>{if(drag)event.preventDefault();});
 window.addEventListener('blur',reset);window.addEventListener('hashchange',reset);
})();

/* Sibling pages retain their shell; only the changed content is transitioned. */
(()=>{
 if(window.HubFamilyNavigation)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let active=null,animation=null,epoch=0;
 function swap(root,update){
  const ticket=++epoch;active?.skipTransition();animation?.cancel();
  const commit=()=>{if(ticket===epoch)return update();};
  if(reduced.matches){commit();return Promise.resolve();}
  if(document.startViewTransition){
   const transition=document.startViewTransition(commit);active=transition;
   transition.finished.catch(()=>{}).finally(()=>{if(active===transition)active=null;});
   return transition.updateCallbackDone;
  }
  commit();const body=root.querySelector(':scope > .finance-body');
  if(body?.animate){animation=body.animate([{opacity:.72},{opacity:1}],{duration:120,easing:'ease-out'});animation.finished.catch(()=>{});}
  return Promise.resolve();
 }
 reduced.addEventListener('change',()=>{if(reduced.matches){active?.skipTransition();animation?.cancel();}});
 window.HubFamilyNavigation={swap};
})();

/* One Finance page shell. Page content fills slots; it never owns the outer grid. */
(()=>{
 if(window.HubFinanceShell)return;
 document.querySelectorAll('.finance-tabs>a:not(.hub-return)').forEach(link=>link.classList.add('hub-nav-tab')); 
 function mount(host,{refreshSlot,refreshFeedback,content}={}){
  const existing=host.querySelector(':scope > .finance-body');if(existing&&!content)return existing;
  const source=content||host;
  const body=source.querySelector(':scope > .w,:scope > .wrap')||document.createElement('div');
  if(!body.parentElement)body.append(...source.childNodes);
  body.classList.add('finance-body');
  const header=host.querySelector(':scope > .finance-shell-header')||document.createElement('div');header.className='finance-shell-header';
  const toolbar=header.querySelector(':scope > .finance-toolbar')||document.createElement('div');toolbar.replaceChildren();toolbar.className='finance-toolbar';toolbar.setAttribute('role','group');toolbar.setAttribute('aria-label','Page controls');
  const scope=body.querySelector('#spending-tools,.finance-lookup-controls');
  if(scope){scope.classList.add('finance-scope-controls');toolbar.append(scope);}
  if(refreshSlot){
   // Find this page's form before attaching the persistent slot from the old page.
   const form=body.querySelector('.finance-refresh-form');
   refreshSlot.replaceChildren();refreshFeedback?.replaceChildren();
   if(form){const button=form.querySelector('button');if(button){button.classList.remove('hub-compact','hub-utility-tool');button.classList.add('hub-control');globalThis.HubControlLabels?.set(button,'Refresh');}refreshSlot.append(form);const status=form.querySelector('[role=status]');if(status&&refreshFeedback)refreshFeedback.append(status);}
   toolbar.append(refreshSlot);
  }
  if(toolbar.parentElement!==header)header.append(toolbar);host.classList.add('finance-shell');
  if(existing)existing.replaceWith(body);else host.replaceChildren(header,body);
  return body;
 }
 window.HubFinanceShell={mount};
})();

/* Feature layouts follow their named game screens; business nodes stay in place. */
(()=>{
 if(window.HubScenes)return;
 const visible=e=>!e.closest('[hidden]');
 const active=()=>[...document.querySelectorAll('.app-screen:not([hidden])')].find(visible)||(document.body.dataset.activeView==='codex'?document.querySelector('#chat'):document.querySelector('#app-content')||document.querySelector('main'));
 function resolve(){
  if(document.body.dataset.activeView==='app'&&window.HubFeatures?.scene())return window.HubFeatures.scene();
  const panel=active(),id=panel?.id||'',label=panel?.getAttribute('aria-label')||'';
  if(document.body.dataset.activeView==='home')return {kind:'home',section:'Home Hub',title:'Home Hub',root:document.querySelector('main'),panel};
  if(document.body.classList.contains('endless-page'))return {kind:'character',section:'Endless Online',title:label||'Watch',root:document.querySelector('main'),panel};
  if(document.querySelector('#search-form'))return {kind:'stage',section:'Music',title:document.querySelector('#page-title')?.textContent||label||'Add',root:document.querySelector('main'),panel};
  if(document.querySelector('#app-content'))return {kind:/connections|settings|budget|rules|backups/.test(location.pathname)||/settings|rules/.test(id)?'options':'event',section:'Finances',title:label||panel?.querySelector('h1')?.textContent||(location.pathname.startsWith('/investments')?'Portfolio':location.pathname==='/'?'Progress':'Accounts'),root:document.querySelector('#app-content'),panel};
  if(document.body.dataset.activeView==='style')return {kind:'options',section:'Style',title:'',root:document.querySelector('#style-library'),panel};
  if(document.body.dataset.activeView==='codex')return {kind:'event',section:'Codex',title:'Chats',root:document.querySelector('#chat'),panel};
  return {kind:'options',section:'Home Hub',title:label||'Computer',root:document.querySelector('main'),panel};
 }
 let last='',queued=false,waveform=null,updatePreview=()=>{};const decorated=new WeakSet();
 function refresh(){
  queued=false;if(document.body.dataset.activeView==='app')return resolve();const scene=resolve();document.body.dataset.meleeScene=scene.kind;document.body.dataset.meleeSection=scene.section;
  for(const root of document.querySelectorAll('.melee-scene-root'))if(root!==scene.root||scene.kind==='home')root.classList.remove('melee-scene-root');
  if(scene.section==='Music'){const method=document.querySelector('label[for=search-mode]'),query=document.querySelector('#query-label');if(method&&method.textContent!=='Source')method.textContent='Source';if(query&&query.textContent!=='Search')query.textContent='Search';}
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
  // Keep the source title/edit controls together; one large preview beside metadata.
  const details=document.querySelector('#screen-details>.details');
  if(details&&!decorated.has(details)){
   decorated.add(details);const figure=document.createElement('figure');figure.className='track-gallery';figure.setAttribute('aria-label','Selected audio');
   const wave=document.createElement('canvas');wave.width=720;wave.height=360;wave.setAttribute('aria-hidden','true');const caption=document.createElement('figcaption'),name=document.createElement('strong'),artist=document.createElement('span');caption.append(name,artist);figure.append(wave,caption);details.prepend(figure);
   const update=()=>{name.textContent=document.querySelector('#title')?.value||'Selected audio';artist.textContent=document.querySelector('#artist')?.value||'';if(waveform?.length){const ctx=wave.getContext('2d'),peak=Math.max(...waveform,.01);ctx.clearRect(0,0,720,360);ctx.fillStyle='#d9bd58';for(let x=0;x<720;x+=2){const start=Math.floor(x/720*waveform.length),end=Math.max(start+1,Math.ceil((x+2)/720*waveform.length));let v=0;for(let i=start;i<end;i++)v=Math.max(v,waveform[i]||0);const h=Math.max(1,v/peak*270);ctx.fillRect(x,180-h/2,1.5,h);}}};
   updatePreview=update;details.addEventListener('input',update);window.addEventListener('hashchange',update);window.addEventListener('music:prepared',update);update();
  }
  const key=scene.kind+':'+scene.title+':'+(scene.panel?.id||'');if(last!==key){last=key;window.dispatchEvent(new CustomEvent('hub:scene',{detail:scene}));}
  return scene;
 }
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(refresh);}};
 window.HubScenes={resolve,active,refresh};
 new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('.app-screen,.youtube-result,.discovery-column,.session-row')||n.querySelector('.app-screen,.youtube-result,.discovery-column,.session-row')))))schedule();}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
 window.addEventListener('hashchange',schedule);window.addEventListener('music:waveform',event=>{waveform=event.detail;updatePreview();});window.addEventListener('music:recommendations',schedule);refresh();
})();

/* Generated by background/build-scene-tracks.py; original HSD samples. */
;window.HubSceneTracks={};

/* Shared Home Hub controls: preserve the control itself, its listeners and text updates. */
(() => {
 if(window.hubControlsInstalled)return;window.hubControlsInstalled=true;
 // A click inside the already-focused panel does not reset :focus-visible
 // in Chrome. Track pointer input separately for the panel outline only.
 let pointerPanel;
 function clearPanelPointerFocus(){
  pointerPanel?.removeAttribute('data-pointer-focused');
  pointerPanel=undefined;
 }
 document.addEventListener('pointerdown',event=>{
  clearPanelPointerFocus();
  pointerPanel=event.target.closest?.('.app-screen');
  pointerPanel?.setAttribute('data-pointer-focused','');
 },true);
 document.addEventListener('keydown',clearPanelPointerFocus,true);
 const selector='button:not(.feature-card):not(.explain-number):not(.sort-column):not(.category-toggle),a.button,a.brand,.app-tabs>a,.codex-toolbar>a,.upload-label';
 let sequence=0;
 const ids=new WeakMap(),artwork=new WeakMap(),labels=new WeakMap();
 function draw(control){
  const height=control.clientHeight,width=control.clientWidth;
  if(!height||!width||control.classList.contains('hub-compact')||control.classList.contains('hub-utility-tool'))return;
  let art=control.querySelector(':scope>.hub-control-art')||artwork.get(control);
  const {w,c,outer,hole,counter}=HubMelee.geometry(width,height);if(w<150)return;
  if(!ids.has(control))ids.set(control,'hub-control-'+(++sequence));
  const id=ids.get(control);
  if(!art){art=document.createElementNS('http://www.w3.org/2000/svg','svg');art.setAttribute('class','hub-control-art');art.setAttribute('aria-hidden','true');art.setAttribute('focusable','false');artwork.set(control,art);}if(art.parentElement!==control)control.prepend(art);
  const key=`${width}:${height}`;if(art.dataset.size===key)return;art.dataset.size=key;
  art.setAttribute('viewBox',`0 0 ${w} 100`);
  art.innerHTML=`<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="${w+40}" height="140"><rect x="-20" y="-20" width="${w+40}" height="140" fill="white"/><path d="${hole} ${counter}" fill="black"/></mask><linearGradient id="${id}-fade" x1="0" y1="8" x2="0" y2="92" gradientUnits="userSpaceOnUse"><stop stop-color="#99752b" stop-opacity=".1"/><stop offset=".12" stop-color="#99752b"/><stop offset=".88" stop-color="#99752b"/><stop offset="1" stop-color="#99752b" stop-opacity=".1"/></linearGradient></defs><path class="hc-surface" d="${outer}"/><path class="hc-fill" d="M46 17H${c-2}V83H28L14 63Z"/><g mask="url(#${id})"><path class="hc-aura" fill-rule="evenodd" d="${outer} ${hole} ${counter}"/></g><path class="hc-rim" fill="url(#${id}-fade)" fill-rule="evenodd" d="${outer} ${hole} ${counter}"/><circle class="hc-halo" cx="${c}" cy="50" r="35"/>${HubMelee.rings(c,"hc-waves","hc-wave-image")}<path class="hc-glint" d="M28 83L14 63L46 17H${c}"/>`;
  art.querySelector('.hc-rim').style.setProperty('--hc-idle',`url(#${id}-fade)`);
 }
 const resize=new ResizeObserver(entries=>entries.forEach(({target})=>draw(target)));
 function decorate(control){
   if(control.matches('.screen-nav>button,.finance-tabs>a:not(.hub-return)'))control.classList.add('hub-nav-tab');
   if(control.closest('.feature-menu')||control.matches('.account-name-editor>button,.melee-row,.hub-utility-tool,.melee-back'))return;
   if(!control.classList.contains('hub-control')){
    const compact=(control.textContent.trim().length<3||control.matches('.account-name-editor>button,.melee-row,.hub-utility-tool,.melee-back'));
    control.classList.add('hub-control');if(compact)control.classList.add('hub-compact');
    if(/^(kill playtest|stop|delete|remove|cancel)/i.test(control.textContent.trim()))control.classList.add('hub-danger');
    resize.observe(control);
   }
   if(!control.classList.contains('hub-compact')){for(const node of [...control.childNodes]){if(node.nodeType===Node.TEXT_NODE&&node.textContent.trim()){const label=labels.get(control)||document.createElement('span');label.className='hub-control-label';if(label.textContent!==node.textContent)label.textContent=node.textContent;labels.set(control,label);node.replaceWith(label);}}}
   draw(control);
 }
 function scan(){document.querySelectorAll(selector).forEach(decorate);}
 let pending=false;
 new MutationObserver(records=>{
  for(const record of records){
   // Repair legacy whole-control writes before the browser can present a blank frame.
   const control=record.target.closest?.('.hub-control');
   if(control?.isConnected&&!record.target.closest?.('.hub-control-art'))decorate(control);
   for(const node of record.removedNodes){if(node.nodeType===Node.ELEMENT_NODE&&!node.isConnected){if(node.classList.contains('hub-control'))resize.unobserve(node);node.querySelectorAll('.hub-control').forEach(e=>resize.unobserve(e));}}
  }
  if(records.every(r=>r.target.closest?.('.hub-control-art')))return;
  if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;scan()});}
 }).observe(document.body,{childList:true,subtree:true});
 scan();
})();

// Optional local-asset renderer; CSS remains available if graphics initialization fails.
(() => {
 if(document.querySelector('script[data-melee-background]'))return;
 const current=document.currentScript;if(!current)return;
 const script=document.createElement('script');script.src=new URL('melee-background.js',current.src).href;script.dataset.meleeBackground='true';document.head.append(script);
})();

/* Original rigid-mesh sprite adapter. Text and controls remain accessible DOM. */
(()=>{
 let fontReady=0;
 const fitCache=new WeakMap();
 const fit=e=>{
  const title=e.querySelector('.feature-card h2');
  const label=title||e.querySelector(':scope>.hub-control-label');
  if(!label||!e.clientWidth)return;
  const computed=typeof getComputedStyle==='function'?getComputedStyle(e):null;
  const left=parseFloat(computed?.paddingLeft)||0,right=parseFloat(computed?.paddingRight)||0;
  const key=[e.clientWidth,e.clientHeight,label.textContent,fontReady,left,right].join(':');
  if(fitCache.get(e)===key)return;
  const available=Math.max(1,e.clientWidth-e.clientHeight*(title?1.2:1.65)-6);
  const width=label.scrollWidth;
  if(!width)return;
  const scale=Math.min(title ? .96 : 1,available/width);
  e.style.setProperty(title?'--native-label-fit':'--native-control-fit',scale);
  if(!title)e.style.setProperty('--native-control-shift',(-e.clientHeight*.175-(left-right)/2)+'px');
  fitCache.set(e,key);
 };

 const inView=new Set(),visibility=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)inView.add(e.target);else inView.delete(e.target);}}),cache=new Map();let cachePixels=0;
 const controls=new Map(),selected=e=>e.matches('.is-selected,[aria-selected=true],[aria-current=page],[aria-current=true],[aria-pressed=true],[aria-expanded=true],.hub-control:hover:not(:disabled),.hub-control:focus-visible');
 let interactionPending=false;
 const resize=new ResizeObserver(entries=>{for(const {target,contentRect}of entries){const s=controls.get(target);if(s){s.w=target.clientWidth;s.h=target.clientHeight;s.frame=-1;fit(target);}}});
 function scan(){for(const [e,s]of controls)if(!e.isConnected||e.matches('.melee-row,.hub-utility-tool,.melee-back')){s.canvas.remove();e.classList?.remove('native-art-ready');resize.unobserve(e);visibility.unobserve(e);inView.delete(e);controls.delete(e);}document.querySelectorAll('.feature-card,.hub-control:not(.hub-compact):not(.melee-row):not(.hub-utility-tool):not(.melee-back)').forEach(e=>{const old=controls.get(e);if(old){if(!old.canvas.isConnected)e.prepend(old.canvas);fit(e);return;}const art=document.createElement('canvas');art.className='native-button-art';art.width=art.height=0;art.setAttribute('aria-hidden','true');e.prepend(art);e.classList?.remove('native-art-ready');controls.set(e,{canvas:art,w:e.clientWidth,h:e.clientHeight,frame:-1});resize.observe(e);visibility.observe(e);fit(e);});}
 const interaction=event=>{const control=event.target?.closest?.('.hub-control,.feature-card');if(controls.has(control))interactionPending=true;};
 for(const type of ['pointerover','pointerout','focusin','focusout','click','keydown'])document.addEventListener?.(type,interaction,true);
 let pending=false;new MutationObserver(records=>{
  for(const record of records){
   if(record.type==='attributes'){if(controls.has(record.target))interactionPending=true;continue;}
   const control=record.target?.closest?.('.hub-control,.feature-card'),state=controls.get(control);
   if(state&&control.isConnected&&!state.canvas.isConnected)control.prepend(state.canvas);
  }
  if(records.length&&records.every(r=>r.type==='attributes'))return;
  if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;scan();});}
 }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-expanded','aria-selected','aria-current','aria-pressed','class','disabled']});scan();
 function commit(e,s,active){
  if(s.active!==active){e.setAttribute?.('data-native-selected',String(active));s.active=active;}
  if(!s.painted){e.classList?.add('native-art-ready');s.painted=true;globalThis.HubUIReady?.settle();}
 }
 let last=0;
 const epoch=performance.now(),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const phone=matchMedia('(max-width: 700px) and (pointer: coarse)');
 function paint(now){requestAnimationFrame(paint);if(!interactionPending&&now-last<1000/(phone.matches?20:30))return;interactionPending=false;last=now;const image=document.body?.dataset.meleePresentation==='fallback'?null:globalThis.HubMelee?.buttonSheet;if(!image||document.hidden)return;const phase=reduced.matches?0:Math.floor((now-epoch)*.06)%50;
  for(const [e,s]of controls){if(!inView.has(e)||!s.w||!s.h)continue;const count=globalThis.HubMelee.buttonFrames||50,active=selected(e),frame=(active?count:0)+(phone.matches&&!active?0:Math.floor(phase*count/50)),dpr=Math.min(devicePixelRatio||1,phone.matches?3:2),w=Math.round(s.w*dpr),h=Math.round(s.h*dpr);if(frame===s.frame&&s.canvas.width===w&&s.canvas.height===h)continue;s.frame=frame;if(s.canvas.width!==w||s.canvas.height!==h){s.canvas.width=w;s.canvas.height=h;}const ctx=s.canvas.getContext('2d',{colorSpace:globalThis.HubMelee.buttonColorSpace||'srgb'});if(!ctx)continue;const key=`${w}:${h}:${frame>=count}`;let cached=cache.get(key);
   if(!cached){const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;cached={canvas,frame:-1};while(cachePixels+w*h>3000000&&cache.size){const [oldKey,old]=cache.entries().next().value;cache.delete(oldKey);cachePixels-=old.canvas.width*old.canvas.height;old.canvas.width=old.canvas.height=0;}if(w*h<=3000000){cache.set(key,cached);cachePixels+=w*h;}}
   const rc=cached.canvas.getContext('2d',{colorSpace:globalThis.HubMelee.buttonColorSpace||'srgb'});
   if(cached.frame!==frame&&rc)rc.clearRect(0,0,w,h);
   if(cached.frame===frame||(rc&&globalThis.HubMelee.paintButton?.(rc,w,h,frame))){cached.frame=frame;ctx.clearRect(0,0,w,h);ctx.drawImage(cached.canvas,0,0);commit(e,s,active);continue;}
   ctx.clearRect(0,0,w,h);const scale=Math.min(h/150,w/360),left=Math.round(140*scale),right=Math.round(188*scale),mid=w-left-right,y=Math.floor(frame/10)*150,sourceX=frame%10*768;
   ctx.imageSmoothingEnabled=true;ctx.globalCompositeOperation='copy';const slice=(sx,sw,x,width)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,width,h);ctx.clip();ctx.drawImage(image,sourceX+sx,y,sw,150,x,0,width,h);ctx.restore();};slice(0,140,0,left);slice(140,440,left,Math.max(0,mid));slice(580,188,w-right,right);commit(e,s,active);
  }
 }
 document.fonts.ready.then(()=>{fontReady++;for(const e of controls.keys())fit(e);});
 requestAnimationFrame(paint);
})();

/* Character/Stage-style BACK is the only shared return control. */
(()=>{
 if(window.hubBackNavigation)return;window.hubBackNavigation=true;
 let link,host,queued=false;
 const sources=()=>[...document.querySelectorAll('body>header a.brand,.topbar a.brand,.app-tabs>.hub-return,.codex-toolbar>a[aria-label="Home Hub main menu"]')];
 function sync(){
  queued=false;if(document.body.dataset.activeView==='app'){link?.remove();host?.classList.remove('hub-has-back');host=null;return;}const scene=window.HubScenes?.resolve();if(!scene?.root)return;
  const originals=sources();for(const source of originals)source.classList.add('hub-back-source');
  if(scene.kind==='home'){link?.remove();host?.classList.remove('hub-has-back');host=null;return;}
  const codex=document.body.dataset.activeView==='codex';
  const next=codex?document.querySelector('.codex-toolbar'):(scene.root.querySelector(':scope>.finance-shell-header')||scene.root);
  const source=(codex?originals.find(e=>e.closest('.codex-toolbar')):null)||originals[0];if(!next||!source)return;
  if(!link){link=document.createElement('a');link.id='hub-back';link.className='melee-back';link.setAttribute('aria-label','Back to main menu');
   link.innerHTML='<svg class="melee-back-art" viewBox="0 0 140 48" preserveAspectRatio="none" aria-hidden="true"><path class="back-edge" d="M36 2H140V46H3Z"/><path class="back-face" d="M38 5H140V43H9Z"/><path class="back-chevron" d="M29 5H35L7 43H1Z"/></svg><span>BACK</span>';
  }
  link.href=source.href;
  if(host!==next){host?.classList.remove('hub-has-back');host=next;host.classList.add('hub-has-back');host.append(link);}
  else if(link.parentElement!==host)host.append(link);
 }
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(sync);}};
 window.addEventListener('hub:scene',schedule);window.addEventListener('hashchange',schedule);window.addEventListener('finance:page-ready',schedule);sync();
})();

/* Shared message composers grow with drafts, then scroll within a bounded height. */
(()=>{
 if(window.HubComposer)return;
 const selector='#chat-input,.llm-form textarea,.chat-prompt textarea';
 const widths=new WeakMap();let queued=false;
 function resize(input){
  if(!input?.isConnected||!input.getClientRects().length)return;
  const style=getComputedStyle(input),border=parseFloat(style.borderTopWidth)+parseFloat(style.borderBottomWidth);
  const minimum=parseFloat(style.minHeight)||64;
  const viewport=window.visualViewport?.height||window.innerHeight;
  const maximum=Math.max(minimum,Math.min(280,viewport*.32));
  const messages=document.getElementById('chat-messages');
  const pinned=messages&&messages.scrollHeight-messages.scrollTop-messages.clientHeight<100;
  const oldHeight=input.style.height;
  input.style.height='0px';
  const natural=input.scrollHeight+border;
  const height=Math.max(minimum,Math.min(maximum,natural));
  input.style.height=height+'px';input.style.overflowY=natural>height+1?'auto':'hidden';
  if(pinned&&oldHeight!==input.style.height)messages.scrollTop=messages.scrollHeight;
 }
 const observer=new ResizeObserver(entries=>{for(const {target,contentRect}of entries){if(widths.get(target)!==contentRect.width){widths.set(target,contentRect.width);resize(target);}}});
 const seen=new WeakSet();
 function refresh(){queued=false;for(const input of document.querySelectorAll(selector)){if(!seen.has(input)){seen.add(input);observer.observe(input);}resize(input);}}
 function schedule(){if(!queued){queued=true;requestAnimationFrame(refresh);}}
 document.addEventListener('input',e=>{if(e.target.matches(selector))resize(e.target);});
 document.addEventListener('reset',schedule);
 window.addEventListener('resize',schedule);window.visualViewport?.addEventListener('resize',schedule);
 window.addEventListener('hub:scene',schedule);window.addEventListener('hashchange',schedule);
 document.fonts?.ready.then(schedule);
 new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches(selector)||n.querySelector(selector)))))schedule();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
 window.HubComposer={resize};refresh();
})();

/* Navigation never scales/reveals an unfinished page or holds it offscreen. */
(()=>{
 if(window.hubTransitions)return;window.hubTransitions=true;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),running=new Set();let previous=null,queued=false,restoring=false,epoch=0;
 const scene=()=>window.HubScenes?.resolve()||{kind:'event',panel:document.querySelector('.app-screen:not([hidden])'),root:document.querySelector('main')};
 const root=()=>scene().panel||scene().root;
 function cancel(){epoch++;for(const animation of running)animation.cancel();running.clear();}
 function enter(){
  const s=scene(),element=s.panel||s.root;
  if(!element||restoring||reduced.matches||s.kind==='home'||document.body.classList.contains('menu-dragging')||document.documentElement?.hasAttribute?.('data-ui-ready')===false||s.root?.classList?.contains('finance-shell')||s.root?.hasAttribute?.('data-content-navigation'))return;
  cancel();const ticket=epoch;
  // Let shared headings, control fitting and responsive layout finish before motion.
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(ticket!==epoch||restoring||reduced.matches||element!==root()||element.isConnected===false)return;
   const animation=element.animate([{opacity:.92},{opacity:1}],{duration:120,easing:'ease-out'});running.add(animation);
   animation.finished.then(()=>{running.delete(animation);animation.cancel();}).catch(()=>running.delete(animation));
  }));
 }
 function changed(){queued=false;const next=root();if(next!==previous){previous=next;enter();}}
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(changed);}};
 window.HubTransitionSwap=callback=>{
  const s=scene();cancel();
  if(s.root?.classList?.contains('finance-shell')&&window.HubFamilyNavigation&&!restoring){window.HubFamilyNavigation.swap(s.root,callback);return;}
  callback();window.HubScenes?.refresh();changed();
 };
 new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('.app-screen')||n.querySelector('.app-screen')))))schedule();}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
 window.addEventListener('hashchange',schedule);window.addEventListener('hub:scene',changed);
 // Restored pages are already laid out. Never replay their entrance animation.
 function restore(){cancel();restoring=true;requestAnimationFrame(()=>{previous=root();restoring=false;});}
 window.addEventListener('pageshow',restore);window.addEventListener('popstate',restore);window.addEventListener('pagehide',cancel);
 reduced.addEventListener('change',()=>{if(reduced.matches)cancel();});
 // Cross-document links use normal browser navigation: keep the old page visible
 // while the destination loads, rather than parking an exit pose on screen.
})();

/* Reveal one settled presentation, including Home's visible native artwork. */
(()=>{
 if(window.HubUIReady)return;
 let revealed=false,fontsReady=false,homeTimer=0,queued=false;
 const root=document.documentElement,body=document.body;
 root.setAttribute('data-ui-controller','');
 function fallback(){
  body.dataset.meleePresentation='fallback';body.dataset.homePresentation='fallback';
  body.classList.remove('melee-native-controls','melee-native-frame','melee-background-ready');
  document.querySelectorAll('.native-art-ready').forEach(e=>e.classList.remove('native-art-ready'));
  window.dispatchEvent(new Event('hub:presentation-fallback'));
 }
 function reveal(){if(revealed)return;revealed=true;clearTimeout(failsafe);root.setAttribute('data-ui-ready','');}
 const home=()=>body.dataset.activeView==='home';
 function homeReady(){
  if(body.dataset.meleePresentation==='fallback'||body.dataset.meleeBackground==='fallback')return true;
  if(body.dataset.meleeBackground!=='ready'||!body.classList.contains('melee-native-frame'))return false;
  if(body.dataset.meleeButtons==='fallback')return true;
  if(body.dataset.meleeButtons!=='ready')return false;
  return [...document.querySelectorAll('.feature-card')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&r.bottom>0&&r.top<innerHeight;}).every(e=>e.classList.contains('native-art-ready'));
 }
 function deadline(){if(home()&&!homeReady())fallback();reveal();}
 const failsafe=setTimeout(deadline,2500);
 const laidOut=()=>!document.querySelector('#app-content')||!!document.querySelector('.finance-body')||document.querySelector('.navigation-status')?.dataset.state==='error';
 function settle(){
  if(!home()&&homeTimer){clearTimeout(homeTimer);homeTimer=0;}
  if(home()&&!body.dataset.homePresentation){
   if(!homeTimer)homeTimer=setTimeout(()=>{if(home()&&!homeReady())fallback();settle();},2500);
   if(!homeReady())return;
  }
  if(!fontsReady||!laidOut()||queued)return;
  if(revealed&&(!home()||body.dataset.homePresentation))return;
  queued=true;window.HubScenes?.refresh();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   queued=false;if(home()&&!homeReady())return;
   if(home()){body.dataset.homePresentation=body.dataset.meleePresentation==='fallback'||body.dataset.meleeBackground==='fallback'?'fallback':'native';clearTimeout(homeTimer);}
   reveal();
  }));
 }
 const fonts=document.fonts;
 const loaded=fonts?Promise.allSettled([fonts.load('20px MeleeMenu'),fonts.load('16px MeleeSIS')]).then(()=>fonts.ready):Promise.resolve();
 loaded.then(()=>{fontsReady=true;settle();},()=>{fontsReady=true;settle();});
 new MutationObserver(settle).observe(body,{subtree:true,attributes:true,attributeFilter:['class','data-active-view','data-melee-background','data-melee-buttons']});
 window.addEventListener('finance:page-ready',settle);window.addEventListener('hashchange',settle);
 window.addEventListener('pageshow',event=>{if(event.persisted){settle();if(!home()||homeReady())reveal();}});
 window.HubUIReady={settle};
})();

/* Original local IfAll.usd match-start artwork; generated by background/build-start-cue.py. */
;globalThis.HubMeleeStartAssets=null;

/* Source-backed match-start cue. No game/task control and no persistent graphics loop. */
(()=>{
 const assets=globalThis.HubMeleeStartAssets;
 if(!assets)return;
 function sample(tracks,type,time,fallback=0){
  const keys=tracks?.find(t=>t.type===type)?.keyframes;if(!keys?.length)return fallback;
  let k=keys[0];for(const next of keys){if(next.time>time)break;k=next;}
  return k.kind==='Linear'&&k.duration>0?k.p0+(k.p1-k.p0)*Math.min(1,Math.max(0,(time-k.time)/k.duration)):k.p0;
 }
 // An accepted start only arms the cue. A presented frame begins the complete sequence.
 function createMachine(){let state='idle',generation=0;return{
  get state(){return state},begin(id){generation=id;state='armed'},
  frame(id){if(state!=='armed'||id!==generation)return false;state='ready';return true},
  go(){if(state!=='ready')return false;state='go';return true},
  cancel(){state='idle'},finish(){state='idle'}
 };}
 function preload(){
  if(globalThis.HubMeleeStartImages)return globalThis.HubMeleeStartImages;
  const pending=Promise.all(Object.entries(assets).map(async([name,model])=>{
   const entries=await Promise.all(Object.entries(model.images).map(async([id,b64])=>{
    const blob=new Blob([Uint8Array.from(atob(b64),c=>c.charCodeAt(0))],{type:'image/png'});
    let image;
    if(typeof createImageBitmap==='function')image=await createImageBitmap(blob);
    else{const url=URL.createObjectURL(blob);try{image=new Image();image.src=url;await image.decode();}finally{URL.revokeObjectURL(url)}}
    return[id,image];
   }));
   return[name,Object.fromEntries(entries)];
  })).then(Object.fromEntries);
  globalThis.HubMeleeStartImages=pending;pending.catch(()=>{if(globalThis.HubMeleeStartImages===pending)delete globalThis.HubMeleeStartImages});return pending;
 }
 function create(host){
  const machine=createMachine(),overlay=document.createElement('div'),canvas=document.createElement('canvas'),status=document.createElement('span');
  overlay.className='melee-start-cue';overlay.hidden=true;canvas.width=640;canvas.height=480;canvas.setAttribute('aria-hidden','true');status.className='melee-start-status';status.setAttribute('role','status');overlay.append(canvas,status);host.append(overlay);
  const ctx=canvas.getContext('2d'),scratch=document.createElement('canvas'),paint=scratch.getContext('2d');
  let images,raf=0,timer=0,epoch=0,started=0,last=-1,lastPhase='',frameSeen=false;
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  function render(name,time){
   const model=assets[name],root=model.rows[0].translation;ctx.clearRect(0,0,640,480);
   for(const row of model.rows){
    let [x,y,z]=row.translation; x=sample(row.tracks,5,time,x);y=sample(row.tracks,6,time,y);z=sample(row.tracks,7,time,z);
    if(row!==model.rows[0]){x+=root[0];y+=root[1];z+=root[2]}
    // Fit the fullscreen source rush to an embedded viewer: preserve its timing
    // and rebound, but reduce forward travel so the complete GO stays visible.
    if(name==='go'&&z>0)z*=8/56.51063919067383;
    const sy=240/Math.tan(41.539*Math.PI/360)/Math.max(1,64-z),sx=sy*(640/480)/1.216667;
    const project=v=>[320+(v[0]+x)*sx,240-(v[1]+y)*sy];
    for(const mesh of row.meshes){
     const points=mesh.vertices.map(project),tl=points[1],tr=points[3],bl=points[0];
     let image=images[name][mesh.frames[Math.round(sample(mesh.textureTracks,1,time))]||mesh.image];
     ctx.save();
     if(image){
      const rgb=['r','g','b'].map((c,i)=>Math.round(255*sample(mesh.tracks,i+4,time,mesh.color[c])));
      if(rgb.some(v=>v!==255)){
       scratch.width=image.width;scratch.height=image.height;paint.drawImage(image,0,0);paint.globalCompositeOperation='multiply';paint.fillStyle=`rgb(${rgb.join(',')})`;paint.fillRect(0,0,scratch.width,scratch.height);paint.globalCompositeOperation='destination-in';paint.drawImage(image,0,0);paint.globalCompositeOperation='source-over';image=scratch;
      }
      ctx.setTransform((tr[0]-tl[0])/image.width,(tr[1]-tl[1])/image.width,(bl[0]-tl[0])/image.height,(bl[1]-tl[1])/image.height,tl[0],tl[1]);
      // Source bar translation uses clamp-to-edge, not an invented countdown fill.
      ctx.beginPath();ctx.rect(0,0,image.width,image.height);ctx.clip();
      const shift=sample(mesh.textureTracks,2,time)*image.width;
      ctx.drawImage(image,-shift,0);if(shift>0)ctx.drawImage(image,image.width-1,0,1,image.height,image.width-shift,0,shift,image.height);
     }else{ctx.beginPath();ctx.moveTo(...points[0]);for(const i of[1,3,2])ctx.lineTo(...points[i]);ctx.closePath();ctx.fillStyle='#000';ctx.fill()}
     ctx.restore();
    }
   }
  }
  function cancel(){epoch++;window.cancelAnimationFrame(raf);clearTimeout(timer);machine.cancel();overlay.hidden=true;host.removeAttribute('data-start-cue');status.textContent='';ctx.clearRect(0,0,640,480)}
  function tick(now){
   if(!['ready','go'].includes(machine.state)||document.hidden||!host.isConnected){cancel();return;}
   const elapsed=(now-started)*.06;
   if(elapsed>=assets.ready.endFrame+assets.go.endFrame){cancel();return;}
   const name=elapsed>=assets.ready.endFrame?'go':'ready';
   const frame=elapsed-(name==='go'?assets.ready.endFrame:0);
   // One continuous source clock: render GO on the very frame READY ends.
   // Carry overshoot instead of restarting the clock or waiting on another network frame.
   // GO's three-frame entrance needs every source frame, not a 30fps throttle.
   if(name!==lastPhase||Math.floor(frame)!==last){
    render(name,reduced()?(name==='go'?7:0):frame);last=Math.floor(frame);lastPhase=name;
    if(name==='go')machine.go();
    status.textContent=name==='go'?'Go!':'Ready';
   }
   raf=requestAnimationFrame(tick);
  }
  function start(){
   if(!images||!frameSeen||machine.state!=='armed')return;
   if(document.hidden||!host.isConnected){cancel();return;}
   machine.frame(current);clearTimeout(timer);started=performance.now();last=-1;lastPhase='';
   host.setAttribute('data-start-cue','playing');overlay.hidden=false;
   tick(started);
   timer=setTimeout(cancel,(assets.ready.endFrame+assets.go.endFrame)/60*1000+1000);
  }
  let current=0;
  return {preload,cancel,async previewFrame(frame){
    cancel();const version=epoch;
    try{images=await preload()}catch{return;}
    if(version!==epoch)return;
    const name=frame>=assets.ready.endFrame?'go':'ready';
    render(name,frame-(name==='go'?assets.ready.endFrame:0));
    overlay.hidden=false;status.textContent=name==='go'?'Go!':'Ready';
   },frameReady(id){if(id!==current||machine.state!=='armed')return;frameSeen=true;start()},
   async begin(id){
    cancel();current=id;images=null;frameSeen=false;machine.begin(id);const version=epoch;
    // Armed is invisible and has no rendering loop; loading text owns this state.
    timer=setTimeout(cancel,120000);
    try{images=await preload()}catch{if(version===epoch)cancel();return;}
    if(version!==epoch)return;
    start();
   },get state(){return machine.state}
  };
 }
 window.HubPlaytestStart={create,preload,createMachine,sample};
 const button=document.getElementById('style-start-preview'),host=document.getElementById('style-start-sample');
 if(button&&host){const cue=create(host);let version=0;
  const scrub=document.getElementById('style-start-frame');
  scrub?.addEventListener('input',()=>cue.previewFrame(Number(scrub.value)));
button.addEventListener('click',async()=>{const id=++version;await cue.begin(id);cue.frameReady(id)});document.addEventListener('visibilitychange',()=>{if(document.hidden)cue.cancel()});window.addEventListener('hashchange',()=>cue.cancel())}
})();

/* Shared, pure route mapping: paths, query and section state travel together. */
(()=>{
 function parse(value,{base,financeOrigin}={}){
  const u=new URL(value,base),current=new URL(base),same=u.origin===current.origin;
  if(!same&&u.origin!==financeOrigin)return null;
  let result=null;
  if(!same)return {feature:'finances',path:u.pathname+u.search+u.hash};
  if(u.pathname==='/endless')result={feature:'endless',path:'/endless'+u.search+u.hash};
  else if(['/music','/music/'].includes(u.pathname))result={feature:'music',path:'/music/'+u.search+u.hash};
  else if(u.pathname.startsWith('/finances/'))result={feature:'finances',path:u.pathname.slice(9)+u.search+u.hash};
  else if(u.pathname==='/'){
   const hash=u.hash.slice(1);
   if(['finance','everyday'].includes(hash))result={feature:'finances',path:'/investments/#screen/overview'};
   const m=hash.match(/^app\/(music|endless|finances)\/(.*)$/);
   if(m){try{result={feature:m[1],path:decodeURIComponent(m[2])}}catch{return null}}
  }
  if(result){const virtual=new URL(result.path,current.origin);if(!result.path.startsWith('/')||result.path.startsWith('//')||virtual.origin!==current.origin)return null;}
  return result;
 }
 const encode=r=>'/#app/'+r.feature+'/'+encodeURIComponent(r.path);
 globalThis.HubAppRoutes={parse,encode};
})();

/* Persistent feature host. One document, renderer and bounded set of live views. */
(()=>{
 const realDocument=document,realWindow=window,nativeFetch=fetch.bind(window);
 realDocument.body.dataset.appInstance=crypto.randomUUID();
 const factories=new Map(),panes=new Map(),pending=new Map(),pageWaiters=new Map();
 let epoch=0,active=null;
 const warm=new Map();let warmBytes=0;
 const endpoint=r=>r.feature==='finances'?'/finances'+r.path.split('#')[0]:r.feature==='music'?'/music/?hub-fragment=1':'/endless?hub-fragment=1';
 const warming=new Map();
 async function markup(r){
  const key=endpoint(r),saved=warm.get(key);if(saved&&Date.now()-saved.time<30000)return saved.html;
  if(warming.has(key))return warming.get(key);
  const job=(async()=>{const response=await nativeFetch(key);if(!response.ok)throw Error('Could not open '+r.feature);const html=await response.text(),bytes=html.length*2;
   if(bytes<=262144){if(saved)warmBytes-=saved.bytes;warm.delete(key);while(warm.size>=3||warmBytes+bytes>524288){const [old,row]=warm.entries().next().value;warm.delete(old);warmBytes-=row.bytes}warm.set(key,{html,bytes,time:Date.now()});warmBytes+=bytes}return html;
  })();warming.set(key,job);try{return await job}finally{warming.delete(key)}
 }


 const origin=location.origin;
 const route=url=>HubAppRoutes.parse(url,{base:location.href,financeOrigin:window.HubFinanceOrigin||location.origin});
 const href=HubAppRoutes.encode;
 const status=realDocument.createElement('p');status.className='hub-navigation-notice';status.setAttribute('role','status');status.hidden=true;realDocument.body.append(status);
 function notice(text){status.replaceChildren();status.hidden=!text;if(text){status.append(realDocument.createTextNode(text+' '));const back=realDocument.createElement('a');back.href='#home';back.className='button hub-utility-tool';back.textContent='BACK';status.append(back)}}
 function cssURL(value,base){return value.replace(/url\((['"]?)([^)'"\s]+)\1\)/g,(m,q,p)=>p.startsWith('data:')||p.startsWith('#')?m:'url("'+new URL(p,base).href+'")').replace(/:root\b/g,'html');}
 function buildScope(feature,html,path){
  const parsed=new DOMParser().parseFromString(html,'text/html'),host=realDocument.createElement('section');host.className='hub-feature-host';host.dataset.feature=feature;host.hidden=true;
  const shadow=host.attachShadow({mode:'open'}),root=realDocument.createElement('html'),head=realDocument.createElement('head'),body=realDocument.createElement('body');
  for(const a of parsed.body.attributes)body.setAttribute(a.name,a.value);
  body.classList.add('melee-motion-ready');if(realWindow.HubMelee?.buttonSheet)body.classList.add('melee-native-controls');
  root.lang='en';root.dataset.uiReady='true';root.append(head,body);shadow.append(root);realDocument.body.append(host);
  const disposers=[],intervals=new Set(),timeouts=new Set(),frames=new Map();let frameSequence=0;const lifecycle=new AbortController();
  const winEvents=new EventTarget(),docEvents=new EventTarget(),own={};let virtual=new URL(path,origin),visible=false;
  const sheetNodes=new Map(),htmlScripts=new Map();
  disposers.push(realWindow.HubMelee?.watchRoot(shadow)||(()=>{}));
  const observerType=Type=>class extends Type{constructor(...args){super(...args);disposers.push(()=>this.disconnect())}};
  function raf(fn){const id=++frameSequence;frames.set(id,{fn,native:0});scheduleFrame(id);return id}
  function scheduleFrame(id){const frame=frames.get(id);if(frame&&visible&&!realDocument.hidden&&!frame.native)frame.native=realWindow.requestAnimationFrame(time=>{frames.delete(id);frame.fn(time)})}
  function settleFrames(){for(const [id,frame]of frames){if(!visible||realDocument.hidden){if(frame.native)realWindow.cancelAnimationFrame(frame.native);frame.native=0}else scheduleFrame(id)}}
  function cancelFrame(id){const frame=frames.get(id);if(frame?.native)realWindow.cancelAnimationFrame(frame.native);frames.delete(id)}

  const asset=p=>{const u=new URL(p,virtual);if(feature==='finances'&&u.origin===origin&&!u.pathname.startsWith('/finances/'))u.pathname='/finances'+u.pathname;return u.href};
  function installStyle(node){
   const source=node.getAttribute('href');if(node.tagName==='LINK')node.removeAttribute('href');
   const css=node.tagName==='LINK'?nativeFetch(asset(source)).then(r=>{if(!r.ok)throw Error('Styles unavailable');return r.text()}):Promise.resolve(node.textContent);
   const promise=css.then(text=>{const sheet=new CSSStyleSheet();sheet.replaceSync(cssURL(text,node.tagName==='LINK'?asset(source):asset(virtual.href)));sheet.media.mediaText=node.media||'all';sheetNodes.set(node,sheet);shadow.adoptedStyleSheets=[...shadow.adoptedStyleSheets,sheet];
    let media=node.media||'all';Object.defineProperty(node,'media',{configurable:true,get:()=>media,set:value=>{media=value;sheet.media.mediaText=value;}});
    node.remove=()=>{shadow.adoptedStyleSheets=shadow.adoptedStyleSheets.filter(s=>s!==sheet);sheetNodes.delete(node);Element.prototype.remove.call(node)};node.onload?.();
   }).catch(e=>{console.error('Feature style failed',source,e.message);node.onerror?.(e);throw e});return promise;
  }
  const base=new CSSStyleSheet();base.replaceSync(':host{display:block;position:fixed;inset:0;z-index:2;overflow:auto}html{display:block;min-height:100%;width:100%}body{min-height:100dvh}head{display:none}');shadow.adoptedStyleSheets=[base];
  const stylePromises=[];
  for(const node of parsed.querySelectorAll('style,link[rel=stylesheet]')){const copy=node.cloneNode(true);stylePromises.push(installStyle(copy));head.append(copy);node.remove()}
  for(const meta of parsed.head.querySelectorAll('meta'))head.append(meta.cloneNode(true));
  parsed.querySelectorAll('script').forEach(n=>n.remove());body.append(...parsed.body.childNodes);
  for(const node of body.querySelectorAll('[style]')){const text=node.getAttribute('style');node.removeAttribute('style');node.style.cssText=text}
  const append=head.append.bind(head);head.append=(...nodes)=>{for(const n of nodes){if(n.tagName==='SCRIPT'){if(n.src.endsWith('/chat.js')){run('chat');n.onload?.()}else realDocument.head.append(n)}else{if(n.matches?.('style,link[rel=stylesheet]')){installStyle(n);append(n)}else append(n)}}};
  const scopedDocument=new Proxy(realDocument,{get(target,key){
   if(key==='activeElement')return shadow.activeElement||body;
   if(key==='body')return body;if(key==='head')return head;if(key==='documentElement')return root;
   if(key==='hidden')return realDocument.hidden||!visible;if(key==='visibilityState')return realDocument.hidden||!visible?'hidden':'visible';
   if(key==='title')return own.title||parsed.title;if(key==='currentScript')return {src:origin+'/'+(feature==='music'?'music/static/app.js':feature==='finances'?'finances/static/tabs.js':'endless.js')};
   if(key==='getElementById')return id=>shadow.getElementById(id);
   if(key==='querySelector')return selector=>selector==='script[data-melee-background]'?realDocument.querySelector(selector):root.querySelector(selector);
   if(key==='querySelectorAll')return selector=>root.querySelectorAll(selector);
   if(key==='addEventListener'||key==='removeEventListener')return (type,fn,options)=>(type==='visibilitychange'?docEvents:shadow)[key](type,fn,options);
   if(key==='dispatchEvent')return event=>docEvents.dispatchEvent(event);
   const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value;
  },set(target,key,value){if(key==='title'){own.title=value;if(visible)realDocument.title=value;return true}return false}});
  function updateURL(value,replace=false,emit=true){const old=virtual;virtual=new URL(value,virtual);if(visible){realWindow.history[replace?'replaceState':'pushState']({},'',href({feature,path:virtual.pathname+virtual.search+virtual.hash}));}if(emit&&old.hash!==virtual.hash)winEvents.dispatchEvent(new HashChangeEvent('hashchange'));}
  const scopedLocation=new Proxy({}, {get(_,key){if(key==='assign')return v=>navigateVirtual(v);if(key==='replace')return v=>navigateVirtual(v,true);if(key==='reload')return ()=>own.Finance?.reload();const value=virtual[key];return typeof value==='function'?value.bind(virtual):value},set(_,key,value){const u=new URL(virtual);u[key]=value;updateURL(u.href);return true}});
  function navigateVirtual(value,replace=false){const u=new URL(value,virtual);if(u.origin!==origin){realWindow.location.assign(u.href);return}if(feature==='finances'&&own.Finance){own.Finance.open(u.href,{push:!replace});return}updateURL(u.href,replace)}
  const scopedHistory={pushState:(state,title,url)=>updateURL(url,false,false),replaceState:(state,title,url)=>updateURL(url,true,false),back:()=>realWindow.history.back(),forward:()=>realWindow.history.forward()};
  async function scopedFetch(input,options){
   const response=await nativeFetch(asset(input instanceof Request?input.url:input),options);
   const id=response.headers.get('X-Hub-View');
   if(id){const html=await response.clone().text();let functions=pageWaiters.get(id);if(!functions){functions=new Promise((resolve,reject)=>{pageWaiters.set(id,{resolve,reject});const tag=realDocument.createElement('script');tag.src='/finances/_bundle?id='+encodeURIComponent(id);tag.onerror=()=>{pageWaiters.delete(id);tag.remove();reject(Error('Page code could not load'))};tag.onload=()=>tag.remove();realDocument.head.append(tag)});await functions;}
    htmlScripts.set(html,await functions);while(htmlScripts.size>12)htmlScripts.delete(htmlScripts.keys().next().value);
   }
   return feature==='finances'?new Proxy(response,{get(target,key){if(key==='url'){const u=new URL(target.url);u.pathname=u.pathname.replace(/^\/finances(?=\/)/,'');return u.href}const value=Reflect.get(target,key,target);return typeof value==='function'?value.bind(target):value}}):response;
  }
  own.fetch=scopedFetch;own.HubFeatureContext={pageScripts:html=>{const code=htmlScripts.get(html);if(!code)throw Error('Prepared page expired; reopen this section');return code}};
  const scopedWindow=new Proxy(realWindow,{get(target,key){
   if(key==='document')return scopedDocument;if(key==='location')return scopedLocation;if(key==='history')return scopedHistory;
   if(key==='window'||key==='self')return scopedWindow;if(key==='HubUIReady')return undefined;
   if(key==='addEventListener'||key==='removeEventListener')return winEvents[key].bind(winEvents);
   if(key==='dispatchEvent')return e=>{const result=winEvents.dispatchEvent(e);if(e.type==='hub:scene'&&visible)syncScene();return result};
   if(Object.hasOwn(own,key))return own[key];
   const value=Reflect.get(target,key,target);if(/^Hub|^hub/.test(String(key))&&!['HubMelee','HubSceneTracks'].includes(key))return undefined;
   return typeof value==='function'?value.bind(target):value;
  },set(_,key,value){own[key]=value;return true}});
  const timer=(fn,ms,...args)=>{const id=realWindow.setInterval(()=>{if(visible&&!realDocument.hidden)fn(...args)},ms);intervals.add(id);return id};
  const timeout=(fn,ms,...args)=>{const id=realWindow.setTimeout(()=>{timeouts.delete(id);fn(...args)},ms);timeouts.add(id);return id};
  Object.assign(own,{setInterval:timer,setTimeout:timeout,requestAnimationFrame:raf,cancelAnimationFrame:cancelFrame,MutationObserver:observerType(realWindow.MutationObserver),ResizeObserver:observerType(realWindow.ResizeObserver),IntersectionObserver:observerType(realWindow.IntersectionObserver)});
  function run(name){const fn=factories.get(name);if(!fn)throw Error('Missing feature runtime: '+name);fn(scopedDocument,scopedWindow,scopedFetch,scopedLocation,scopedHistory,timer,timeout,raf,own.Finance,own.MutationObserver,own.ResizeObserver,own.IntersectionObserver)}
  function syncScene(){if(!visible)return;const scene=own.HubScenes?.resolve();if(scene){realDocument.body.dataset.meleeScene=scene.kind;realDocument.body.dataset.meleeSection=scene.section}}
  // BACK is shared shell navigation, never Finance's root Spending route.
  shadow.addEventListener('click',e=>{const a=e.target.closest?.('a');if(!a||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.hasAttribute('download'))return;if(a.matches('.melee-back,.brand,.hub-return')){e.preventDefault();e.stopImmediatePropagation();realWindow.location.hash='home';return}if(a.getAttribute('href')?.startsWith('#')){e.preventDefault();e.stopImmediatePropagation();scopedLocation.hash=a.getAttribute('href');return}if(a.getAttribute('href')?.startsWith('/#')){e.preventDefault();e.stopImmediatePropagation();realWindow.location.hash=new URL(a.href).hash;}},true);
  shadow.addEventListener('change',e=>{if(e.target.matches('select[onchange]'))e.target.form?.requestSubmit()});
  realWindow.addEventListener('resize',()=>{if(visible)winEvents.dispatchEvent(new Event('resize'))},{signal:lifecycle.signal});
  realDocument.addEventListener('visibilitychange',()=>{settleFrames();docEvents.dispatchEvent(new Event('visibilitychange'))},{signal:lifecycle.signal});
  const inlineStyles=new WeakMap();
  function normalizeLinks(){for(const styled of body.querySelectorAll('[style]')){const text=styled.getAttribute('style');if(inlineStyles.get(styled)===text)continue;styled.removeAttribute('style');styled.style.cssText=text;inlineStyles.set(styled,styled.getAttribute('style'))}for(const node of body.querySelectorAll('a[href],form')){const property=node.tagName==='FORM'?'action':'href';if(Object.hasOwn(node,property))continue;
   const original=node.getAttribute(property);if(feature==='finances'&&original&&!original.startsWith('#')&&!node.matches('.melee-back,.brand,.hub-return')){const u=new URL(original,virtual);if(u.origin===origin&&!u.pathname.startsWith('/finances/'))node.setAttribute(property,'/finances'+u.pathname+u.search+u.hash)}
   Object.defineProperty(node,property,{configurable:true,get:()=>{const u=new URL(node.getAttribute(property)||virtual.href,virtual);if(feature==='finances'&&u.origin===origin)u.pathname=u.pathname.replace(/^\/finances(?=\/)/,'');return u.href},set:value=>node.setAttribute(property,value)})}}
  function syncBackground(){const ready=realDocument.body.classList.contains('melee-feature-background-ready')&&realDocument.body.dataset.meleeScene===body.dataset.meleeScene;for(const node of [root,body])if(node.classList.contains('melee-feature-background-ready')!==ready)node.classList.toggle('melee-feature-background-ready',ready);}
  normalizeLinks();const linkObserver=new MutationObserver(normalizeLinks);linkObserver.observe(body,{subtree:true,childList:true});disposers.push(()=>linkObserver.disconnect());const artObserver=new MutationObserver(()=>{if(realWindow.HubMelee?.buttonSheet&&!body.classList.contains('melee-native-controls'))body.classList.add('melee-native-controls');syncBackground()});artObserver.observe(realDocument.body,{attributes:true,attributeFilter:['class']});disposers.push(()=>artObserver.disconnect());
  const pane={host,shadow,body,path:()=>virtual.pathname+virtual.search+virtual.hash,
   async init(){await Promise.all(stylePromises);await realDocument.fonts.ready;let ready;if(feature==='finances')ready=new Promise((resolve,reject)=>{const timer=timeout(()=>reject(Error('Finance took too long to prepare')),15000);winEvents.addEventListener('finance:page-ready',()=>{realWindow.clearTimeout(timer);resolve()},{once:true});winEvents.addEventListener('finance:page-error',e=>{realWindow.clearTimeout(timer);reject(Error(e.detail))},{once:true})});if(ready)ready.catch(()=>{});run('infrastructure');run(feature);run('shared');if(ready)await ready;own.HubScenes?.refresh();await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))},
   activate(path){if(realWindow.HubMelee?.buttonSheet)body.classList.add('melee-native-controls');const old=virtual;virtual=new URL(path,origin);visible=true;host.hidden=false;settleFrames();docEvents.dispatchEvent(new Event('visibilitychange'));if(old.pathname+old.search!==virtual.pathname+virtual.search&&own.Finance)own.Finance.open(virtual.href,{push:false});else if(old.hash!==virtual.hash)winEvents.dispatchEvent(new HashChangeEvent('hashchange'));winEvents.dispatchEvent(new Event('resize'));own.HubScenes?.refresh();realWindow.HubMelee?.refreshMotion();realDocument.title=own.title||parsed.title;syncScene();syncBackground()},
   hide(){visible=false;host.hidden=true;settleFrames();for(const media of body.querySelectorAll('audio,video'))media.pause();docEvents.dispatchEvent(new Event('visibilitychange'));realWindow.HubMelee?.refreshMotion()},
   dispose(){pane.hide();lifecycle.abort();for(const id of intervals)realWindow.clearInterval(id);for(const id of timeouts)realWindow.clearTimeout(id);for(const id of frames.keys())cancelFrame(id);for(const dispose of disposers)dispose();host.remove()},
   scene:()=>own.HubScenes?.resolve()};return pane;
 }
 async function prepare(r){
  if(panes.has(r.feature))return panes.get(r.feature);
  if(pending.has(r.feature))return pending.get(r.feature);
  const job=(async()=>{const html=await markup(r),pane=buildScope(r.feature,html,r.path);try{await pane.init();panes.set(r.feature,pane);return pane}catch(error){pane.dispose();throw error}})();pending.set(r.feature,job);try{return await job}finally{pending.delete(r.feature)}
 }
 async function show(){
  const ticket=++epoch,r=route(location.href);if(!r){active?.hide();active=null;realDocument.body.classList.remove('hub-feature-active');notice('');return}
  let timer=setTimeout(()=>{if(ticket===epoch)notice('Opening '+({music:'Music',endless:'Endless Online',finances:'Finances'}[r.feature])+'…')},400);
  try{const pane=await prepare(r);if(ticket!==epoch)return;if(active!==pane)active?.hide();active=pane;realDocument.body.classList.add('hub-feature-active');pane.activate(r.path);notice('')}
  catch(error){console.error('Feature preparation failed',r.feature,error.stack);if(ticket===epoch)notice(error.message+'. Return to the menu and retry.')}
  finally{clearTimeout(timer)}
 }
 window.HubFeatures={register:(name,fn)=>factories.set(name,fn),receivePage(id,code){const waiter=pageWaiters.get(id);pageWaiters.delete(id);waiter?.resolve(code)},scene:()=>active?.scene(),get mounted(){return [...panes.keys()]},refresh:show};
 realDocument.addEventListener('click',e=>{const a=e.target.closest?.('a');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.hasAttribute('download'))return;if(a.matches('.melee-back')&&new URL(a.href).origin===origin){e.preventDefault();location.hash='home';return;}const r=route(a.href);if(!r)return;e.preventDefault();const ticket=++epoch;const timer=setTimeout(()=>{if(ticket===epoch)notice('Opening '+r.feature+'…')},400);prepare(r).then(()=>{if(ticket!==epoch)return;history.pushState({},'',href(r));showView();show()}).catch(error=>{if(ticket===epoch)notice(error.message+'. Please retry.')}).finally(()=>clearTimeout(timer))},true);
 realWindow.addEventListener('hashchange',show);realWindow.addEventListener('popstate',show);
 const initial=route(location.href);if(initial&&location.pathname!=='/'){history.replaceState({},'',href(initial));showView()}
 // Registration is synchronous later in this bundle. No warm-up submits work.
 queueMicrotask(show);
 // Bounded, read-only HTML warming; no pane mounting or job/AI requests.
 const idle=realWindow.requestIdleCallback||((fn)=>setTimeout(fn,1200));idle(()=>{if(realDocument.hidden)return;for(const r of [{feature:'music',path:'/music/'},{feature:'endless',path:'/endless'},{feature:'finances',path:'/investments/'}])if(!pending.has(r.feature)&&!panes.has(r.feature))markup(r).catch(()=>{});});
})();

window.HubFeatures.register("infrastructure",function(document,window,fetch,location,history,setInterval,setTimeout,requestAnimationFrame,Finance,MutationObserver,ResizeObserver,IntersectionObserver){
/* Sibling pages retain their shell; only the changed content is transitioned. */
(()=>{
 if(window.HubFamilyNavigation)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let active=null,animation=null,epoch=0;
 function swap(root,update){
  const ticket=++epoch;active?.skipTransition();animation?.cancel();
  const commit=()=>{if(ticket===epoch)return update();};
  if(reduced.matches){commit();return Promise.resolve();}
  if(document.startViewTransition){
   const transition=document.startViewTransition(commit);active=transition;
   transition.finished.catch(()=>{}).finally(()=>{if(active===transition)active=null;});
   return transition.updateCallbackDone;
  }
  commit();const body=root.querySelector(':scope > .finance-body');
  if(body?.animate){animation=body.animate([{opacity:.72},{opacity:1}],{duration:120,easing:'ease-out'});animation.finished.catch(()=>{});}
  return Promise.resolve();
 }
 reduced.addEventListener('change',()=>{if(reduced.matches){active?.skipTransition();animation?.cancel();}});
 window.HubFamilyNavigation={swap};
})();

/* One Finance page shell. Page content fills slots; it never owns the outer grid. */
(()=>{
 if(window.HubFinanceShell)return;
 document.querySelectorAll('.finance-tabs>a:not(.hub-return)').forEach(link=>link.classList.add('hub-nav-tab')); 
 function mount(host,{refreshSlot,refreshFeedback,content}={}){
  const existing=host.querySelector(':scope > .finance-body');if(existing&&!content)return existing;
  const source=content||host;
  const body=source.querySelector(':scope > .w,:scope > .wrap')||document.createElement('div');
  if(!body.parentElement)body.append(...source.childNodes);
  body.classList.add('finance-body');
  const header=host.querySelector(':scope > .finance-shell-header')||document.createElement('div');header.className='finance-shell-header';
  const toolbar=header.querySelector(':scope > .finance-toolbar')||document.createElement('div');toolbar.replaceChildren();toolbar.className='finance-toolbar';toolbar.setAttribute('role','group');toolbar.setAttribute('aria-label','Page controls');
  const scope=body.querySelector('#spending-tools,.finance-lookup-controls');
  if(scope){scope.classList.add('finance-scope-controls');toolbar.append(scope);}
  if(refreshSlot){
   // Find this page's form before attaching the persistent slot from the old page.
   const form=body.querySelector('.finance-refresh-form');
   refreshSlot.replaceChildren();refreshFeedback?.replaceChildren();
   if(form){const button=form.querySelector('button');if(button){button.classList.remove('hub-compact','hub-utility-tool');button.classList.add('hub-control');globalThis.HubControlLabels?.set(button,'Refresh');}refreshSlot.append(form);const status=form.querySelector('[role=status]');if(status&&refreshFeedback)refreshFeedback.append(status);}
   toolbar.append(refreshSlot);
  }
  if(toolbar.parentElement!==header)header.append(toolbar);host.classList.add('finance-shell');
  if(existing)existing.replaceWith(body);else host.replaceChildren(header,body);
  return body;
 }
 window.HubFinanceShell={mount};
})();

});

window.HubFeatures.register("shared",function(document,window,fetch,location,history,setInterval,setTimeout,requestAnimationFrame,Finance,MutationObserver,ResizeObserver,IntersectionObserver){
/* Feature layouts follow their named game screens; business nodes stay in place. */
(()=>{
 if(window.HubScenes)return;
 const visible=e=>!e.closest('[hidden]');
 const active=()=>[...document.querySelectorAll('.app-screen:not([hidden])')].find(visible)||(document.body.dataset.activeView==='codex'?document.querySelector('#chat'):document.querySelector('#app-content')||document.querySelector('main'));
 function resolve(){
  if(document.body.dataset.activeView==='app'&&window.HubFeatures?.scene())return window.HubFeatures.scene();
  const panel=active(),id=panel?.id||'',label=panel?.getAttribute('aria-label')||'';
  if(document.body.dataset.activeView==='home')return {kind:'home',section:'Home Hub',title:'Home Hub',root:document.querySelector('main'),panel};
  if(document.body.classList.contains('endless-page'))return {kind:'character',section:'Endless Online',title:label||'Watch',root:document.querySelector('main'),panel};
  if(document.querySelector('#search-form'))return {kind:'stage',section:'Music',title:document.querySelector('#page-title')?.textContent||label||'Add',root:document.querySelector('main'),panel};
  if(document.querySelector('#app-content'))return {kind:/connections|settings|budget|rules|backups/.test(location.pathname)||/settings|rules/.test(id)?'options':'event',section:'Finances',title:label||panel?.querySelector('h1')?.textContent||(location.pathname.startsWith('/investments')?'Portfolio':location.pathname==='/'?'Progress':'Accounts'),root:document.querySelector('#app-content'),panel};
  if(document.body.dataset.activeView==='style')return {kind:'options',section:'Style',title:'',root:document.querySelector('#style-library'),panel};
  if(document.body.dataset.activeView==='codex')return {kind:'event',section:'Codex',title:'Chats',root:document.querySelector('#chat'),panel};
  return {kind:'options',section:'Home Hub',title:label||'Computer',root:document.querySelector('main'),panel};
 }
 let last='',queued=false,waveform=null,updatePreview=()=>{};const decorated=new WeakSet();
 function refresh(){
  queued=false;if(document.body.dataset.activeView==='app')return resolve();const scene=resolve();document.body.dataset.meleeScene=scene.kind;document.body.dataset.meleeSection=scene.section;
  for(const root of document.querySelectorAll('.melee-scene-root'))if(root!==scene.root||scene.kind==='home')root.classList.remove('melee-scene-root');
  if(scene.section==='Music'){const method=document.querySelector('label[for=search-mode]'),query=document.querySelector('#query-label');if(method&&method.textContent!=='Source')method.textContent='Source';if(query&&query.textContent!=='Search')query.textContent='Search';}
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
  // Keep the source title/edit controls together; one large preview beside metadata.
  const details=document.querySelector('#screen-details>.details');
  if(details&&!decorated.has(details)){
   decorated.add(details);const figure=document.createElement('figure');figure.className='track-gallery';figure.setAttribute('aria-label','Selected audio');
   const wave=document.createElement('canvas');wave.width=720;wave.height=360;wave.setAttribute('aria-hidden','true');const caption=document.createElement('figcaption'),name=document.createElement('strong'),artist=document.createElement('span');caption.append(name,artist);figure.append(wave,caption);details.prepend(figure);
   const update=()=>{name.textContent=document.querySelector('#title')?.value||'Selected audio';artist.textContent=document.querySelector('#artist')?.value||'';if(waveform?.length){const ctx=wave.getContext('2d'),peak=Math.max(...waveform,.01);ctx.clearRect(0,0,720,360);ctx.fillStyle='#d9bd58';for(let x=0;x<720;x+=2){const start=Math.floor(x/720*waveform.length),end=Math.max(start+1,Math.ceil((x+2)/720*waveform.length));let v=0;for(let i=start;i<end;i++)v=Math.max(v,waveform[i]||0);const h=Math.max(1,v/peak*270);ctx.fillRect(x,180-h/2,1.5,h);}}};
   updatePreview=update;details.addEventListener('input',update);window.addEventListener('hashchange',update);window.addEventListener('music:prepared',update);update();
  }
  const key=scene.kind+':'+scene.title+':'+(scene.panel?.id||'');if(last!==key){last=key;window.dispatchEvent(new CustomEvent('hub:scene',{detail:scene}));}
  return scene;
 }
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(refresh);}};
 window.HubScenes={resolve,active,refresh};
 new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('.app-screen,.youtube-result,.discovery-column,.session-row')||n.querySelector('.app-screen,.youtube-result,.discovery-column,.session-row')))))schedule();}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
 window.addEventListener('hashchange',schedule);window.addEventListener('music:waveform',event=>{waveform=event.detail;updatePreview();});window.addEventListener('music:recommendations',schedule);refresh();
})();

/* Shared Home Hub controls: preserve the control itself, its listeners and text updates. */
(() => {
 if(window.hubControlsInstalled)return;window.hubControlsInstalled=true;
 // A click inside the already-focused panel does not reset :focus-visible
 // in Chrome. Track pointer input separately for the panel outline only.
 let pointerPanel;
 function clearPanelPointerFocus(){
  pointerPanel?.removeAttribute('data-pointer-focused');
  pointerPanel=undefined;
 }
 document.addEventListener('pointerdown',event=>{
  clearPanelPointerFocus();
  pointerPanel=event.target.closest?.('.app-screen');
  pointerPanel?.setAttribute('data-pointer-focused','');
 },true);
 document.addEventListener('keydown',clearPanelPointerFocus,true);
 const selector='button:not(.feature-card):not(.explain-number):not(.sort-column):not(.category-toggle),a.button,a.brand,.app-tabs>a,.codex-toolbar>a,.upload-label';
 let sequence=0;
 const ids=new WeakMap(),artwork=new WeakMap(),labels=new WeakMap();
 function draw(control){
  const height=control.clientHeight,width=control.clientWidth;
  if(!height||!width||control.classList.contains('hub-compact')||control.classList.contains('hub-utility-tool'))return;
  let art=control.querySelector(':scope>.hub-control-art')||artwork.get(control);
  const {w,c,outer,hole,counter}=HubMelee.geometry(width,height);if(w<150)return;
  if(!ids.has(control))ids.set(control,'hub-control-'+(++sequence));
  const id=ids.get(control);
  if(!art){art=document.createElementNS('http://www.w3.org/2000/svg','svg');art.setAttribute('class','hub-control-art');art.setAttribute('aria-hidden','true');art.setAttribute('focusable','false');artwork.set(control,art);}if(art.parentElement!==control)control.prepend(art);
  const key=`${width}:${height}`;if(art.dataset.size===key)return;art.dataset.size=key;
  art.setAttribute('viewBox',`0 0 ${w} 100`);
  art.innerHTML=`<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="${w+40}" height="140"><rect x="-20" y="-20" width="${w+40}" height="140" fill="white"/><path d="${hole} ${counter}" fill="black"/></mask><linearGradient id="${id}-fade" x1="0" y1="8" x2="0" y2="92" gradientUnits="userSpaceOnUse"><stop stop-color="#99752b" stop-opacity=".1"/><stop offset=".12" stop-color="#99752b"/><stop offset=".88" stop-color="#99752b"/><stop offset="1" stop-color="#99752b" stop-opacity=".1"/></linearGradient></defs><path class="hc-surface" d="${outer}"/><path class="hc-fill" d="M46 17H${c-2}V83H28L14 63Z"/><g mask="url(#${id})"><path class="hc-aura" fill-rule="evenodd" d="${outer} ${hole} ${counter}"/></g><path class="hc-rim" fill="url(#${id}-fade)" fill-rule="evenodd" d="${outer} ${hole} ${counter}"/><circle class="hc-halo" cx="${c}" cy="50" r="35"/>${HubMelee.rings(c,"hc-waves","hc-wave-image")}<path class="hc-glint" d="M28 83L14 63L46 17H${c}"/>`;
  art.querySelector('.hc-rim').style.setProperty('--hc-idle',`url(#${id}-fade)`);
 }
 const resize=new ResizeObserver(entries=>entries.forEach(({target})=>draw(target)));
 function decorate(control){
   if(control.matches('.screen-nav>button,.finance-tabs>a:not(.hub-return)'))control.classList.add('hub-nav-tab');
   if(control.closest('.feature-menu')||control.matches('.account-name-editor>button,.melee-row,.hub-utility-tool,.melee-back'))return;
   if(!control.classList.contains('hub-control')){
    const compact=(control.textContent.trim().length<3||control.matches('.account-name-editor>button,.melee-row,.hub-utility-tool,.melee-back'));
    control.classList.add('hub-control');if(compact)control.classList.add('hub-compact');
    if(/^(kill playtest|stop|delete|remove|cancel)/i.test(control.textContent.trim()))control.classList.add('hub-danger');
    resize.observe(control);
   }
   if(!control.classList.contains('hub-compact')){for(const node of [...control.childNodes]){if(node.nodeType===Node.TEXT_NODE&&node.textContent.trim()){const label=labels.get(control)||document.createElement('span');label.className='hub-control-label';if(label.textContent!==node.textContent)label.textContent=node.textContent;labels.set(control,label);node.replaceWith(label);}}}
   draw(control);
 }
 function scan(){document.querySelectorAll(selector).forEach(decorate);}
 let pending=false;
 new MutationObserver(records=>{
  for(const record of records){
   // Repair legacy whole-control writes before the browser can present a blank frame.
   const control=record.target.closest?.('.hub-control');
   if(control?.isConnected&&!record.target.closest?.('.hub-control-art'))decorate(control);
   for(const node of record.removedNodes){if(node.nodeType===Node.ELEMENT_NODE&&!node.isConnected){if(node.classList.contains('hub-control'))resize.unobserve(node);node.querySelectorAll('.hub-control').forEach(e=>resize.unobserve(e));}}
  }
  if(records.every(r=>r.target.closest?.('.hub-control-art')))return;
  if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;scan()});}
 }).observe(document.body,{childList:true,subtree:true});
 scan();
})();

// Optional local-asset renderer; CSS remains available if graphics initialization fails.
(() => {
 if(document.querySelector('script[data-melee-background]'))return;
 const current=document.currentScript;if(!current)return;
 const script=document.createElement('script');script.src=new URL('melee-background.js',current.src).href;script.dataset.meleeBackground='true';document.head.append(script);
})();

/* Original rigid-mesh sprite adapter. Text and controls remain accessible DOM. */
(()=>{
 let fontReady=0;
 const fitCache=new WeakMap();
 const fit=e=>{
  const title=e.querySelector('.feature-card h2');
  const label=title||e.querySelector(':scope>.hub-control-label');
  if(!label||!e.clientWidth)return;
  const computed=typeof getComputedStyle==='function'?getComputedStyle(e):null;
  const left=parseFloat(computed?.paddingLeft)||0,right=parseFloat(computed?.paddingRight)||0;
  const key=[e.clientWidth,e.clientHeight,label.textContent,fontReady,left,right].join(':');
  if(fitCache.get(e)===key)return;
  const available=Math.max(1,e.clientWidth-e.clientHeight*(title?1.2:1.65)-6);
  const width=label.scrollWidth;
  if(!width)return;
  const scale=Math.min(title ? .96 : 1,available/width);
  e.style.setProperty(title?'--native-label-fit':'--native-control-fit',scale);
  if(!title)e.style.setProperty('--native-control-shift',(-e.clientHeight*.175-(left-right)/2)+'px');
  fitCache.set(e,key);
 };

 const inView=new Set(),visibility=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)inView.add(e.target);else inView.delete(e.target);}}),cache=new Map();let cachePixels=0;
 const controls=new Map(),selected=e=>e.matches('.is-selected,[aria-selected=true],[aria-current=page],[aria-current=true],[aria-pressed=true],[aria-expanded=true],.hub-control:hover:not(:disabled),.hub-control:focus-visible');
 let interactionPending=false;
 const resize=new ResizeObserver(entries=>{for(const {target,contentRect}of entries){const s=controls.get(target);if(s){s.w=target.clientWidth;s.h=target.clientHeight;s.frame=-1;fit(target);}}});
 function scan(){for(const [e,s]of controls)if(!e.isConnected||e.matches('.melee-row,.hub-utility-tool,.melee-back')){s.canvas.remove();e.classList?.remove('native-art-ready');resize.unobserve(e);visibility.unobserve(e);inView.delete(e);controls.delete(e);}document.querySelectorAll('.feature-card,.hub-control:not(.hub-compact):not(.melee-row):not(.hub-utility-tool):not(.melee-back)').forEach(e=>{const old=controls.get(e);if(old){if(!old.canvas.isConnected)e.prepend(old.canvas);fit(e);return;}const art=document.createElement('canvas');art.className='native-button-art';art.width=art.height=0;art.setAttribute('aria-hidden','true');e.prepend(art);e.classList?.remove('native-art-ready');controls.set(e,{canvas:art,w:e.clientWidth,h:e.clientHeight,frame:-1});resize.observe(e);visibility.observe(e);fit(e);});}
 const interaction=event=>{const control=event.target?.closest?.('.hub-control,.feature-card');if(controls.has(control))interactionPending=true;};
 for(const type of ['pointerover','pointerout','focusin','focusout','click','keydown'])document.addEventListener?.(type,interaction,true);
 let pending=false;new MutationObserver(records=>{
  for(const record of records){
   if(record.type==='attributes'){if(controls.has(record.target))interactionPending=true;continue;}
   const control=record.target?.closest?.('.hub-control,.feature-card'),state=controls.get(control);
   if(state&&control.isConnected&&!state.canvas.isConnected)control.prepend(state.canvas);
  }
  if(records.length&&records.every(r=>r.type==='attributes'))return;
  if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;scan();});}
 }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-expanded','aria-selected','aria-current','aria-pressed','class','disabled']});scan();
 function commit(e,s,active){
  if(s.active!==active){e.setAttribute?.('data-native-selected',String(active));s.active=active;}
  if(!s.painted){e.classList?.add('native-art-ready');s.painted=true;globalThis.HubUIReady?.settle();}
 }
 let last=0;
 const epoch=performance.now(),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const phone=matchMedia('(max-width: 700px) and (pointer: coarse)');
 function paint(now){requestAnimationFrame(paint);if(!interactionPending&&now-last<1000/(phone.matches?20:30))return;interactionPending=false;last=now;const image=document.body?.dataset.meleePresentation==='fallback'?null:globalThis.HubMelee?.buttonSheet;if(!image||document.hidden)return;const phase=reduced.matches?0:Math.floor((now-epoch)*.06)%50;
  for(const [e,s]of controls){if(!inView.has(e)||!s.w||!s.h)continue;const count=globalThis.HubMelee.buttonFrames||50,active=selected(e),frame=(active?count:0)+(phone.matches&&!active?0:Math.floor(phase*count/50)),dpr=Math.min(devicePixelRatio||1,phone.matches?3:2),w=Math.round(s.w*dpr),h=Math.round(s.h*dpr);if(frame===s.frame&&s.canvas.width===w&&s.canvas.height===h)continue;s.frame=frame;if(s.canvas.width!==w||s.canvas.height!==h){s.canvas.width=w;s.canvas.height=h;}const ctx=s.canvas.getContext('2d',{colorSpace:globalThis.HubMelee.buttonColorSpace||'srgb'});if(!ctx)continue;const key=`${w}:${h}:${frame>=count}`;let cached=cache.get(key);
   if(!cached){const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;cached={canvas,frame:-1};while(cachePixels+w*h>3000000&&cache.size){const [oldKey,old]=cache.entries().next().value;cache.delete(oldKey);cachePixels-=old.canvas.width*old.canvas.height;old.canvas.width=old.canvas.height=0;}if(w*h<=3000000){cache.set(key,cached);cachePixels+=w*h;}}
   const rc=cached.canvas.getContext('2d',{colorSpace:globalThis.HubMelee.buttonColorSpace||'srgb'});
   if(cached.frame!==frame&&rc)rc.clearRect(0,0,w,h);
   if(cached.frame===frame||(rc&&globalThis.HubMelee.paintButton?.(rc,w,h,frame))){cached.frame=frame;ctx.clearRect(0,0,w,h);ctx.drawImage(cached.canvas,0,0);commit(e,s,active);continue;}
   ctx.clearRect(0,0,w,h);const scale=Math.min(h/150,w/360),left=Math.round(140*scale),right=Math.round(188*scale),mid=w-left-right,y=Math.floor(frame/10)*150,sourceX=frame%10*768;
   ctx.imageSmoothingEnabled=true;ctx.globalCompositeOperation='copy';const slice=(sx,sw,x,width)=>{ctx.save();ctx.beginPath();ctx.rect(x,0,width,h);ctx.clip();ctx.drawImage(image,sourceX+sx,y,sw,150,x,0,width,h);ctx.restore();};slice(0,140,0,left);slice(140,440,left,Math.max(0,mid));slice(580,188,w-right,right);commit(e,s,active);
  }
 }
 document.fonts.ready.then(()=>{fontReady++;for(const e of controls.keys())fit(e);});
 requestAnimationFrame(paint);
})();

/* Character/Stage-style BACK is the only shared return control. */
(()=>{
 if(window.hubBackNavigation)return;window.hubBackNavigation=true;
 let link,host,queued=false;
 const sources=()=>[...document.querySelectorAll('body>header a.brand,.topbar a.brand,.app-tabs>.hub-return,.codex-toolbar>a[aria-label="Home Hub main menu"]')];
 function sync(){
  queued=false;if(document.body.dataset.activeView==='app'){link?.remove();host?.classList.remove('hub-has-back');host=null;return;}const scene=window.HubScenes?.resolve();if(!scene?.root)return;
  const originals=sources();for(const source of originals)source.classList.add('hub-back-source');
  if(scene.kind==='home'){link?.remove();host?.classList.remove('hub-has-back');host=null;return;}
  const codex=document.body.dataset.activeView==='codex';
  const next=codex?document.querySelector('.codex-toolbar'):(scene.root.querySelector(':scope>.finance-shell-header')||scene.root);
  const source=(codex?originals.find(e=>e.closest('.codex-toolbar')):null)||originals[0];if(!next||!source)return;
  if(!link){link=document.createElement('a');link.id='hub-back';link.className='melee-back';link.setAttribute('aria-label','Back to main menu');
   link.innerHTML='<svg class="melee-back-art" viewBox="0 0 140 48" preserveAspectRatio="none" aria-hidden="true"><path class="back-edge" d="M36 2H140V46H3Z"/><path class="back-face" d="M38 5H140V43H9Z"/><path class="back-chevron" d="M29 5H35L7 43H1Z"/></svg><span>BACK</span>';
  }
  link.href=source.href;
  if(host!==next){host?.classList.remove('hub-has-back');host=next;host.classList.add('hub-has-back');host.append(link);}
  else if(link.parentElement!==host)host.append(link);
 }
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(sync);}};
 window.addEventListener('hub:scene',schedule);window.addEventListener('hashchange',schedule);window.addEventListener('finance:page-ready',schedule);sync();
})();

/* Shared message composers grow with drafts, then scroll within a bounded height. */
(()=>{
 if(window.HubComposer)return;
 const selector='#chat-input,.llm-form textarea,.chat-prompt textarea';
 const widths=new WeakMap();let queued=false;
 function resize(input){
  if(!input?.isConnected||!input.getClientRects().length)return;
  const style=getComputedStyle(input),border=parseFloat(style.borderTopWidth)+parseFloat(style.borderBottomWidth);
  const minimum=parseFloat(style.minHeight)||64;
  const viewport=window.visualViewport?.height||window.innerHeight;
  const maximum=Math.max(minimum,Math.min(280,viewport*.32));
  const messages=document.getElementById('chat-messages');
  const pinned=messages&&messages.scrollHeight-messages.scrollTop-messages.clientHeight<100;
  const oldHeight=input.style.height;
  input.style.height='0px';
  const natural=input.scrollHeight+border;
  const height=Math.max(minimum,Math.min(maximum,natural));
  input.style.height=height+'px';input.style.overflowY=natural>height+1?'auto':'hidden';
  if(pinned&&oldHeight!==input.style.height)messages.scrollTop=messages.scrollHeight;
 }
 const observer=new ResizeObserver(entries=>{for(const {target,contentRect}of entries){if(widths.get(target)!==contentRect.width){widths.set(target,contentRect.width);resize(target);}}});
 const seen=new WeakSet();
 function refresh(){queued=false;for(const input of document.querySelectorAll(selector)){if(!seen.has(input)){seen.add(input);observer.observe(input);}resize(input);}}
 function schedule(){if(!queued){queued=true;requestAnimationFrame(refresh);}}
 document.addEventListener('input',e=>{if(e.target.matches(selector))resize(e.target);});
 document.addEventListener('reset',schedule);
 window.addEventListener('resize',schedule);window.visualViewport?.addEventListener('resize',schedule);
 window.addEventListener('hub:scene',schedule);window.addEventListener('hashchange',schedule);
 document.fonts?.ready.then(schedule);
 new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches(selector)||n.querySelector(selector)))))schedule();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
 window.HubComposer={resize};refresh();
})();

/* Navigation never scales/reveals an unfinished page or holds it offscreen. */
(()=>{
 if(window.hubTransitions)return;window.hubTransitions=true;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),running=new Set();let previous=null,queued=false,restoring=false,epoch=0;
 const scene=()=>window.HubScenes?.resolve()||{kind:'event',panel:document.querySelector('.app-screen:not([hidden])'),root:document.querySelector('main')};
 const root=()=>scene().panel||scene().root;
 function cancel(){epoch++;for(const animation of running)animation.cancel();running.clear();}
 function enter(){
  const s=scene(),element=s.panel||s.root;
  if(!element||restoring||reduced.matches||s.kind==='home'||document.body.classList.contains('menu-dragging')||document.documentElement?.hasAttribute?.('data-ui-ready')===false||s.root?.classList?.contains('finance-shell')||s.root?.hasAttribute?.('data-content-navigation'))return;
  cancel();const ticket=epoch;
  // Let shared headings, control fitting and responsive layout finish before motion.
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(ticket!==epoch||restoring||reduced.matches||element!==root()||element.isConnected===false)return;
   const animation=element.animate([{opacity:.92},{opacity:1}],{duration:120,easing:'ease-out'});running.add(animation);
   animation.finished.then(()=>{running.delete(animation);animation.cancel();}).catch(()=>running.delete(animation));
  }));
 }
 function changed(){queued=false;const next=root();if(next!==previous){previous=next;enter();}}
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(changed);}};
 window.HubTransitionSwap=callback=>{
  const s=scene();cancel();
  if(s.root?.classList?.contains('finance-shell')&&window.HubFamilyNavigation&&!restoring){window.HubFamilyNavigation.swap(s.root,callback);return;}
  callback();window.HubScenes?.refresh();changed();
 };
 new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('.app-screen')||n.querySelector('.app-screen')))))schedule();}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
 window.addEventListener('hashchange',schedule);window.addEventListener('hub:scene',changed);
 // Restored pages are already laid out. Never replay their entrance animation.
 function restore(){cancel();restoring=true;requestAnimationFrame(()=>{previous=root();restoring=false;});}
 window.addEventListener('pageshow',restore);window.addEventListener('popstate',restore);window.addEventListener('pagehide',cancel);
 reduced.addEventListener('change',()=>{if(reduced.matches)cancel();});
 // Cross-document links use normal browser navigation: keep the old page visible
 // while the destination loads, rather than parking an exit pose on screen.
})();

/* Source-backed match-start cue. No game/task control and no persistent graphics loop. */
(()=>{
 const assets=globalThis.HubMeleeStartAssets;
 if(!assets)return;
 function sample(tracks,type,time,fallback=0){
  const keys=tracks?.find(t=>t.type===type)?.keyframes;if(!keys?.length)return fallback;
  let k=keys[0];for(const next of keys){if(next.time>time)break;k=next;}
  return k.kind==='Linear'&&k.duration>0?k.p0+(k.p1-k.p0)*Math.min(1,Math.max(0,(time-k.time)/k.duration)):k.p0;
 }
 // An accepted start only arms the cue. A presented frame begins the complete sequence.
 function createMachine(){let state='idle',generation=0;return{
  get state(){return state},begin(id){generation=id;state='armed'},
  frame(id){if(state!=='armed'||id!==generation)return false;state='ready';return true},
  go(){if(state!=='ready')return false;state='go';return true},
  cancel(){state='idle'},finish(){state='idle'}
 };}
 function preload(){
  if(globalThis.HubMeleeStartImages)return globalThis.HubMeleeStartImages;
  const pending=Promise.all(Object.entries(assets).map(async([name,model])=>{
   const entries=await Promise.all(Object.entries(model.images).map(async([id,b64])=>{
    const blob=new Blob([Uint8Array.from(atob(b64),c=>c.charCodeAt(0))],{type:'image/png'});
    let image;
    if(typeof createImageBitmap==='function')image=await createImageBitmap(blob);
    else{const url=URL.createObjectURL(blob);try{image=new Image();image.src=url;await image.decode();}finally{URL.revokeObjectURL(url)}}
    return[id,image];
   }));
   return[name,Object.fromEntries(entries)];
  })).then(Object.fromEntries);
  globalThis.HubMeleeStartImages=pending;pending.catch(()=>{if(globalThis.HubMeleeStartImages===pending)delete globalThis.HubMeleeStartImages});return pending;
 }
 function create(host){
  const machine=createMachine(),overlay=document.createElement('div'),canvas=document.createElement('canvas'),status=document.createElement('span');
  overlay.className='melee-start-cue';overlay.hidden=true;canvas.width=640;canvas.height=480;canvas.setAttribute('aria-hidden','true');status.className='melee-start-status';status.setAttribute('role','status');overlay.append(canvas,status);host.append(overlay);
  const ctx=canvas.getContext('2d'),scratch=document.createElement('canvas'),paint=scratch.getContext('2d');
  let images,raf=0,timer=0,epoch=0,started=0,last=-1,lastPhase='',frameSeen=false;
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  function render(name,time){
   const model=assets[name],root=model.rows[0].translation;ctx.clearRect(0,0,640,480);
   for(const row of model.rows){
    let [x,y,z]=row.translation; x=sample(row.tracks,5,time,x);y=sample(row.tracks,6,time,y);z=sample(row.tracks,7,time,z);
    if(row!==model.rows[0]){x+=root[0];y+=root[1];z+=root[2]}
    // Fit the fullscreen source rush to an embedded viewer: preserve its timing
    // and rebound, but reduce forward travel so the complete GO stays visible.
    if(name==='go'&&z>0)z*=8/56.51063919067383;
    const sy=240/Math.tan(41.539*Math.PI/360)/Math.max(1,64-z),sx=sy*(640/480)/1.216667;
    const project=v=>[320+(v[0]+x)*sx,240-(v[1]+y)*sy];
    for(const mesh of row.meshes){
     const points=mesh.vertices.map(project),tl=points[1],tr=points[3],bl=points[0];
     let image=images[name][mesh.frames[Math.round(sample(mesh.textureTracks,1,time))]||mesh.image];
     ctx.save();
     if(image){
      const rgb=['r','g','b'].map((c,i)=>Math.round(255*sample(mesh.tracks,i+4,time,mesh.color[c])));
      if(rgb.some(v=>v!==255)){
       scratch.width=image.width;scratch.height=image.height;paint.drawImage(image,0,0);paint.globalCompositeOperation='multiply';paint.fillStyle=`rgb(${rgb.join(',')})`;paint.fillRect(0,0,scratch.width,scratch.height);paint.globalCompositeOperation='destination-in';paint.drawImage(image,0,0);paint.globalCompositeOperation='source-over';image=scratch;
      }
      ctx.setTransform((tr[0]-tl[0])/image.width,(tr[1]-tl[1])/image.width,(bl[0]-tl[0])/image.height,(bl[1]-tl[1])/image.height,tl[0],tl[1]);
      // Source bar translation uses clamp-to-edge, not an invented countdown fill.
      ctx.beginPath();ctx.rect(0,0,image.width,image.height);ctx.clip();
      const shift=sample(mesh.textureTracks,2,time)*image.width;
      ctx.drawImage(image,-shift,0);if(shift>0)ctx.drawImage(image,image.width-1,0,1,image.height,image.width-shift,0,shift,image.height);
     }else{ctx.beginPath();ctx.moveTo(...points[0]);for(const i of[1,3,2])ctx.lineTo(...points[i]);ctx.closePath();ctx.fillStyle='#000';ctx.fill()}
     ctx.restore();
    }
   }
  }
  function cancel(){epoch++;window.cancelAnimationFrame(raf);clearTimeout(timer);machine.cancel();overlay.hidden=true;host.removeAttribute('data-start-cue');status.textContent='';ctx.clearRect(0,0,640,480)}
  function tick(now){
   if(!['ready','go'].includes(machine.state)||document.hidden||!host.isConnected){cancel();return;}
   const elapsed=(now-started)*.06;
   if(elapsed>=assets.ready.endFrame+assets.go.endFrame){cancel();return;}
   const name=elapsed>=assets.ready.endFrame?'go':'ready';
   const frame=elapsed-(name==='go'?assets.ready.endFrame:0);
   // One continuous source clock: render GO on the very frame READY ends.
   // Carry overshoot instead of restarting the clock or waiting on another network frame.
   // GO's three-frame entrance needs every source frame, not a 30fps throttle.
   if(name!==lastPhase||Math.floor(frame)!==last){
    render(name,reduced()?(name==='go'?7:0):frame);last=Math.floor(frame);lastPhase=name;
    if(name==='go')machine.go();
    status.textContent=name==='go'?'Go!':'Ready';
   }
   raf=requestAnimationFrame(tick);
  }
  function start(){
   if(!images||!frameSeen||machine.state!=='armed')return;
   if(document.hidden||!host.isConnected){cancel();return;}
   machine.frame(current);clearTimeout(timer);started=performance.now();last=-1;lastPhase='';
   host.setAttribute('data-start-cue','playing');overlay.hidden=false;
   tick(started);
   timer=setTimeout(cancel,(assets.ready.endFrame+assets.go.endFrame)/60*1000+1000);
  }
  let current=0;
  return {preload,cancel,async previewFrame(frame){
    cancel();const version=epoch;
    try{images=await preload()}catch{return;}
    if(version!==epoch)return;
    const name=frame>=assets.ready.endFrame?'go':'ready';
    render(name,frame-(name==='go'?assets.ready.endFrame:0));
    overlay.hidden=false;status.textContent=name==='go'?'Go!':'Ready';
   },frameReady(id){if(id!==current||machine.state!=='armed')return;frameSeen=true;start()},
   async begin(id){
    cancel();current=id;images=null;frameSeen=false;machine.begin(id);const version=epoch;
    // Armed is invisible and has no rendering loop; loading text owns this state.
    timer=setTimeout(cancel,120000);
    try{images=await preload()}catch{if(version===epoch)cancel();return;}
    if(version!==epoch)return;
    start();
   },get state(){return machine.state}
  };
 }
 window.HubPlaytestStart={create,preload,createMachine,sample};
 const button=document.getElementById('style-start-preview'),host=document.getElementById('style-start-sample');
 if(button&&host){const cue=create(host);let version=0;
  const scrub=document.getElementById('style-start-frame');
  scrub?.addEventListener('input',()=>cue.previewFrame(Number(scrub.value)));
button.addEventListener('click',async()=>{const id=++version;await cue.begin(id);cue.frameReady(id)});document.addEventListener('visibilitychange',()=>{if(document.hidden)cue.cancel()});window.addEventListener('hashchange',()=>cue.cancel())}
})();

});

window.HubFeatures.register("endless",function(document,window,fetch,location,history,setInterval,setTimeout,requestAnimationFrame,Finance,MutationObserver,ResizeObserver,IntersectionObserver){
(() => {
 const $=id=>document.getElementById(id);let token,catalog={},viewer=false,frameURL=null,busy=false,stopping=false,stopRequested=false,statusBusy=false,inactiveChecks=0,lastSnapshot=null,connecting=false;
 const number=x=>typeof x==='number'&&Number.isFinite(x)?Math.round(x).toLocaleString():'—';
 const duration=x=>typeof x==='number'?`${Math.floor(x/3600)}h ${Math.floor(x%3600/60)}m ${Math.floor(x%60)}s`:'—';
 let tokenRefresh;
 async function refreshToken(){
  if(!tokenRefresh)tokenRefresh=(async()=>{
   const r=await fetch('/api/status',{cache:'no-store',signal:AbortSignal.timeout(8000)});
   if(!r.ok)throw Error('Unable to reconnect to your Mac.');
   const state=await r.json();if(typeof state.token!=='string'||!state.token)throw Error('Unable to reconnect to your Mac.');
   token=state.token;return token;
  })().finally(()=>{tokenRefresh=null});
  return tokenRefresh;
 }
 async function authorizedFetch(url,options={}){
  if(!token)await refreshToken();
  const sentToken=token,request=()=>fetch(url,{...options,headers:{...options.headers,'X-Hub-Token':token}});
  const r=await request();if(r.status!==403)return r;
  // Coalesce status/frame recovery after the Mac's backend rotates its token.
  if(token===sentToken)await refreshToken();
  // Retry reads once. Never replay a gameplay or market action automatically.
  if((options.method||'GET')!=='GET')throw Error('Reconnected to your Mac. Try the action again.');
  return request();
 }
 async function api(route,data){const r=await authorizedFetch('/api/endless/'+route,{...(route==='status'?{signal:AbortSignal.timeout(8000)}:{}),...(data?{headers:{'Content-Type':'application/json'},method:'POST',body:JSON.stringify(data)}:{})});const result=await r.json();if(!r.ok)throw Error(result.error||'Request failed');return result;}
 function options(select,rows){
  const previous=select.value;
  select.replaceChildren(...rows.map(row=>{const o=document.createElement('option');o.value=row.id;o.textContent=row.name;return o;}));
  if(rows.some(row=>String(row.id)===previous))select.value=previous;
  select.disabled=!rows.length;
 }
 function maps(){const target=(catalog[$('eo-kind').value]||[]).find(x=>x.id===$('eo-target').value);options($('eo-map'),target?.maps||[]);$('eo-target-label').textContent=$('eo-kind').value==='farm'?'Hunt':'Resource';
  const membership=$('eo-hunt-membership');membership.replaceChildren();
  if(target&&$('eo-kind').value==='farm'){
   const groups=window.HubHuntMembership?.[target.id];
   const line=(label,value)=>{const p=document.createElement('p'),b=document.createElement('strong');b.textContent=label+': ';p.append(b,document.createTextNode(value));membership.append(p);};
   if(groups?.primary.length>1)line('Primary',groups.primary.join(', '));
   line('Secondary',groups?groups.secondary.join(', ')||'None configured':'Not available for this hunt');
  }
  syncHuntPicker();
  $('eo-profile').textContent=target?'':'No configured hunts.';$('eo-start').disabled=!target||busy||stopping||connecting;}
 // Levels from endless-apple/playthrough/guide/data/monsters.csv; Puppet Master from hunts.json.
 // Missing levels remain explicit and sort after known enemies; IDs and launch names stay unchanged.
 const huntLevels={"Angry Vine": 29, "Kelp Fish": 30, "Sky Fox": 23, "Red Imp": 35, "Scorpion": 35, "Shadow Golem": 20, "Rooster": 9, "Blobsie": 17, "Frog": 25, "Small Bat": 3, "Bird Commander": 40, "Moon Frog": 27, "Bigfoot": 40, "Shard Spider": 30, "Dragon": 70, "Bird Warchief": 45, "Pupil Optica": 35, "Bird Overlord": 55, "Puppet Master": 45, "Bogoman": 40, "Proto": 35, "Banshee": 45};
 function targets(){
  const farming=$('eo-kind').value==='farm';
  let rows=catalog[$('eo-kind').value]||[];
  if(farming)rows=rows.map(row=>({...row,level:huntLevels[row.name]??null})).sort((a,b)=>(b.level??-1)-(a.level??-1)||a.name.localeCompare(b.name)).map(row=>({...row,name:`${row.name} · ${row.level===null?'Level unknown':'Lv. '+row.level}`}));
  options($('eo-target'),rows);
  maps();
 }
 const huntPicker=$('eo-hunt-picker'),huntDialog=$('eo-hunt-dialog'),huntChoices=$('eo-hunt-choices');
 function huntChoiceContent(button,option){
  button.replaceChildren();const npc=window.HubHuntMembership?.[option.value]?.iconNpcId;
  if(Number.isInteger(npc)&&npc>0){const icon=document.createElement('img');icon.src='/eo-npc-icons/'+npc+'.png';icon.alt='';icon.width=44;icon.height=44;icon.loading='lazy';icon.decoding='async';icon.className='eo-hunt-icon';icon.onerror=()=>{icon.hidden=true;};button.append(icon);}
  const name=document.createElement('span');name.textContent=option.textContent;button.append(name);
 }
 function syncHuntPicker(){
  const select=$('eo-target'),enabled=$('eo-kind').value==='farm'&&typeof huntDialog.showModal==='function';
  select.hidden=enabled;huntPicker.hidden=!enabled;
  if(!enabled){if(huntDialog.open)huntDialog.close();return;}
  const selected=[...select.options].find(option=>option.value===select.value);
  huntPicker.disabled=select.disabled||!selected;
  if(selected)huntChoiceContent(huntPicker,selected);else huntPicker.textContent='No configured hunts';
 }
 function huntChoiceButtons(){return [...huntChoices.querySelectorAll('button')];}
 huntPicker.onclick=async()=>{
  await loadCatalog(true);
  const select=$('eo-target');huntChoices.replaceChildren();
  for(const option of select.options){
   const li=document.createElement('li'),button=document.createElement('button');button.type='button';button.className='hub-utility-tool eo-hunt-option';
   button.dataset.huntId=option.value;button.setAttribute('aria-pressed',String(option.value===select.value));huntChoiceContent(button,option);
   button.onclick=()=>{select.value=option.value;maps();huntDialog.close();};li.append(button);huntChoices.append(li);
  }
  huntDialog.showModal();huntPicker.setAttribute('aria-expanded','true');
  (huntChoiceButtons().find(button=>button.dataset.huntId===select.value)||$('eo-hunt-close')).focus();
 };
 $('eo-hunt-close').onclick=()=>huntDialog.close();
 huntDialog.addEventListener('close',()=>{huntPicker.setAttribute('aria-expanded','false');if(!huntPicker.hidden)huntPicker.focus();});
 huntDialog.addEventListener('click',event=>{if(event.target===huntDialog)huntDialog.close();});
 huntChoices.addEventListener('keydown',event=>{
  const buttons=huntChoiceButtons(),index=buttons.indexOf(document.activeElement);
  const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:event.key==='ArrowDown'?(index+1)%buttons.length:event.key==='ArrowUp'?(index+buttons.length-1)%buttons.length:null;
  if(next!==null&&buttons.length){event.preventDefault();buttons[next].focus();}
 });
 function activityDuration(value){
  if(!Number.isFinite(value)||value<0)return '—';
  const seconds=Math.floor(value),hours=Math.floor(seconds/3600),minutes=Math.floor(seconds%3600/60);
  return (hours?hours+'h':'')+(hours||minutes?minutes+'m':'')+(seconds%60)+'s';
 }
 function activityLabel(name){
  const labels={fighting:'Hunting',hunt:'Hunting',hunting:'Hunting',healing:'Recovering',recovering:'Recovering',retreating:'Retreating',moving:'Moving',waiting:'Waiting',checking:'Checking health & targets',looting:'Collecting drops',paused:'Reconciling',mining:'Mining',gathering:'Gathering'};
  return labels[name]||String(name||'').replaceAll('_',' ').replace(/^./,c=>c.toUpperCase());
 }
 function renderActivity(telemetry,state,waitingLabel){
  const current=$('eo-activity-current'),summary=$('eo-activity-summary'),rows=$('eo-activity-times');if(!current)return;
  const fresh=state==='live';
  current.textContent=waitingLabel||(fresh?(telemetry?.activity?activityLabel(telemetry.activity):'Activity unavailable'):state==='inactive'?'No active playtest':'Reconnecting…');
  const entries=(telemetry?.activities||[]).filter(row=>Number.isFinite(row.seconds)&&row.seconds>=0);
  summary.hidden=true;
  $('eo-activity-timing-note').textContent=fresh?'':'Last reported times';
  const mainActivities=entries.filter(row=>['fighting','hunt','hunting','healing','recovering','retreating','waiting','mining','gathering'].includes(row.name));
  if(!mainActivities.some(row=>row.name==='retreating')){const waiting=mainActivities.findIndex(row=>row.name==='waiting');mainActivities.splice(waiting<0?mainActivities.length:waiting,0,{name:'retreating',seconds:null});}
  const fragment=document.createDocumentFragment();
  for(const entry of mainActivities){const group=document.createElement('div'),label=document.createElement('dt'),value=document.createElement('dd');label.textContent=activityLabel(entry.name);value.textContent=activityDuration(entry.seconds);group.append(label,value);fragment.append(group);}
  rows.replaceChildren(fragment);
 }
 function metrics(s){const t=s.telemetry;
  const stats=s.stats||{};
  for(const [id,value,max] of [['hp',stats.hp,stats.maxHp],['mana',stats.mana,stats.maxMana]]){
   const known=Number.isFinite(value)&&Number.isFinite(max)&&max>0;
   $('eo-'+id+'-value').textContent=known?`${number(value)}/${number(max)}`:'—';
   $('eo-'+id+'-bar').value=known?Math.max(0,Math.min(1,value/max)):0;
   $('eo-'+id+'-bar').classList.toggle('unknown',!known);
  }
  $('eo-tnl-value').textContent=number(stats.xpRemaining);
  $('eo-tnl-bar').value=Number.isFinite(stats.xpFraction)?Math.max(0,Math.min(1,stats.xpFraction)):0;
  $('eo-tnl-bar').classList.toggle('unknown',!Number.isFinite(stats.xpFraction));
  for(const [id,value] of Object.entries({kills:t?.kills,pickups:t?.pickups,deaths:t?.deaths,reconnects:t?.reconnects,xp:t?.xpGained,rate:t?.xpPerHour}))$('eo-'+id).textContent=number(value);
  $('eo-elapsed').textContent=duration(t?.seconds);
  const remaining=s.stats?.xpRemaining??t?.xpRemaining;
  $('eo-eta').textContent=Number.isFinite(remaining)&&t?.xpPerHour>0?duration(remaining/t.xpPerHour*3600):'—';
  const loot=$('eo-loot');loot.replaceChildren();
  const head=document.createElement('thead'),heading=document.createElement('tr');
  for(const title of ['Item','Collected','In bag']){const cell=document.createElement('th');cell.scope='col';cell.textContent=title;heading.append(cell);}
  head.append(heading);const rows=document.createElement('tbody');
  for(const m of t?.materials||[]){const row=document.createElement('tr');
   const name=document.createElement('th');name.scope='row';name.textContent=m.name;
   const collected=document.createElement('td');collected.textContent=number(m.count);
   const bag=document.createElement('td');bag.textContent=number(m.inBag);
   row.append(name,collected,bag);rows.append(row);
  }
  if(!rows.children.length){const row=document.createElement('tr'),cell=document.createElement('td');cell.colSpan=3;cell.textContent=t?.pickups===0?'No confirmed pickups yet.':t?.pickups>0?'Pickups recorded. Item details are unavailable for this session.':'Waiting for item details…';row.append(cell);rows.append(row);}
  loot.append(head,rows);
 }
 function setStopping(value){
  stopping=value;
  const button=$('eo-stop');
  button.disabled=value||connecting;
  button.setAttribute('aria-busy',String(value));
 }
 // Process discovery can be briefly empty during a launcher's native-host handoff.
 // A running owner or fresh presented frame outweighs that transient absence.
 function playtestPresentation(s,{starting=false,checks=0,hasFrame=false,freshFrame=false}={}){
  const running=starting||s.job?.status==='running',ending=s.job?.status==='stopping';
  if(!running&&s.state==='inactive'&&!s.viewer&&['failed','stopped or failed'].includes(s.job?.status)){
   const output=s.job.output||'';
   const hallGate=output.includes('Gate closed. Two Magician Hats');
   const needsAttention=hallGate||output.includes('Stopped — needs attention');
   return {checks:2,inactive:true,text:needsAttention?'Run blocked':'Run failed',
    blocker:hallGate?'The Hall of Pain gate is closed. Opening it can cost up to two Magician Hats.':
     'See Run status & output in Actions for details.'};
  }
  if(s.job?.status==='running'){
   const latest=(s.job.output||'').split('\n').findLast(line=>line.startsWith('{"status":"hall-gate-wait'));
   if(latest?.startsWith('{"status":"hall-gate-waiting",')){
    try{
     const {reason}=JSON.parse(latest);
     return {checks:0,inactive:false,text:'Waiting at Hall gate',blocker:reason,waiting:true};
    }catch{}
   }
  }
  const evidence=running||ending||freshFrame||s.viewer||s.state==='live'||s.state==='reconnecting';
  const nextChecks=s.state==='inactive'&&!evidence?checks+1:0,inactive=nextChecks>=2;
  const text=ending?'Stopping playtest…':s.state==='live'||freshFrame?'Playtest running'
   :hasFrame||s.state==='reconnecting'?'Reconnecting to playtest…'
   :running?'Starting playtest…':inactive?'No active playtest':'Checking for running playtest…';
  return {checks:nextChecks,inactive,text};
 }
 function updateSoldListings(count,pending=false){
  if(!Number.isInteger(count)&&!pending)return;
  const label=Number.isInteger(count)?(count>0?String(count):''):'!';
  for(const [id,title] of [['eo-actions-tab','Actions'],['eo-task-market','Auction Market']]){
   const button=$(id);if(!button)continue;
   let badge=button.querySelector('.eo-market-badge');
   if(!badge&&label){
    badge=document.createElement('span');badge.className='eo-market-badge';badge.setAttribute('aria-hidden','true');button.append(badge);
   }
   if(badge&&badge.textContent!==label){badge.textContent=label;badge.hidden=!label;}
   const accessible=label?title+', '+(label==='!'?'sale proceeds available':label+' sold '+(count===1?'listing':'listings')+' to collect'):null;
   if(accessible===null)button.removeAttribute('aria-label');
   else if(button.getAttribute('aria-label')!==accessible)button.setAttribute('aria-label',accessible);
  }
 }
 async function status(onStats){if(document.hidden||statusBusy)return;statusBusy=true;
  try{const s=await api('status');const hadViewer=viewer;
   $('eo-auction-gold').textContent=number(s.stats?.gold);
   updateSoldListings(s.stats?.soldListings,s.stats?.soldListingsPending);
   if(typeof onStats==='function')onStats(s.stats);
   $('eo-connect').disabled=connecting||busy||s.state!=='inactive'||!!s.viewer||['running','stopping'].includes(s.job?.status);setStopping(stopRequested||s.job?.status==='stopping');
   const presentation=playtestPresentation(s,{starting:busy||connecting,checks:inactiveChecks,hasFrame:!!frameURL,freshFrame:!!frameURL&&performance.now()-lastFrameAt<5000});
   inactiveChecks=presentation.checks;const inactive=presentation.inactive;
   if(inactive||['stopped','failed','finished','stopped or failed'].includes(s.job?.status))startCue?.cancel();
   viewer=!inactive&&(s.viewer||s.state==='reconnecting'||viewer);
   if(viewer&&!hadViewer)scheduleFrame();
   $('eo-status').textContent=s.state==='reconnecting'?'Reconnecting to playtest…':'';
   if(inactive){$('eo-empty').textContent=presentation.blocker?presentation.text:'No active playtest. Start playtest or choose a hunt in Actions.';if(frameURL){URL.revokeObjectURL(frameURL);frameURL=null;$('eo-frame').removeAttribute('src');}lastSnapshot=null;}
   else if(!frameURL)$('eo-empty').textContent=presentation.text;
   $('eo-empty').hidden=!!frameURL;$('eo-frame').hidden=!frameURL;
   if(s.stats||s.telemetry){lastSnapshot={...s,stats:s.stats||lastSnapshot?.stats,telemetry:s.telemetry||lastSnapshot?.telemetry};metrics(lastSnapshot);}
   else if(inactive)metrics(s);
   renderActivity(inactive?null:s.telemetry,inactive?'inactive':s.state==='inactive'?'reconnecting':s.state,presentation.waiting?presentation.text:null);
   const sessionStatus=presentation.text;
   const jobStatus=s.job
    ? `${sessionStatus} · ${s.job.target} · ${s.job.status==='running'?'runner active':s.job.status}`
    : sessionStatus;
   if($('eo-job').textContent!==jobStatus)$('eo-job').textContent=jobStatus;
   const output=s.job?.output||(s.job?'Waiting for run output.':'No output from a Home Hub task.');
   const log=$('eo-output');
   if(log.textContent!==output){
    const atEnd=log.scrollHeight-log.clientHeight-log.scrollTop<16;
    log.textContent=output;
    if(atEnd)log.scrollTop=log.scrollHeight;
   }
   $('eo-handoff').textContent=stopping?'Stopping playtest…'
    :s.job?.status==='stopped'&&!viewer?'Stopped. Phone can connect.'
    :s.job?.status==='shutdown failed'?'Stop failed. See Actions.'
    :presentation.blocker||sessionStatus;
   $('eo-start').disabled=busy||stopping||connecting||$('eo-target').disabled;
   loadCatalog();
   void retryMarketOnLive(s,inactive);
  }catch{$('eo-connect').disabled=true;renderActivity(null,'reconnecting');inactiveChecks=0;$('eo-empty').textContent='Unable to connect. Retrying…';$('eo-empty').hidden=!!frameURL;$('eo-status').textContent='Unable to reach your Mac';$('eo-job').textContent='Connection lost. Playtest status unknown.';$('eo-handoff').textContent='Connection lost. Status unknown.';}finally{statusBusy=false;}
 }
 let frameTimer,frameBusy=false,probeFrame=true,catalogPending,catalogCheckedAt=0;
 const gameImage=$('eo-frame'),gameFrame=gameImage.parentElement;
 let startGeneration=0,startCue,lastFrameAt=0;
 const cue=()=>startCue||(startCue=window.HubPlaytestStart?.create(gameFrame));
 // Watch is a fixed, viewport-filling pane. Its retained workspace/screen
 // visibility is authoritative; intersection callbacks can remain false after mounting.
 const watchVisible=()=>!document.hidden&&!gameImage.closest('.app-screen')?.hidden;
 function scheduleFrame(delay=0){
  gameFrame.dataset.streamVisibility=[!document.hidden,!gameImage.closest('.app-screen')?.hidden,!!viewer,!!token].join(',');
  clearTimeout(frameTimer);
  if(token&&!frameBusy&&watchVisible()&&(viewer||probeFrame))frameTimer=setTimeout(frame,delay);
 }
 async function frame(){
  if(!watchVisible()||(!viewer&&!probeFrame))return;
  gameFrame.dataset.streamPhase='requesting';frameBusy=true;const requestedGeneration=startGeneration;const probing=probeFrame;probeFrame=false;
  try{
   const bounds=gameFrame.getBoundingClientRect();
   const query=new URLSearchParams({width:Math.round(bounds.width),height:Math.round(bounds.height)});
   const r=await authorizedFetch('/api/endless/frame?'+query,{signal:AbortSignal.timeout(8000)});
   if(!r.ok)throw Error('Spectator frame is not ready');
   const next=URL.createObjectURL(await r.blob());
   const image=new Image();image.src=next;
   try{await image.decode();}catch(error){URL.revokeObjectURL(next);throw error;}
   if(!watchVisible()||(!viewer&&!probing)){URL.revokeObjectURL(next);return;}
   gameFrame.dataset.streamPhase='live';viewer=true;gameImage.src=next;
   if(frameURL)URL.revokeObjectURL(frameURL);
   frameURL=next;lastFrameAt=performance.now();$('eo-empty').hidden=true;gameImage.hidden=false;$('eo-status').textContent='';
   // Present the decoded game image first. Never run READY over a loading/empty state.
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(watchVisible()&&frameURL&&!gameImage.hidden)startCue?.frameReady(requestedGeneration);
   }));
  }catch(error){
   gameFrame.dataset.streamPhase='retry: '+error.message;
   if(watchVisible()&&viewer){
    if(!frameURL){$('eo-empty').textContent='Connecting to playtest…';$('eo-empty').hidden=false;}
    else $('eo-status').textContent='Reconnecting…';
   }
  }finally{frameBusy=false;scheduleFrame(500);}
 }
 async function loadCatalog(force=false){
  if(!token||document.hidden||$('eo-form').closest('.app-screen')?.hidden)return;
  if(catalogPending)return catalogPending;
  if(!force&&Date.now()-catalogCheckedAt<30000)return;
  catalogPending=(async()=>{
   try{const latest=await api('catalog');catalogCheckedAt=Date.now();if(JSON.stringify(latest)!==JSON.stringify(catalog)){catalog=latest;targets();}}
   catch(e){$('eo-error').textContent=e.message;}
  })();
  try{await catalogPending;}finally{catalogPending=null;}
 }
 function updateScreen(){if(!watchVisible())startCue?.cancel();scheduleFrame();loadCatalog(true);}
 window.addEventListener('hub:playtest-screen',updateScreen);
 document.addEventListener('visibilitychange',()=>{
  scheduleFrame();
  if(document.hidden)startCue?.cancel();else {status();loadCatalog(true);}
 });

 const market=$('eo-auction'),mode=$('eo-auction-mode'),item=$('eo-auction-item'),price=$('eo-auction-price');
 const results=$('eo-auction-results'),review=$('eo-auction-review'),marketStatus=$('eo-auction-status');
 const marketActions={browse:'Buy',sell:'List for sale',proceeds:'Collect proceeds',gifts:'Claim item'};
 const marketLabels={browse:'Refresh',sell:'Refresh'};
 let collectionBusy=false,collectionRows=[],collectionKind=null,collectionBlocked=true,collectionBatchReview=null;
 let marketBusy=false,marketChecking=false,marketLoading=false,marketAvailable=false,selectedOffer=null;
 let marketRetryAt=0,marketRetryDelay=2000;
 function resetMarketRetry(){marketRetryAt=0;marketRetryDelay=2000;}
 function planMarketRetry(){
  marketRetryAt=Date.now()+marketRetryDelay;
  marketRetryDelay=Math.min(marketRetryDelay*2,15000);
 }
 let activeMarketRun=null,waitingForMarket=false;
 function showMarketSync(){
  waitingForMarket=true;
  marketStatus.textContent=lastOwnedResponse&&mode.value==='sell'?'Updating market… Showing last checked listings.':'Updating market…';
  syncMarketControls();
 }
 function retryMarketOnLive(state,inactive=false){
  activeMarketRun=inactive?false:!!(state.viewer||state.state==='live'||state.state==='reconnecting'||state.job?.status==='running');
  if(inactive&&waitingForMarket){
   waitingForMarket=false;marketAvailable=false;
   marketStatus.textContent='No active playtest.';
   syncMarketControls();
  }
  if(!marketRetryAt||Date.now()<marketRetryAt||state.state!=='live'||!state.viewer
   ||document.hidden||market.hidden||market.closest('.app-screen')?.hidden
   ||marketBusy||marketChecking||marketLoading||collectionBusy)return;
  marketRetryAt=0;
  return loadMarketView();
 }
 let itemCatalog,selectedItem,itemNames;
 let loadedOffers=[],loadedType=null,loadedBlocked=false,loadedEmptyText='';
 let listingCount=null,listingLimit=10,catalogPage=0,lastOwnedResponse=null;
 const collections=$('eo-auction-collections'),collectionList=$('eo-auction-collection-rows'),collectAll=$('eo-auction-collect-all');
 const collectionSwitch=$('eo-auction-collection-switch');
 const buyCatalog=$('eo-auction-buy-catalog'),owned=$('eo-auction-owned'),ownedRows=$('eo-auction-owned-rows');
 function sellFull(){return Number.isInteger(listingCount)&&listingCount>=listingLimit;}
 function renderOwned(response){
  if(response.status!=='ready'||!Array.isArray(response.listings)){
   const reason=response.message||'The playtest returned no verified listing data.';
   if(lastOwnedResponse){renderOwned(lastOwnedResponse);$('eo-auction-owned-status').textContent='Refresh failed: '+reason+' Showing the last loaded listings.';return;}
   listingCount=null;$('eo-auction-slots').textContent='Listing count unavailable';
   $('eo-auction-owned-status').textContent=reason;
   ownedRows.replaceChildren();const empty=document.createElement('li');empty.textContent='Listings unavailable. Refresh to try again.';ownedRows.append(empty);return;
  }
  lastOwnedResponse=response;
  listingLimit=Number.isInteger(response.listingLimit)&&response.listingLimit>0?response.listingLimit:10;
  const activeCount=Array.isArray(response.listings)?response.listings.length:null;
  const totalCount=Number.isInteger(response.listingCount)?response.listingCount:null;
  // Older owners expose active rows but omit sold rows from this response.
  // Show the confirmed active count; do not invent an exact occupied total.
  listingCount=totalCount??(activeCount!==null&&activeCount>=listingLimit?activeCount:null);
  $('eo-auction-slots').textContent=totalCount!==null?totalCount+' / '+listingLimit+' listings':activeCount!==null?activeCount+' / '+listingLimit+' active listings':'Slots unknown';
  $('eo-auction-owned-status').textContent=sellFull()?'All '+listingLimit+' slots are occupied.':totalCount===null&&activeCount!==null?'Sold listings awaiting collection may also occupy slots.':listingCount===null?'Current listings could not be checked yet.':activeCount?'':'No active listings.';
  ownedRows.replaceChildren();showOffers(response.listings||[],'listings',true,ownedRows);
  if(!response.listings?.length){const empty=document.createElement('li');empty.className='eo-market-empty';empty.textContent=marketEmptyText({...response,rows:response.listings},'listings');ownedRows.append(empty);}
 }
 const sellFilter=$('eo-auction-sell-filter'),sellSearch=$('eo-auction-sell-search'),filterStatus=$('eo-auction-filter-status');
 function catalogItems(){return itemCatalog??=JSON.parse($('eo-auction-catalog').content.textContent);}
 function itemIdentity(offer){
  if(Number.isInteger(offer.itemId)&&offer.itemId>1&&offer.itemId<=64008)return offer.itemId;
  itemNames??=catalogItems().reduce((names,[id,name])=>{names.set(name,names.has(name)?null:id);return names;},new Map());
  return itemNames.get(offer.name);
 }
 function itemIcon(id){
  if(!Number.isInteger(id)||id<2||id>64008)return null;
  const img=document.createElement('img');img.className='eo-item-icon';
  img.alt='';img.width=32;img.height=32;img.loading='lazy';img.decoding='async';
  img.src='/eo-item-icons/'+id+'.png';img.onerror=()=>{img.hidden=true;};return img;
 }
 function filteredOffers(offers,query){
  const text=query.trim().toLocaleLowerCase();return text?offers.filter(offer=>offer.name.toLocaleLowerCase().includes(text)):offers;
 }
 function resetOffers(){loadedOffers=[];loadedType=null;loadedEmptyText='';results.replaceChildren();filterStatus.textContent='';}
 function renderOffers(){
  const offers=loadedType==='sell'?filteredOffers(loadedOffers,sellSearch.value):loadedOffers;
  results.replaceChildren();showOffers(offers,loadedType,loadedBlocked);
  if(!offers.length&&loadedType){const empty=document.createElement('li');empty.className='eo-market-empty';empty.textContent=loadedType==='sell'&&sellSearch.value.trim()?'No matching sellable items.':loadedEmptyText;results.append(empty);}
  filterStatus.textContent=loadedType==='sell'&&sellSearch.value.trim()?(offers.length?offers.length+' of '+loadedOffers.length+' items':'No matching sellable items.') : '';
 }
 sellSearch.addEventListener('input',()=>{clearReview();renderOffers();});
 function matchingItems(query){
  const text=query.trim().toLocaleLowerCase();
  const rows=catalogItems().filter(entry=>!text||entry[1].toLocaleLowerCase().includes(text));
  return rows.sort((a,b)=>{
   const rank=entry=>entry[1].toLocaleLowerCase()===text?0:entry[1].toLocaleLowerCase().startsWith(text)?1:2;
   return rank(a)-rank(b)||a[1].localeCompare(b[1])||a[0]-b[0];
  });
 }
 const matches=$('eo-auction-matches'),searchStatus=$('eo-auction-search-status');
 function closeMatches(){buyCatalog.hidden=true;}
 function renderCatalogue(){
  const found=matchingItems(item.value),pages=Math.max(1,Math.ceil(found.length/24));
  catalogPage=Math.max(0,Math.min(catalogPage,pages-1));
  matches.replaceChildren();buyCatalog.hidden=false;results.hidden=true;
  $('eo-auction-catalog-count').textContent=found.length+' items';
  $('eo-auction-page').textContent=(catalogPage+1)+' / '+pages;
  $('eo-auction-prev').disabled=catalogPage===0;$('eo-auction-next').disabled=catalogPage>=pages-1;
  searchStatus.textContent=found.length?'Choose an item to see its listings.':'No matching items.';
  const counts=new Map();for(const entry of found)counts.set(entry[1],(counts.get(entry[1])||0)+1);
  for(const entry of found.slice(catalogPage*24,catalogPage*24+24)){
   const row=document.createElement('li'),button=document.createElement('button'),name=document.createElement('span');
   button.type='button';button.className='hub-utility-tool';name.textContent=entry[1]+(counts.get(entry[1])>1?' · #'+entry[0]:'');
   const icon=itemIcon(entry[0]);if(icon)button.append(icon);button.append(name);
   button.setAttribute('aria-label','View listings for '+entry[1]);button.onclick=()=>pickItem(entry);
   row.append(button);matches.append(row);
  }
 }
 $('eo-auction-prev').onclick=()=>{catalogPage--;renderCatalogue();};
 $('eo-auction-next').onclick=()=>{catalogPage++;renderCatalogue();};
 async function pickItem(entry){
  selectedItem=entry;item.value=entry[1];
  if(!marketAvailable&&!await checkMarket())return;
  closeMatches();results.hidden=false;
  searchStatus.textContent='';syncMarketControls();await loadMarketView();
 }
 item.addEventListener('input',()=>{
  selectedItem=null;resetOffers();clearReview();catalogPage=0;renderCatalogue();syncMarketControls();
 });
 item.addEventListener('keydown',event=>{
  if(event.key==='ArrowDown'&&!buyCatalog.hidden){event.preventDefault();matches.querySelector('button')?.focus();}
  if(event.key==='Escape'&&!buyCatalog.hidden){event.preventDefault();item.value='';catalogPage=0;renderCatalogue();}
 });
 matches.addEventListener('keydown',event=>{
  if(event.key==='Escape'){event.preventDefault();closeMatches();item.focus();return;}
  const offset={ArrowDown:1,ArrowUp:-1}[event.key];
  if(!offset)return;
  event.preventDefault();
  const keys=[...matches.querySelectorAll('button')],index=keys.indexOf(event.target)+offset;
  (keys[index]||item).focus();
 });

 function setMarketVisible(visible,tool=visible?'market':'run'){
  market.hidden=tool!=='market';$('eo-task-run-form').hidden=tool!=='run';
  if(market.hidden)resetMarketRetry();
  $('chat').hidden=tool!=='codex';
  $('eo-task-codex')?.setAttribute('aria-pressed',String(tool==='codex'));
  const panel=market.closest('.playtest-controls');panel.dataset.taskTool=tool;
  panel.querySelector('.eo-run-panel').hidden=tool!=='run';
  $('eo-task-market').setAttribute('aria-pressed',String(visible));
  $('eo-task-run').setAttribute('aria-pressed',String(tool==='run'));
 }
 async function checkMarket(){
  if(marketChecking)return false;
  marketChecking=true;syncMarketControls();marketStatus.textContent='Connecting to Auction Market…';
  try{const result=await api('auction');marketAvailable=result.status==='available';marketStatus.textContent=marketAvailable?'':result.message||'Market connection unavailable. Refresh to retry.';}
  catch(error){marketAvailable=false;marketStatus.textContent=error.message||'Could not connect. Refresh to retry.';}
  finally{marketChecking=false;if(!marketAvailable&&activeMarketRun)showMarketSync();syncMarketControls();}
  return marketAvailable;
 }
 $('eo-task-market').onclick=async()=>{
  setMarketVisible(true);if(marketBusy||marketChecking||marketLoading||collectionBusy)return;
  await checkMarket();await activateMarketView(false);
 };
 $('eo-task-run').onclick=()=>setMarketVisible(false);
 window.addEventListener('hub:action-tool',event=>setMarketVisible(false,event.detail));
 const reviewDialog=$('eo-review-dialog'),stackChoice=$('eo-stack');
 reviewDialog.oncancel=event=>{event.preventDefault();$('eo-auction-cancel').onclick();};
 function clearReview(){
  if(reviewDialog.open)reviewDialog.close();
  selectedOffer=null;review.hidden=true;price.value='';
 }
 function syncMode(){
  $('eo-auction-collections-title').textContent='Sale proceeds';
  globalThis.HubControlLabels.set(collectionSwitch,'Purchased items');
  collections.hidden=mode.value!=='sell';collectionRows=[];collectionKind=null;collectionBatchReview=null;collectionBlocked=true;collectionList.replaceChildren();$('eo-auction-collections-status').textContent='Loading collections…';collectAll.disabled=true;
  const buy=mode.value==='browse';
  $('eo-auction-item-field').hidden=!buy;item.disabled=!buy;
  sellFilter.hidden=mode.value!=='sell';owned.hidden=mode.value!=='sell';
  results.hidden=false;listingCount=null;ownedRows.replaceChildren();
  globalThis.HubControlLabels.set($('eo-auction-load'), marketLabels[mode.value]);
  closeMatches();resetOffers();clearReview();syncMarketControls();
 }
 async function activateMarketView(recheck=true){
  if(mode.value==='browse'){selectedItem=null;item.value='';catalogPage=0;renderCatalogue();syncMarketControls();return;}
  if(recheck&&!marketBusy&&!marketChecking)await checkMarket();
  if(marketAvailable&&!marketBusy&&!marketChecking)await loadMarketView();
  else if(!marketAvailable&&mode.value==='sell'){
   if(!waitingForMarket)$('eo-auction-collections-status').textContent=marketStatus.textContent||'Market connection unavailable. Refresh to retry.';
   planMarketRetry();
  }
 }
 mode.onchange=async()=>{resetMarketRetry();syncMode();await activateMarketView();};
 $('eo-auction-cancel').onclick=()=>{
  const trigger=selectedOffer?.button;
  clearReview();trigger?.focus({preventScroll:true});
 };
 function syncMarketControls(){
  const pending=marketBusy||marketChecking||marketLoading||collectionBusy;
  mode.disabled=pending;
  item.disabled=pending||mode.value!=='browse';
  const unavailable=pending||waitingForMarket||!marketAvailable;
  collectAll.disabled=unavailable||collectionBlocked||!collectionRows.length||
   (collectionKind==='proceeds'&&!collectionBatchReview);
  $('eo-auction-load').disabled=pending||(mode.value==='browse'&&!selectedItem);
  collectionSwitch.disabled=pending||!marketAvailable;
  for(const button of market.querySelectorAll('#eo-auction-results button,#eo-auction-collection-rows button'))button.disabled=unavailable;
  $('eo-auction-confirm').disabled=unavailable||(selectedOffer?.type==='sell'&&(sellFull()||!selectedOffer.offer.review));
 }
 function setMarketBusy(value){marketBusy=value;syncMarketControls();}
 async function marketRequest(payload,announce=true){
  
  setMarketBusy(true);
  if(announce&&!collectionBusy)marketStatus.textContent=payload.mode==='confirm'?'Submitting auction action…':'Loading market…';
  try{return await api('auction',payload);}
  catch{return {status:'unavailable',message:'Auction Market did not respond. Review the current market before trying again.'};}
  finally{setMarketBusy(false);}
 }
 function describe(offer,type){
  const parts=[type==='sell'&&offer.stock<offer.amount?offer.name:offer.amount.toLocaleString()+' × '+offer.name];
  if(offer.price!=null)parts.push(offer.price.toLocaleString()+(type==='proceeds'?' Eons listing price':' Eons total'));
  if(type==='sell'&&Number.isInteger(offer.stock))parts.push(offer.stock.toLocaleString()+' in bag');
  if(offer.seller)parts.push(offer.seller);
  return parts.join(' · ');
 }
 const quantity=$('eo-auction-quantity'),saleSummary=$('eo-auction-sale-summary');
 function supportsMultiListing(offer,snapshot){
  return Boolean(offer.stockId&&snapshot?.sessionId&&Number.isInteger(snapshot.listingCount)&&
    Number.isInteger(snapshot.listingLimit)&&Number.isInteger(offer.stock)&&Number.isInteger(offer.amount)&&offer.amount>0);
 }
 function maxListings(offer,snapshot){
  if(!supportsMultiListing(offer,snapshot))return 1;
  return Math.max(0,Math.min(snapshot.listingLimit-snapshot.listingCount,Math.floor(offer.stock/offer.amount)));
 }
 function updateSaleSummary(){
  if(selectedOffer?.type!=='sell')return;
  const {offer,multiListing}=selectedOffer,count=quantity.valueAsNumber,total=count*offer.amount;
  if(!multiListing){
   saleSummary.textContent='This market session supports one listing at a time. A new playtest enables batch listings and bag counts.';
   return;
  }
  if(!Number.isInteger(count)||count<1||count>Number(quantity.max)){saleSummary.textContent='';return;}
  const parts=[count+' '+(count===1?'listing':'listings')+' × '+offer.amount+' = '+total.toLocaleString()+(total===1?' item':' items')];
  if(Number.isInteger(offer.stock))parts.push(((selectedOffer.bag??offer.stock)-total).toLocaleString()+' left in bag');
  if(Number.isInteger(price.valueAsNumber)&&price.valueAsNumber>=10)parts.push((price.valueAsNumber*count).toLocaleString()+' Eons total asking price');
  saleSummary.textContent=parts.join(' · ');
 }
 quantity.addEventListener('input',updateSaleSummary);
 price.addEventListener('input',updateSaleSummary);
 function groupStock(rows){
  const groups=new Map(),out=[];
  for(const row of rows){
   if(!row.itemId||!row.stockId||!Number.isInteger(row.stock)){out.push(row);continue;}
   const key=row.itemId+':'+row.amount;
   let group=groups.get(key);
   if(!group){
    group={...row,stock:0,stacks:[]};groups.set(key,group);out.push(group);
   }
   group.stock+=row.stock;group.stacks.push(row);
  }
  return out;
 }
 function openReview(offer,type,button,snapshot,group=null){
  const max=type==='sell'?maxListings(offer,snapshot):0;
  const locked=type==='sell'&&(!offer.review||offer.stock<offer.amount||sellFull()||max<1);
  const stacks=group?.stacks||[];
  $('eo-stack-field').hidden=stacks.length<2||locked;
  stackChoice.replaceChildren();
  stacks.forEach((row,index)=>{
   const option=document.createElement('option');
   option.value=String(index);option.textContent='Stack '+(index+1)+' · '+row.stock+(row.stock===1?' item':' items');
   option.disabled=!row.review;option.selected=row===offer;stackChoice.append(option);
  });
  stackChoice.onchange=()=>openReview(stacks[Number(stackChoice.value)],type,button,snapshot,group);
  const multiListing=type==='sell'&&supportsMultiListing(offer,snapshot);
  const chooseCount=!locked&&multiListing&&max>1;
  selectedOffer={offer,type,button,multiListing,locked,bag:group?.stock,occupied:snapshot?.listingCount,sessionId:snapshot?.sessionId};
  quantity.value='1';quantity.max=String(max);quantity.disabled=!chooseCount;quantity.required=chooseCount;
  $('eo-auction-quantity-field').hidden=!chooseCount;
  saleSummary.hidden=type!=='sell';
  $('eo-auction-price-field').hidden=locked||type!=='sell';price.disabled=locked||type!=='sell';price.required=!price.disabled;price.value='';
  const text=$('eo-auction-review-text');text.replaceChildren();
  const icon=itemIcon(itemIdentity(offer));if(icon)text.append(icon);text.append(marketActions[type]+' · '+describe(group||offer,type));
  globalThis.HubControlLabels.set($('eo-auction-confirm'), type==='browse'?'Confirm buy':type==='sell'?'Confirm listing':'Confirm collection');
  globalThis.HubControlLabels.set($('eo-auction-cancel'),locked?'Close':'Cancel');
  $('eo-auction-confirm').hidden=locked;
  $('eo-auction-confirm').disabled=locked;
  if(locked){
   const reasons=[];
   if(offer.stock<offer.amount)reasons.push('Partial listings will be available on the next playtest launch.');
   if(sellFull())reasons.push('All '+listingLimit+' listing slots are occupied.');
   saleSummary.textContent=reasons.join(' ')||'This item is unavailable for listing.';
  }else updateSaleSummary();
  review.hidden=false;
  if(!reviewDialog.open)reviewDialog.showModal?.();
  (locked?$('eo-auction-cancel'):type==='sell'?(max>1?quantity:price):$('eo-auction-confirm')).focus({preventScroll:true});
 }
 function groupListings(offers){
  const groups=new Map();
  for(const offer of offers){
   const key=JSON.stringify([offer.itemId??offer.name,offer.amount,offer.price]);
   const group=groups.get(key);
   if(group){
    group.listings++;
    if(Number.isFinite(offer.remainingMinutes)){
     group.remainingMinutes=Number.isFinite(group.remainingMinutes)?Math.min(group.remainingMinutes,offer.remainingMinutes):offer.remainingMinutes;
    }
   }else groups.set(key,{...offer,listings:1});
  }
  return [...groups.values()];
 }
 function showOffers(offers,type,blocked,container=results){
  for(const offer of type==='listings'?groupListings(offers):offers){
   const li=document.createElement('li'),label=document.createElement('span'),name=document.createElement('span');
   const offerType=offer.kind||type;

   label.className='eo-item-label';name.textContent=describe(offer,offerType);
   if(type==='listings'){
    label.className+=' eo-listing-group';
    const title=document.createElement('strong'),details=document.createElement('small');
    title.textContent=offer.name;
    const detailsParts=[offer.listings+' '+(offer.listings===1?'listing':'listings'),offer.amount.toLocaleString()+' per listing'];
    if(Number.isFinite(offer.price))detailsParts.push(offer.price.toLocaleString()+' Eons each');
    if(Number.isFinite(offer.remainingMinutes)){
     const minutes=Math.max(0,Math.floor(offer.remainingMinutes)),days=Math.floor(minutes/1440),hours=Math.floor(minutes/60)%24;
     const remaining=days?days+'d '+hours+'h':hours?hours+'h '+minutes%60+'m':minutes+'m';
     detailsParts.push((offer.listings>1?'First expires in ':'Expires in ')+remaining);
    }
    details.textContent=detailsParts.join(' · ');
    name.replaceChildren(title,details);
   }
   if(['collectables','proceeds','gifts'].includes(type))name.textContent+=' · '+(offerType==='proceeds'?'Sale proceeds':'Purchased item');
   const icon=itemIcon(itemIdentity(offer));if(icon)label.append(icon);label.append(name);li.append(label);
   const short=type==='sell'&&offer.stock<offer.amount;
   if(type!=='listings'&&(offer.review||short||offer.stacks?.some(row=>row.review))&&!blocked&&marketAvailable){
    const button=document.createElement('button');
    button.type='button';button.className='hub-utility-tool';button.textContent='Review';
    button.dataset.auctionAction=offerType;button.disabled=false;
    button.setAttribute('aria-label','Review '+marketActions[offerType].toLowerCase()+' for '+offer.name);
    button.onclick=async()=>{
     if(button.disabled||marketBusy||marketLoading||collectionBusy)return;
     // A read-only explanation needs no new market token.
     if(offerType==='sell'&&(short||sellFull()||offer.stacks?.every(row=>!row.review))){
      openReview(offer.stacks?.[0]||offer,offerType,button,lastOwnedResponse,offer);
      return;
     }
     // Each market read/confirmation can expire previously rendered review tokens.
     // Refresh only the chosen source before opening a fresh explicit review.
     clearReview();const response=await marketRequest({mode:offerType,...(offerType==='browse'?{item:selectedItem[0]}:{})});
     if(response.status!=='ready'||response.unresolved){marketStatus.textContent=response.message||'Collection could not be verified. Reload collectables.';return;}
     if(offerType==='sell'&&offer.stacks){
      const group=groupStock(response.rows||[]).find(row=>row.stacks&&row.itemId===offer.itemId&&row.amount===offer.amount);
      if(!group){marketStatus.textContent='Inventory changed. Refresh the market.';return;}
      if(Array.isArray(response.listings))renderOwned(response);
      const stack=group.stacks.find(row=>row.review)||group.stacks[0];
      marketStatus.textContent='';openReview(stack,offerType,button,response,group);return;
     }
     const same=(response.rows||[]).filter(row=>offer.listingId!=null?row.listingId===offer.listingId:
      offerType==='sell'&&offer.stockId?row.stockId===offer.stockId&&row.itemId===offer.itemId&&row.amount===offer.amount:
      sameCollection(row,offer));
     if(same.length!==1||!same[0].review){marketStatus.textContent='This entry changed. Refresh the market before continuing.';return;}
     marketStatus.textContent='';openReview(same[0],offerType,button,response);
    };
    li.append(button);
   }
   container.append(li);
  }
 }
 function sameCollection(row,offer){
  return (offer.listingId==null||row.listingId===offer.listingId)&&row.name===offer.name&&row.amount===offer.amount&&row.price===offer.price&&row.itemId===offer.itemId;
 }
 async function readCollection(request,kind,onWait=()=>{}){
  for(const delay of [500,1500,3000,0]){
   const response=await request({mode:kind});
   if(!delay||response.unresolved||!['busy','unavailable'].includes(response.status))return response;
   onWait();
   await new Promise(resolve=>setTimeout(resolve,delay));
  }
 }
 async function collectBatch(request,kind,entries,onProgress=()=>{}){
  let confirmed=0,skipped=0;
  for(const entry of entries){
   const fresh=await readCollection(request,kind,()=>onProgress({confirmed,waiting:true}));
   if(fresh.status!=='ready'||fresh.unresolved||!Array.isArray(fresh.rows)){
    return {confirmed,message:fresh.message||'The remaining entries could not be checked.'};
   }
   const matches=fresh.rows.filter(row=>sameCollection(row,entry));
   if(matches.length!==1||!matches[0].review){
    skipped++;
    continue;
   }
   const result=await request({mode:'confirm',review:matches[0].review});
   if(result.status!=='confirmed'){
    return {confirmed,message:result.message||'Collection could not be confirmed.'};
   }
   confirmed++;
   onProgress({confirmed,entry});
  }
  return {confirmed,message:skipped?'Changed or ambiguous entries were left in the list.':''};
 }
 function renderCollections(response,kind,retainOnFailure=false){
  collectionKind=kind;
  if(kind==='proceeds'&&response.status==='ready'&&Array.isArray(response.rows))updateSoldListings(response.rows.length);
  collectionBatchReview=typeof response.batchReview==='string'?response.batchReview:null;
  if(!retainOnFailure||response.status==='ready'&&Array.isArray(response.rows)){
   collectionRows=Array.isArray(response.rows)?response.rows:[];
  }
  collectionBlocked=response.status!=='ready'||!Array.isArray(response.rows)||!!response.unresolved;collections.hidden=false;
  $('eo-auction-collections-title').textContent=kind==='proceeds'?'Sale proceeds':'Purchased items';
  globalThis.HubControlLabels.set(collectionSwitch,kind==='proceeds'?'Purchased items':'Sale proceeds');
  $('eo-auction-collections-status').textContent=collectionBlocked?(response.message||(response.unresolved?'Waiting for the game to verify an earlier collection.':'Collections could not be checked.')):collectionRows.length?(kind==='proceeds'&&!collectionBatchReview?'Bulk collection needs a playtest with the updated market support.':''):kind==='proceeds'?'No sale proceeds to collect.':'Nothing to collect.';
  collectionList.replaceChildren();showOffers(collectionRows,kind,collectionBlocked,collectionList);syncMarketControls();
 }
 collectionSwitch.onclick=async()=>{
  if(collectionSwitch.disabled||mode.value!=='sell')return;
  clearReview();
  const kind=collectionKind==='gifts'?'proceeds':'gifts';
  renderCollections({status:'busy',message:'Checking collections…'},kind);
  marketLoading=true;syncMarketControls();
  try{
   const response=await readCollection(payload=>marketRequest(payload,false),kind);
   if(kind==='proceeds'&&response.status==='ready')renderOwned(response);
   renderCollections(response,kind);
  }finally{marketLoading=false;syncMarketControls();}
 };
 collectAll.onclick=async()=>{
  if(collectAll.disabled||marketBusy||collectionBusy||!marketAvailable)return;
  const kind=collectionKind,entries=[...collectionRows];
  const collectionStatus=$('eo-auction-collections-status');
  const spinner=$('eo-auction-collection-spinner');
  clearReview();collectionBusy=true;spinner.hidden=false;syncMarketControls();
  let confirmed=0,summary,progressTimer;
  function progress(update){
   confirmed=update.confirmed;
   if(update.entry){
    const index=collectionRows.indexOf(update.entry);
    if(index>=0){
     collectionList.children[index]?.remove();
     collectionRows.splice(index,1);
    }
   }
   collectionStatus.textContent=(update.waiting?'Waiting for Auction Market… ':'Collecting… ')+confirmed+' of '+entries.length+' collected.';
  }
  try{
   if(kind==='proceeds'){
    collectionStatus.textContent='Collecting '+entries.length+' sold '+(entries.length===1?'listing…':'listings…');
    let displayedReceipts=0;
    progressTimer=setInterval(()=>{
     if(market.hidden||market.closest('.app-screen')?.hidden)return;
     void status(stats=>{
      if(!progressTimer)return;
      const progress=stats?.saleProceeds;
      if(progress?.total!==entries.length||!Number.isInteger(progress.received)||
         progress.received<=displayedReceipts||progress.received>entries.length)return;
      displayedReceipts=progress.received;
      const note=displayedReceipts===entries.length?' Checking listings…':'';
      collectionStatus.textContent=displayedReceipts+' of '+entries.length+' payments received.'+note;
     });
    },650);
    const result=await marketRequest({mode:'collect-proceeds',review:collectionBatchReview});
    clearInterval(progressTimer);
    progressTimer=null;
    if(result.status==='confirmed'&&result.snapshot){
     const snapshot=result.snapshot;
     renderOwned(snapshot);
     renderCollections({...snapshot,rows:snapshot.proceeds},'proceeds');
     renderMarketResults(snapshot,'sell');
     summary=result.confirmed+' of '+entries.length+' collected.';
    }else if(['rejected','busy'].includes(result.status)){
     await loadMarketView(true);
     summary=result.message||'Collection could not start. The list has been updated.';
    }else{
     const receipts=Number.isInteger(result.receipts)?result.receipts:0;
     summary=(receipts?receipts+' of '+entries.length+' payment receipts received. ':'')+
      (result.message||'Collection could not be verified. Check listings and your balance before collecting again.');
     renderCollections({status:'unconfirmed',message:summary},'proceeds',true);
    }
   }else{
    progress({confirmed:0});
    const result=await collectBatch(marketRequest,kind,entries,progress);
    summary=[result.confirmed+' of '+entries.length+' collected.',result.message].filter(Boolean).join(' ');
    await loadMarketView(true);
   }
  }catch{
   summary=confirmed+' of '+entries.length+' collected. The latest market state is unavailable.';
  }finally{
   const note=collectionStatus.textContent;
   collectionStatus.textContent=[summary,collectionBlocked&&note!==summary?note:''].filter(Boolean).join(' ');
   if(progressTimer)clearInterval(progressTimer);
   progressTimer=null;
   spinner.hidden=true;collectionBusy=false;
   syncMarketControls();
   void status();
  }
 };
 function marketEmptyText(response,type){
  if(response.status!=='ready'||!Array.isArray(response.rows))return response.message||'Listings could not be checked. Please try again.';
  if(response.unresolved)return 'An earlier action needs reconciliation. Listings are not yet confirmed.';
  return type==='collectables'?'Nothing to collect.':type==='sell'?'No sellable items available.':'No listings available.';
 }
 function renderMarketResults(response,type){
  const offers=Array.isArray(response.rows)?response.rows:[];
  loadedEmptyText=marketEmptyText(response,type);
  marketStatus.textContent=response.message||(response.unresolved?'An earlier action needs reconciliation. Results are read-only.':offers.length?(type==='browse'?'Review a result to continue.':''):loadedEmptyText);

  loadedOffers=type==='sell'?groupStock(offers):offers;loadedType=type;loadedBlocked=response.unresolved;renderOffers();
 }
 async function loadMarketView(afterCollection=false){
  if(marketBusy||marketLoading||collectionBusy&&!afterCollection)return;
  marketLoading=true;
  syncMarketControls();
  try{
   const read=kind=>marketRequest({mode:kind});
   if(!marketAvailable&&!await checkMarket()){planMarketRetry();return;}
   const type=mode.value;
   if(type==='browse'&&!selectedItem){searchStatus.textContent='Choose an item from the matches first.';return;}
   clearReview();closeMatches();results.hidden=false;
   const response=type==='sell'?await read('sell'):await marketRequest({mode:'browse',item:selectedItem[0]});
   if(!response.unresolved&&['busy','unavailable','unconfirmed'].includes(response.status)
      &&(activeMarketRun||activeMarketRun===null&&response.status==='busy')){
    showMarketSync();planMarketRetry();return;
   }
   waitingForMarket=false;
   if(type==='sell'){
    renderOwned(response);
    const kind=collectionKind==='gifts'?'gifts':'proceeds';
    // A Sell snapshot includes listings and proceeds. Keep the selected
    // collection source and only ask for a second snapshot when needed.
    const noSold=Array.isArray(response.listings)&&Number.isInteger(response.listingCount)&&response.listingCount===response.listings.length;
    const collection=response.status!=='ready'?response
      :kind==='gifts'?await read('gifts')
      :Array.isArray(response.proceeds)?{...response,rows:response.proceeds}
      :noSold?{...response,rows:[]}:await read('proceeds');
    renderCollections(collection,kind,true);
   }
   if(!response.unresolved&&['busy','unavailable','unconfirmed'].includes(response.status)){
    planMarketRetry();
    if(loadedType===type){
     loadedBlocked=true;
     marketStatus.textContent=response.message||'Waiting for Auction Market…';
     renderOffers();
    }else renderMarketResults(response,type);
   }else{
    resetMarketRetry();
    renderMarketResults(response,type);
   }
  }finally{
   marketLoading=false;
   syncMarketControls();
  }
 }
 $('eo-auction-form').onsubmit=async event=>{event.preventDefault();await loadMarketView();};
 let nextListingAt=0;
 async function submitListings(request,{offer,sessionId,count,pricePerListing,occupied},onProgress){
  let row=offer,confirmed=0,snapshot;
  function nextLot(fresh){
   if(fresh.status!=='ready'||fresh.unresolved||fresh.sessionId!==sessionId){
    return fresh.message||'The market session changed or the listings could not be verified.';
   }
   const matches=fresh.rows?.filter(candidate=>candidate.itemId===offer.itemId&&candidate.stockId===offer.stockId&&candidate.amount===offer.amount);
   row=matches?.length===1?matches[0]:null;
   if(!row?.review||maxListings(row,fresh)<count-confirmed)return 'The available inventory or listing slots changed.';
  }
  while(confirmed<count){
   const remaining=nextListingAt-Date.now();
   if(remaining>0){
    onProgress(confirmed,'market');
    await new Promise(resolve=>setTimeout(resolve,remaining));
   }
   let result;
   for(let attempt=0;attempt<4;attempt++){
    onProgress(confirmed);
    result=await request({mode:'confirm',review:row.review,price:pricePerListing},false);
    // Only definitive refusals get a fresh review. Unknown receipts stop the batch.
    const throttle=result.message==='Auction queries are too fast. Wait before requesting again.';
    const combat=result.message==='Combat is active. Confirm the transaction again after reaching safety.';
    if(result.status!=='rejected'||(!combat&&!throttle)||!offer.stockId||!sessionId||attempt===3)break;
    onProgress(confirmed,combat?'combat':'market');
    if(throttle)await new Promise(resolve=>setTimeout(resolve,12000));
    const before=row;
    const fresh=await readCollection(payload=>request(payload,false),'sell');
    const error=nextLot(fresh);
    if(throttle&&(!Number.isInteger(before.stock)||row?.stock!==before.stock||
        !Number.isInteger(occupied)||fresh.listingCount!==occupied+confirmed)){
     return {confirmed,message:'Inventory or listings changed during cooldown. Review the updated market.'};
    }
    if(error)return {confirmed,message:error};
    await new Promise(resolve=>setTimeout(resolve,12000));
   }
   nextListingAt=Date.now()+12000;
   if(result.status!=='confirmed')return {confirmed,message:result.message||'A listing could not be confirmed.'};
   confirmed++;
   snapshot=result.snapshot;
   if(confirmed===count)break;
   const fresh=snapshot??await request({mode:'sell'},false);
   const error=nextLot(fresh);
   if(error)return {confirmed,message:error};
  }
  return {confirmed,snapshot};
 }
 review.onsubmit=async event=>{
  event.preventDefault();if(marketBusy||marketLoading||collectionBusy||!marketAvailable||!selectedOffer||selectedOffer.locked)return;
  const {offer,type,sessionId,occupied:selectedSlots}=selectedOffer;
  if(type==='sell'){
   const count=quantity.valueAsNumber,pricePerListing=price.valueAsNumber;
   if(sellFull()||!Number.isInteger(count)||count<1||count>Number(quantity.max)||
      !Number.isInteger(pricePerListing)||pricePerListing<10||pricePerListing>2147483647)return;
   clearReview();resetMarketRetry();marketLoading=true;syncMarketControls();
   let outcome;
   try{
    outcome=await submitListings(marketRequest,{offer,sessionId,count,pricePerListing,occupied:selectedSlots},(confirmed,waiting)=>{
     marketStatus.textContent=waiting
      ?confirmed+' of '+count+' confirmed. '+(waiting==='combat'?'Waiting for a break in combat…':'Waiting for Auction Market…')
      :'Listing '+(confirmed+1)+' of '+count+'…';
    });
   }finally{marketLoading=false;syncMarketControls();}
   if(outcome.snapshot?.status==='ready'&&collectionKind!=='gifts'){
    const snapshot=outcome.snapshot;
    renderOwned(snapshot);
    renderCollections({...snapshot,rows:snapshot.proceeds},'proceeds');
    renderMarketResults(snapshot,'sell');
   }else await loadMarketView();
   const progress=outcome.confirmed+' of '+count+' '+(count===1?'listing':'listings')+' confirmed.';
   marketStatus.textContent=[progress,outcome.message].filter(Boolean).join(' ');
   await status();
   $('eo-auction-load').focus({preventScroll:true});
   return;
  }
  const payload={mode:'confirm',review:offer.review};
  clearReview();resetOffers();
  const response=await marketRequest(payload);
  marketStatus.textContent=response.message;await status();
  $('eo-auction-load').focus({preventScroll:true});
 };
 syncMode();setMarketVisible(false);
 $('eo-kind').onchange=targets;$('eo-target').onchange=maps;
 async function replaceRun(selection){
  const latest=await api('catalog');
  const selected=latest[selection.kind]?.find(row=>row.id===selection.target);
  if(!selected?.maps.some(row=>String(row.id)===String(selection.map)))throw Error('This selection changed. Refresh the hunt list and choose again.');
  const current=await api('status');
  if(current.state==='inactive'&&!current.viewer&&!['running','stopping'].includes(current.job?.status))return api('start',selection);
  $('eo-job').textContent='Stopping current playtest before starting the new selection…';
  await api('stop',{});
  const deadline=Date.now()+100000;
  while(Date.now()<deadline){
   const state=await api('status');
   if(state.job?.status==='stopped')return api('start',selection);
   if(['shutdown failed','failed','stopped or failed'].includes(state.job?.status))throw Error('The current playtest could not stop safely. The new selection was not started.');
   await new Promise(resolve=>setTimeout(resolve,750));
  }
  throw Error('Still waiting for the current playtest to stop. The new selection was not started.');
 }
 $('eo-form').onsubmit=async e=>{e.preventDefault();if(busy||stopping||connecting)return;busy=true;const generation=startGeneration+1;cue()?.cancel();window.HubPlaytestStart?.preload().catch(()=>{});maps();$('eo-error').textContent='';$('eo-job').textContent='Starting playtest…';const selection={kind:$('eo-kind').value,target:$('eo-target').value,map:$('eo-map').value};
  if(selection.kind==='farm'&&selection.map==='666')selection.useHallHats=true;
  try{await replaceRun(selection);startGeneration=generation;inactiveChecks=0;$('eo-empty').textContent='Starting playtest…';location.hash='watch';cue()?.begin(generation);await status();scheduleFrame();}catch(e){startCue?.cancel();$('eo-error').textContent=e.message;$('eo-job').textContent='Could not start playtest.';}finally{busy=false;maps();}};
 $('eo-connect').onclick=async()=>{
  if(connecting||busy||stopping||$('eo-connect').disabled)return;
  connecting=true;$('eo-stop').disabled=true;$('eo-connect').disabled=true;$('eo-start').disabled=true;
  $('eo-error').textContent='';$('eo-handoff').textContent='Starting playtest…';
  try{await api('playtest/start',{});inactiveChecks=0;await status();scheduleFrame();}
  catch(error){$('eo-error').textContent=error.message;$('eo-handoff').textContent=error.message;}
  finally{connecting=false;await status();}
 };
 $('eo-stop').onclick=async()=>{
  if(connecting)return;
  if(stopping)return;
  startCue?.cancel();stopRequested=true;
  setStopping(true);
  $('eo-start').disabled=true;
  $('eo-error').textContent='';
  $('eo-handoff').textContent='Stopping playtest…';
  try{
   await api('stop',{});
   stopRequested=false;
   await status();
  }catch(error){
   stopRequested=false;
   setStopping(false);
   $('eo-error').textContent=error.message;
   $('eo-handoff').textContent='Stop failed. See Actions.';
   $('eo-start').disabled=busy||$('eo-target').disabled;
  }
 };
 (async()=>{try{await refreshToken();updateScreen();status();setInterval(status,3000);}catch(e){$('eo-error').textContent=e.message;}})();
})();

/* Focused app screens */
(() => {
function createHubScreens(root,entries,{prefix='',initial=entries[0].id,navLabel='Sections',onSelect=()=>{},routing=true}={}){
 const nav=document.createElement('nav');nav.className='screen-nav';nav.setAttribute('aria-label',navLabel);
 const stack=document.createElement('div');stack.className='screen-stack';root.classList.add('screen-host');
 const panels=new Map(),buttons=new Map();let selected=null;
 for(const entry of entries){
  const panel=document.createElement('section');panel.className='app-screen';panel.id='screen-'+prefix.replaceAll('/','-')+entry.id;panel.setAttribute('aria-label',entry.label);panel.tabIndex=0;
  for(const node of entry.nodes.filter(Boolean))panel.append(node);
  const button=document.createElement('button');button.type='button';button.textContent=entry.label;button.setAttribute('aria-controls',panel.id);
  button.onclick=()=>select(entry.id,true);nav.append(button);stack.append(panel);panels.set(entry.id,panel);buttons.set(entry.id,button);
 }
 root.append(stack,nav);
 function current(){const hash=location.hash.slice(1);return hash.startsWith(prefix)?({tasks:'actions',codex:'actions'}[hash.split('/')[0]]||hash.slice(prefix.length).split('/')[0]):null;}
 function select(id,push=false,settled=false){if(!panels.has(id)||buttons.get(id)?.disabled)id=[...buttons].find(([,b])=>!b.disabled&&!b.hidden)?.[0]||initial;
  if(!settled&&selected!==null&&selected!==id&&window.HubTransitionSwap)return window.HubTransitionSwap(()=>select(id,push,true));
  selected=id;
  for(const [key,panel] of panels){panel.hidden=key!==id;buttons.get(key).setAttribute('aria-current',key===id?'page':'false');}
  if(push&&routing&&location.hash!=='#'+prefix+id)location.hash=prefix+id;
  onSelect(id);window.dispatchEvent(new Event('resize'));
 }
 const hash=()=>select(current());if(routing)window.addEventListener('hashchange',hash);
 select(current()||initial);
 return {select,panels,buttons,dispose(){window.removeEventListener('hashchange',hash)}};
}

 const $=id=>document.getElementById(id),main=document.querySelector('main');
 const layout=document.querySelector('.playtest-layout'),viewer=document.querySelector('.spectator-shell'),controls=document.querySelector('.playtest-controls'),stats=document.querySelector('.eo-telemetry'),chat=$('chat');
 const toolNav=controls.querySelector('.eo-task-switch');toolNav.setAttribute('aria-label','Action tools');
 const codexButton=document.createElement('button');codexButton.id='eo-task-codex';codexButton.type='button';codexButton.className='hub-utility-tool';codexButton.textContent='Codex';codexButton.setAttribute('aria-controls','chat');codexButton.setAttribute('aria-pressed','false');
 toolNav.append(codexButton);controls.querySelector('.eo-task-setup').append(chat);
 for(const tool of ['run','market','codex'])$('eo-task-'+tool).addEventListener('click',()=>{location.hash='actions/'+tool;});
 let chatScript;
 const screens=createHubScreens(main,[{id:'watch',label:'Watch',nodes:[viewer]},{id:'actions',label:'Actions',nodes:[controls]}],{
  navLabel:'Playtest screens',
  onSelect(id){
   window.dispatchEvent(new Event('hub:playtest-screen'));
   const tool=location.hash==='#codex'?'codex':location.hash.split('/')[1]||'run';
   if(id==='actions'){
    if(tool==='market'&&controls.dataset.taskTool!=='market')$('eo-task-market').click();
    else if(tool!=='market')window.dispatchEvent(new CustomEvent('hub:action-tool',{detail:tool==='codex'?'codex':'run'}));
   }
   if(id!=='actions'||tool!=='codex'||chatScript)return;
   chatScript=document.createElement('script');chatScript.src='/chat.js';
   chatScript.onerror=()=>{
    chatScript.remove();chatScript=null;
    $('chat-status').textContent='Could not load Codex. Reopen this tab to retry.';
   };
   document.head.append(chatScript);
  }
 });
 screens.buttons.get('actions').id='eo-actions-tab';
 layout.remove();
 viewer.querySelector('.eo-viewer').append($('eo-status'));
 const breakdowns=stats.querySelector('.eo-breakdowns'),metrics=stats.querySelector('.eo-metrics');
 const sidebar=document.createElement('aside');
 sidebar.className='eo-watch-sidebar';
 sidebar.setAttribute('aria-label','Live session stats');
 const sessionData=document.createElement('div');
 sessionData.id='eo-session-data';
 sessionData.append(metrics,breakdowns);
 const activity=document.createElement('section');activity.className='eo-activity';activity.setAttribute('aria-label','Current playtest activity');
 const activityCurrent=document.createElement('span');activityCurrent.id='eo-activity-current';activityCurrent.setAttribute('role','status');activityCurrent.textContent='Checking activity…';
 const activitySummary=document.createElement('p');activitySummary.id='eo-activity-summary';activitySummary.textContent='Waiting for activity times…';activity.append(activityCurrent,activitySummary);
 sidebar.append(activity,sessionData);
 const extra=document.createElement('section');extra.className='eo-extra-stats';extra.setAttribute('aria-label','Activity times');
 const content=document.createElement('div');content.className='eo-extra-content';
 const activityTimes=document.createElement('section'),activityNote=document.createElement('p'),activityRows=document.createElement('dl');
 activityTimes.setAttribute('aria-label','Activity times');activityNote.id='eo-activity-timing-note';activityNote.textContent='Reported time this session';activityRows.id='eo-activity-times';activityTimes.append(activityNote,activityRows);
 content.append(activityTimes);extra.append(content);sessionData.append(extra);
 stats.remove();
 viewer.append(sidebar);
 const stopRow=document.createElement('div');stopRow.className='eo-stop-row';
 stopRow.append($('eo-connect'),$('eo-stop'),$('eo-handoff'));sidebar.append(stopRow);

})();

;window.HubHuntMembership={};

});

window.HubFeatures.register("music",function(document,window,fetch,location,history,setInterval,setTimeout,requestAnimationFrame,Finance,MutationObserver,ResizeObserver,IntersectionObserver){
"use strict";
const $ = (id) => document.getElementById(id);
const token = document.querySelector('meta[name="music-token"]').content;
const state = {
  prepared: null,
  start: 0,
  viewStart: 0,
  viewEnd: 0,
  end: 0,
  fadeIn: 0,
  fadeOut: 0,
  mode: "selection",
  saved: false,
  busy: false,
  playlistNames: [],
  recommendedPlaylists: [],
  originalURL: null,
  previewURL: null,
};
const audio = $("audio");
const canvas = $("waveform");
const ctx = canvas.getContext("2d");
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function showError(error) {
  $("error").textContent = error.message || String(error);
  $("error").hidden = false;
  if (/another copy|already be in|just saved/.test($("error").textContent))
    $("duplicate-control").hidden = false;
}
function clearError() {
  $("error").hidden = true;
}
function busy(value, message = "") {
  state.busy = value;
  document.querySelectorAll(".youtube-use").forEach(button => button.disabled = value || button.dataset.live === "true");
  $("status").hidden = !value;
  $("status-text").textContent = message;
  for (const id of [
    "find",
    "choose-video",
    "save",
    "save-only",
    "play",
    "preview-original",
    "start",
    "end",
    "fade-in",
    "fade-out",
  ])
    $(id).disabled =
      value ||
      (["save", "save-only"].includes(id) &&
        (!state.prepared || state.saved)) ||
      ([
        "play",
        "preview-original",
        "start",
        "end",
        "fade-in",
        "fade-out",
      ].includes(id) &&
        !state.prepared);
}
async function api(path, data, raw = false) {
  const options = { headers: { "X-Music-Token": token } };
  if (data !== undefined) {
    options.method = "POST";
    options.body = raw ? data : JSON.stringify(data);
    if (!raw) options.headers["Content-Type"] = "application/json";
  }
  const response = await fetch(path, options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Request failed.");
  return result;
}
async function waitJob(job) {
  while (["queued", "working"].includes(job.state)) {
    busy(true, job.message);
    await sleep(250);
    job = await api("/music/api/jobs/" + job.id);
  }
  if (job.state === "error") {
    const error = new Error(job.error);
    error.job = job;
    throw error;
  }
  return job;
}
async function action(operation) {
  clearError();
  busy(true, "Getting ready…");
  try {
    return await operation();
  } catch (error) {
    showError(error);
    if (error.job?.result?.path) {
      state.saved = true;
      offerDownload(error.job);
      $("success-title").textContent = "MP3 saved. Check the Music import.";
      $("success-detail").textContent =
        "The import may have partly succeeded. Check Music before retrying.";
    }
  } finally {
    busy(false);
  }
}
function media(job, name = "preview.mp3") {
  return (
    "/music/media/" + job.id + "/" + name + "?token=" + encodeURIComponent(token)
  );
}
function time(value, precise = false) {
  value = Math.max(0, Number(value) || 0);
  value = precise ? Math.round(value * 1000) / 1000 : Math.floor(value);
  let mins = Math.floor(value / 60);
  let secs = value - mins * 60;
  return (
    mins + ":" + secs.toFixed(precise ? 3 : 0).padStart(precise ? 6 : 2, "0")
  );
}
function parseTime(value) {
  const parts = String(value).trim().split(":");
  if (
    !parts.length ||
    parts.length > 3 ||
    parts.some((p) => !/^\d+(\.\d+)?$/.test(p))
  )
    throw new Error("Use seconds, M:SS, or H:MM:SS.");
  if (parts.slice(1).some((p) => Number(p) >= 60))
    throw new Error("Use seconds below 60 after a colon.");
  return parts.reduce((total, p) => total * 60 + Number(p), 0);
}
function genres(names) {
  if (names) $("library-genres").replaceChildren(...names.map(name => new Option(name, name)));
}
function artists(names) {
  if (names) $("library-artists").replaceChildren(...names.map(name => new Option(name, name)));
}
function playlists(names) {
  state.playlistNames = names || [];
  const selected = $("playlist").value;
  const recommended = state.recommendedPlaylists.filter((name) =>
    state.playlistNames.includes(name),
  );
  const ordered = [
    ...recommended,
    ...state.playlistNames.filter((name) => !recommended.includes(name)),
  ];
  $("playlist").replaceChildren(new Option("None · library only", ""));
  for (const name of ordered)
    $("playlist").add(
      new Option(
        name + (recommended.includes(name) ? " · suggested" : ""),
        name,
      ),
    );
  if (names?.includes(selected)) $("playlist").value = selected;
}
function fillTags(tags, recommended = []) {
  state.recommendedPlaylists = recommended;
  for (const field of ["title", "artist", "genre"])
    $(field).value = tags?.[field] || "";
  playlists(state.playlistNames);
}
function stop() {
  audio.pause();
  globalThis.HubControlLabels.set($("play"), "▶");
  $("play").setAttribute("aria-label", "Preview your edit");
  globalThis.HubControlLabels.set($("preview-original"), "Original");
}
function resetPreview() {
  stop();
  state.mode = "selection";
  state.previewURL = null;
  if (
    state.originalURL &&
    audio.src !== new URL(state.originalURL, location.href).href
  )
    audio.src = state.originalURL;
  $("play-mode").textContent = "Your edit";
}
function syncInputs() {
  $("start").value = time(state.start, true);
  $("end").value = time(state.end, true);
  $("fade-in").value = state.fadeIn;
  $("fade-out").value = state.fadeOut;
  draw();
}
function edited() {
  resetPreview();
  syncInputs();
}
function loadPrepared(job, resume = false) {
  const destination = resume && ["#search", "#discover"].includes(location.hash) ? location.hash.slice(1) : "edit";
  state.prepared = job;
  state.saved = false;
  state.start = 0;
  state.end = job.result.scan.duration;
  state.viewStart = 0;
  state.viewEnd = state.end;
  state.fadeIn = 0;
  state.fadeOut = 0;
  state.originalURL = media(job);
  state.previewURL = null;
  state.mode = "selection";
  audio.src = state.originalURL;
  $("workspace").hidden = false;
  location.hash=destination;
  setDiscoveryFocus(job.result.tags || {title: job.result.title});
  $("page-title").textContent = "Edit your song";
  $("audio-editor").hidden = false;
  $("success").hidden = true;
  $("duration-badge").textContent = time(state.end) + " original";
  $("source-title").textContent = job.result.source_name || job.result.title;
  $("ruler-mid").textContent = time(state.end / 2);
  $("ruler-end").textContent = time(state.end);
  playlists(job.result.playlists || state.playlistNames);
  genres(job.result.genres);
  artists(job.result.artists);
  if (job.result.tags) {
    fillTags(job.result.tags, job.result.recommended_playlists || []);
    $("playlist").value = (job.result.recommended_playlists || []).find(name => state.playlistNames.includes(name)) || "";
  }
  if (!$("title").value) $("title").value = job.result.title || "";
  const scan = job.result.scan;
  const hasCut = scan.start > 0 || scan.end < scan.duration;
  $("suggested").hidden = false;
  $("suggested").querySelector("strong").textContent = hasCut
    ? "Suggested cut"
    : "Suggested: keep full audio";
  globalThis.HubControlLabels.set($("apply-suggestion"), hasCut
    ? "Use suggestion ↗"
    : "Keep full audio");
  $("suggestion-text").textContent = hasCut
    ? `Remove ${scan.start.toFixed(2)}s at the start and ${(scan.duration - scan.end).toFixed(2)}s at the end. Listen first—quiet passages may be intentional.`
    : "No edge silence detected. Preview the audio before deciding on manual cuts.";
  $("play-mode").textContent = "Your edit";
  syncInputs();
  busy(false);
  history.replaceState(null, "", location.pathname + "?job=" + encodeURIComponent(job.id) + "#" + destination);
  window.dispatchEvent(new CustomEvent("music:waveform", {detail: job.result.waveform}));
  // The editor screen owns the viewport; leave the surrounding shell stationary.
}
function draw() {
  if (!state.prepared) return;
  const duration = state.prepared.result.scan.duration,
    width = canvas.clientWidth,
    height = canvas.clientHeight,
    ratio = devicePixelRatio || 1;
  if (!width || !height) return;
  const pixelsWide = Math.round(width * ratio), pixelsHigh = Math.round(height * ratio);
  if (canvas.width !== pixelsWide) canvas.width = pixelsWide;
  if (canvas.height !== pixelsHigh) canvas.height = pixelsHigh;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const span = state.viewEnd - state.viewStart;
  const left = ((state.start - state.viewStart) / span) * width,
    right = ((state.end - state.viewStart) / span) * width;
  ctx.fillStyle = "#101a3b";
  ctx.fillRect(left, 0, right - left, height);
  const peaks = state.prepared.result.waveform;
  const count = Math.max(1, Math.floor(width / 3));
  const max = Math.max(...peaks, 0.01);
  for (let index = 0; index < count; index++) {
    const from = Math.floor(
        ((state.viewStart + (index / count) * span) / duration) * peaks.length,
      ),
      to = Math.max(
        from + 1,
        Math.floor(
          ((state.viewStart + ((index + 1) / count) * span) / duration) *
            peaks.length,
        ),
      );
    let value = 0;
    for (let i = from; i < to; i++) value = Math.max(value, peaks[i] || 0);
    const bar = Math.max(2, (value / max) * (height * 0.68));
    const x = (index * width) / count;
    ctx.fillStyle = x >= left && x <= right ? "#e9cb59" : "#53618c";
    ctx.fillRect(x, (height - bar) / 2, Math.max(1, width / count - 1.5), bar);
  }
  const fadeLeft = (state.fadeIn / span) * width,
    fadeRight = (state.fadeOut / span) * width;
  ctx.fillStyle = "#ffda1620";
  ctx.strokeStyle = "#ffda16";
  ctx.lineWidth = 1;
  if (fadeLeft > 0) {
    ctx.beginPath();
    ctx.moveTo(left, height);
    ctx.lineTo(left, 0);
    ctx.lineTo(left + fadeLeft, height);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(left, height);
    ctx.lineTo(left + fadeLeft, 0);
    ctx.stroke();
  }
  if (fadeRight > 0) {
    ctx.beginPath();
    ctx.moveTo(right - fadeRight, height);
    ctx.lineTo(right, 0);
    ctx.lineTo(right, height);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(right - fadeRight, 0);
    ctx.lineTo(right, height);
    ctx.stroke();
  }
  $("start-handle").style.left =
    ((state.start - state.viewStart) / span) * 100 + "%";
  $("end-handle").style.left =
    ((state.end - state.viewStart) / span) * 100 + "%";
  for (const [id, value] of [
    ["start-handle", state.start],
    ["end-handle", state.end],
  ]) {
    const handle = $(id);
    handle.hidden = value < state.viewStart || value > state.viewEnd;
    handle.setAttribute("aria-valuemax", duration);
    handle.setAttribute("aria-valuenow", value);
    handle.setAttribute("aria-valuetext", time(value, true));
  }
  $("ruler-start").textContent = time(state.viewStart, span < 10);
  $("ruler-mid").textContent = time(state.viewStart + span / 2, span < 10);
  $("ruler-end").textContent = time(state.viewEnd, span < 10);
  $("zoom-label").textContent =
    span >= duration ? "Full view" : span.toFixed(1) + "s view";
  $("kept-time").textContent = time(state.end - state.start, true);
  updatePlayhead();
}
function updatePlayhead() {
  if (!state.prepared) return;
  const position =
    audio.currentTime + (state.mode === "rendered" ? state.start : 0);
  $("playhead").hidden = position < state.viewStart || position > state.viewEnd;
  $("playhead").style.left =
    Math.max(
      0,
      Math.min(
        100,
        ((position - state.viewStart) / (state.viewEnd - state.viewStart)) *
          100,
      ),
    ) + "%";
  const elapsed =
    state.mode === "rendered"
      ? audio.currentTime
      : state.mode === "original"
        ? position
        : Math.max(
            0,
            Math.min(position - state.start, state.end - state.start),
          );
  $("current-time").textContent = time(elapsed, true);
  $("kept-time").textContent = time(
    state.mode === "original"
      ? state.prepared.result.scan.duration
      : state.end - state.start,
    true,
  );
}
function view(center, span) {
  if (!state.prepared || state.busy) return;
  const duration = state.prepared.result.scan.duration;
  span = Math.max(Math.min(0.5, duration), Math.min(duration, span));
  state.viewStart = Math.max(0, Math.min(duration - span, center - span / 2));
  state.viewEnd = state.viewStart + span;
  draw();
}
$("zoom-all").onclick = () =>
  view(
    state.prepared.result.scan.duration / 2,
    state.prepared.result.scan.duration,
  );
for (const [id, factor] of [
  ["zoom-in", 0.5],
  ["zoom-out", 2],
])
  $(id).onclick = () => {
    const current =
      audio.currentTime + (state.mode === "rendered" ? state.start : 0);
    const center =
      current >= state.viewStart && current <= state.viewEnd
        ? current
        : (state.viewStart + state.viewEnd) / 2;
    view(center, (state.viewEnd - state.viewStart) * factor);
  };
function setBoundary(which, value) {
  if (!state.prepared) return;
  const duration = state.prepared.result.scan.duration;
  if (which === "start")
    state.start = Math.max(0, Math.min(value, state.end - 0.05));
  else state.end = Math.max(state.start + 0.05, Math.min(value, duration));
  if (state.fadeIn + state.fadeOut > state.end - state.start) {
    state.fadeIn = 0;
    state.fadeOut = 0;
  }
  edited();
}
for (const [id, which] of [
  ["start-handle", "start"],
  ["end-handle", "end"],
]) {
  const handle = $(id);
  handle.addEventListener("pointerdown", (event) => {
    if (state.busy) return;
    event.preventDefault();
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener("pointermove", (event) => {
    if (!handle.hasPointerCapture(event.pointerId)) return;
    const rect = $("wave-stage").getBoundingClientRect();
    setBoundary(
      which,
      state.viewStart +
        ((event.clientX - rect.left) / rect.width) *
          (state.viewEnd - state.viewStart),
    );
  });
  handle.addEventListener("pointerup", (event) => {
    if (handle.hasPointerCapture(event.pointerId))
      handle.releasePointerCapture(event.pointerId);
  });
  handle.addEventListener("keydown", (event) => {
    if (!state.prepared || state.busy) return;
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      const delta =
        (event.shiftKey ? 1 : 0.05) * (event.key === "ArrowLeft" ? -1 : 1);
      setBoundary(
        which,
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? state.prepared.result.scan.duration
            : state[which] + delta,
      );
    }
  });
}
canvas.addEventListener("pointerdown", (event) => {
  if (!state.prepared || state.busy) return;
  const rect = canvas.getBoundingClientRect();
  const point =
    state.viewStart +
    ((event.clientX - rect.left) / rect.width) *
      (state.viewEnd - state.viewStart);
  audio.currentTime =
    state.mode === "rendered"
      ? Math.max(0, Math.min(point - state.start, state.end - state.start))
      : state.mode === "original"
        ? point
        : Math.max(state.start, Math.min(point, state.end));
  updatePlayhead();
});
for (const id of ["start", "end"])
  $(id).addEventListener("change", () => {
    try {
      clearError();
      const value = parseTime($(id).value);
      if (
        !state.prepared ||
        value < 0 ||
        value > state.prepared.result.scan.duration ||
        (id === "start" ? value >= state.end : value <= state.start)
      )
        throw new Error("Keep start before end, inside the original duration.");
      setBoundary(id, value);
    } catch (error) {
      showError(error);
      syncInputs();
    }
  });
for (const [id, field] of [
  ["fade-in", "fadeIn"],
  ["fade-out", "fadeOut"],
])
  $(id).addEventListener("change", () => {
    try {
      clearError();
      const value = Number($(id).value),
        other = field === "fadeIn" ? state.fadeOut : state.fadeIn;
      if (
        !Number.isFinite(value) ||
        value < 0 ||
        value + other > state.end - state.start
      )
        throw new Error("Combined fades must fit inside your cut.");
      state[field] = value;
      edited();
    } catch (error) {
      showError(error);
      syncInputs();
    }
  });
$("apply-suggestion").onclick = () => {
  const scan = state.prepared.result.scan;
  state.start = scan.start;
  state.end = scan.end;
  state.fadeIn = state.fadeOut = 0;
  edited();
};
$("keep-all").onclick = () => {
  state.start = 0;
  state.end = state.prepared.result.scan.duration;
  state.fadeIn = state.fadeOut = 0;
  edited();
};
$("play").onclick = async () => {
  if (!state.prepared || state.busy) return;
  clearError();
  try {
    if (!audio.paused && state.mode !== "original") {
      stop();
      return;
    }
    if (
      state.mode === "selection" &&
      (audio.currentTime < state.start || audio.currentTime >= state.end)
    )
      audio.currentTime = state.start;
    if (state.mode === "original") {
      stop();
      state.mode = state.previewURL ? "rendered" : "selection";
      audio.src = state.previewURL || state.originalURL;
      audio.currentTime = state.previewURL ? 0 : state.start;
      $("play-mode").textContent = state.previewURL ? "Your edit" : "Your edit";
    }
    if ((state.fadeIn || state.fadeOut) && !state.previewURL) {
      await renderPreview();
      return;
    }
    if (state.mode === "rendered" && audio.ended) audio.currentTime = 0;
    await audio.play();
    globalThis.HubControlLabels.set($("play"), "Ⅱ");
    $("play").setAttribute("aria-label", "Pause audio");
  } catch (error) {
    showError(error);
  }
};
$("preview-original").onclick = async () => {
  if (state.mode === "original" && !audio.paused) {
    stop();
    return;
  }
  stop();
  state.mode = "original";
  audio.src = state.originalURL;
  $("play-mode").textContent = "Original";
  audio.currentTime = 0;
  try {
    await audio.play();
    globalThis.HubControlLabels.set($("preview-original"), "Pause original");
  } catch (error) {
    showError(error);
  }
};
audio.addEventListener("timeupdate", () => {
  if (
    state.mode === "selection" &&
    audio.currentTime >= state.end &&
    state.end > 0
  )
    stop();
  updatePlayhead();
});
audio.addEventListener("ended", stop);
audio.addEventListener("error", () => {
  if (audio.getAttribute("src"))
    showError(
      new Error(
        "Audio preview could not load. Try loading the waveform again.",
      ),
    );
});
let selectedVideo = null;
function closeVideoPreview() {
  $("preview-player").replaceChildren();
  $("youtube-preview").hidden = true;
  $("search-form").hidden = false;
  $("youtube-results").hidden = !selectedVideo?.lookupId;
  selectedVideo = null;
  window.dispatchEvent(new Event("music:video-preview-end"));
}
function previewVideo(video, lookupId) {
  selectedVideo = {video, lookupId};
  $("search-form").hidden = true;
  $("youtube-results").hidden = true;
  $("youtube-preview").hidden = false;
  $("preview-heading").textContent = video.title || "YouTube preview";
  globalThis.HubControlLabels.set($("preview-back"), "Back to results");
  $("preview-youtube").href = video.url;
  const player = document.createElement("iframe");
  player.title = $("preview-heading").textContent;
  player.allow = "autoplay; encrypted-media; picture-in-picture";
  player.allowFullscreen = true;
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.src = `https://www.youtube.com/embed/${video.id}?autoplay=1&playsinline=1`;
  window.dispatchEvent(new Event("music:video-preview-start"));
  $("preview-player").replaceChildren(player);
  $("preview-heading").focus({preventScroll: true});
}
$("preview-back").onclick = () => {
  closeVideoPreview();
  ($("youtube-results").hidden ? $("query") : $("youtube-heading")).focus();
};
$("choose-video").onclick = () => {
  if (!selectedVideo || state.busy) return;
  const {video, lookupId} = selectedVideo;
  closeVideoPreview();
  return downloadYouTube(video.id, lookupId);
};
function downloadYouTube(videoId, lookupId = null) {
  if (state.busy) return;
  return action(async () => {
    stop();
    const prepared = await waitJob(await api("/music/api/prepare", {
      lookup_id: lookupId, video_id: videoId,
    }));
    loadPrepared(prepared);
  });
}
function downloadLink(query) {
  if (state.busy) return;
  try {
    const url = new URL(query);
    const short = url.hostname === "youtu.be";
    if (!["http:", "https:"].includes(url.protocol) ||
        !["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com", "youtu.be"].includes(url.hostname))
      throw new Error();
    const id = short ? url.pathname.split("/")[1] :
      /^\/(shorts|embed)\//.test(url.pathname) ? url.pathname.split("/")[2] : url.searchParams.get("v");
    if (!/^[A-Za-z0-9_-]{11}$/.test(id || "")) throw new Error();
    $("youtube-results").hidden = true;
    return downloadYouTube(id);
  } catch {
    showError(new Error("Paste a link to a single YouTube video."));
  }
}
function renderYouTube(result, lookupId) {
  const list = $("youtube-list");
  list.replaceChildren();
  $("youtube-heading").textContent = `${result.videos.length} YouTube results`;
  $("youtube-empty").hidden = result.videos.length > 0;
  for (const video of result.videos) {
    const row = document.createElement("article");
    row.className = "youtube-result";
    row.setAttribute("role", "listitem");
    const image = document.createElement("img");
    image.src = video.thumbnail;
    image.alt = "";
    image.loading = "lazy";
    image.referrerPolicy = "no-referrer";
    image.width = 160; image.height = 90;
    const info = document.createElement("div"); info.className = "youtube-info";
    const title = document.createElement("h3"); title.textContent = video.title;
    const meta = document.createElement("p");
    meta.textContent = [video.channel, video.live ? "Live" : video.duration == null ? "Duration unavailable" : (video.duration >= 3600 ? Math.floor(video.duration / 3600) + ":" + time(video.duration % 3600).padStart(5, "0") : time(video.duration))].filter(Boolean).join(" · ");
    const use = document.createElement("button"); use.type = "button";
    use.className = "youtube-use hub-compact";
    use.dataset.live = String(video.live); use.disabled = state.busy || video.live;
    use.setAttribute("aria-label", `Preview ${video.title}`);
    use.onclick = () => previewVideo(video, lookupId);
    if (video.live) meta.textContent += " · Preview unavailable";
    info.append(title, meta);
    use.append(image, info);
    row.append(use);
    list.append(row);
  }
  $("youtube-results").hidden = false;
  list.scrollTop = 0;
  $("youtube-heading").focus({preventScroll:true});
}
function searchYouTube(query) {
  if (state.busy) return;
  return action(async () => {
    const job = await waitJob(await api("/music/api/lookup", {query, mode:"youtube"}));
    if ($("query").value.trim() === query) renderYouTube(job.result, job.id);
  });
}
function returnToPicks() {
  $("youtube-results").hidden = true;
  $("query").value = "";
  clearError();
  $("query").focus();
}
$("show-picks").onclick = returnToPicks;
$("query").addEventListener("input", () => {
  if (!$("query").value.trim()) $("youtube-results").hidden = true;
});
$("search-form").onsubmit = (event) => {
  event.preventDefault();
  const query = $("query").value.trim();
  if (/^https?:\/\//i.test(query)) return downloadLink(query);
  return searchYouTube(query);
};
function edits() {
  return {
    prepare_id: state.prepared.id,
    start: state.start,
    end: state.end,
    fade_in: state.fadeIn,
    fade_out: state.fadeOut,
  };
}
async function renderPreview() {
  return action(async () => {
    stop();
    const job = await waitJob(
      await api("/music/api/render", { ...edits(), preview: true }),
    );
    state.previewURL = media(job);
    state.mode = "rendered";
    audio.src = state.previewURL;
    $("play-mode").textContent = "Your edit";
    await audio.play();
    globalThis.HubControlLabels.set($("play"), "Ⅱ");
    $("play").setAttribute("aria-label", "Pause audio");
  });
}
function offerDownload(job) {
  $("download").hidden = job.result?.imported === true;
  $("download").href = media(job, "final.mp3");
  $("download").setAttribute("download", "");
  $("success").hidden = false;
}
async function save(importMusic) {
  if (!$("details-form").reportValidity()) return;
  action(async () => {
    stop();
    const data = {
      ...edits(),
      import_music: importMusic,
      allow_duplicate: $("allow-duplicate").checked,
      playlist: $("playlist").value,
    };
    for (const field of ["title", "artist", "genre"])
      data[field] = $(field).value;
    const job = await waitJob(await api("/music/api/render", data));
    state.saved = true;
    setDiscoveryFocus(job.result);
    $("workspace").hidden = true;
    $("page-title").textContent = "Song saved";
    offerDownload(job);
    $("success-title").textContent = job.result.imported
      ? "Added to Music. Right where it belongs."
      : "Your MP3 is ready.";
    $("success-detail").textContent =
      job.result.artist +
      " — " +
      job.result.title +
      " · " +
      job.result.loudness.final.lufs.toFixed(1) +
      " LUFS" +
      (job.result.import_warning
        ? " · " + job.result.import_warning
        : job.result.playlist ? " · " + job.result.playlist : "");
    location.hash="saved";
  });
}
$("details-form").onsubmit = (event) => {
  event.preventDefault();
  save(true);
};
$("save-only").onclick = () => save(false);
$("reset").onclick = () => {
  stop();
  state.prepared = null;
  audio.removeAttribute("src");
  audio.load();
  state.saved = false;
  $("workspace").hidden = true;
  $("success").hidden = true;
  $("details-form").reset();
  $("query").value = "";
  $("youtube-list").replaceChildren();
  $("youtube-empty").hidden = true;
  closeVideoPreview();
  $("youtube-results").hidden = true;
  const url = new URL(location.href);
  url.searchParams.delete("job");
  url.hash = "search";
  history.replaceState(null, "", url);
  window.dispatchEvent(new Event("hashchange"));
  $("query").focus();
};
new ResizeObserver(draw).observe($("wave-stage"));
async function init() {
  const jobId = new URLSearchParams(location.search).get("job");
  if (jobId) {
    await action(async () => {
      const job = await waitJob(await api("/music/api/jobs/" + jobId));
      if (job.kind !== "prepare")
        throw new Error("This session is not an audio editor.");
      loadPrepared(job, true);
    });
  } else {
    try {
      const job = await api("/music/api/library", {});
      const timer = setInterval(async () => {
        try {
          const fresh = await api("/music/api/jobs/" + job.id);
          if (["done", "error"].includes(fresh.state)) {
            clearInterval(timer);
            if (fresh.state === "done") { playlists(fresh.result.playlists); genres(fresh.result.genres); artists(fresh.result.artists); }
          }
        } catch {
          clearInterval(timer);
        }
      }, 800);
    } catch {
      // Discovery loads independently of library metadata.
    }
  }
}
let discoveryRotation = 0;
let discoveryRequest = 0;
let discoveryFocus = null;

let discoveryStale = true;
function setDiscoveryFocus(focus) {
  discoveryFocus = focus;
  discoveryStale = true;
}
function openDiscovery() {

  if (discoveryStale) loadRecommendations(discoveryFocus);
}
function showRecommendations(result) {
  $("discovery-sections").replaceChildren();
  for (const section of result.sections) {
    const column = document.createElement("section");
    column.className = "discovery-column";
    const heading = document.createElement("h3");
    heading.textContent = section.title;
    const description = document.createElement("p");
    description.className = "discovery-description";
    description.textContent = section.description;
    column.append(heading, description);
    for (const song of section.songs) {
      const row = document.createElement("article");
      row.className = "discovery-song";
      const title = document.createElement("strong");
      title.textContent = song.title;
      const artist = document.createElement("span");
      artist.textContent = song.artist;
      const reason = document.createElement("small");
      reason.textContent = song.reason;
      const controls = document.createElement("div");
      controls.className = "discovery-controls";
      const find = document.createElement("button");
      find.type = "button";
      find.className = "hub-utility-tool";
      find.textContent = "Find on YouTube";
      find.onclick = () => {
        if (state.busy) return;
        location.hash = "search";
        const query = [song.artist, song.title].filter(Boolean).join(" ").slice(0, 300);
        $("query").value = query;
        searchYouTube(query);
      };
      controls.append(find);
      if (song.url) {
        const link = document.createElement("a");
        link.href = song.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Listen ↗";
        controls.append(link);
      }
      row.append(title, artist, reason, controls);
      column.append(row);
    }
    for (const message of [section.warning, section.note]) {
      if (!message) continue;
      const note = document.createElement("p");
      note.className = "discovery-note";
      note.textContent = message;
      column.append(note);
    }
    if (section.url) {
      const link = document.createElement("a");
      link.href = section.url;
      link.textContent = "Open playlist ↗";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      column.append(link);
    }
    $("discovery-sections").append(column);
  }

}
const spotifySources = ["spotify-radar", "spotify-weekly"];
try {
  for (const id of spotifySources) $(id).value = localStorage.getItem(id) || "";
} catch {}
$("spotify-form").onsubmit = event => {
  event.preventDefault();
  try {
    for (const id of spotifySources) localStorage.setItem(id, $(id).value.trim());
  } catch {}
  $("spotify-settings").open = false;
  loadRecommendations(discoveryFocus);
};
async function loadRecommendations(focus = null) {
  discoveryFocus = focus;
  discoveryStale = false;
  const request = ++discoveryRequest;
  $("refresh-picks").disabled = true;
  $("discovery-status").textContent = "Finding a few songs for you…";
  try {
    let job = await api("/music/api/recommendations", {focus, rotation: discoveryRotation, spotify: spotifySources.map(id => $(id).value.trim())});
    while (["queued", "working"].includes(job.state)) {
      await sleep(700);
      if (request !== discoveryRequest) return;
      job = await api("/music/api/jobs/" + job.id);
    }
    if (request !== discoveryRequest) return;
    if (job.state === "error") throw new Error(job.error);
    showRecommendations(job.result);
    $("discovery-status").textContent = "";
  } catch {
    if (request === discoveryRequest) $("discovery-status").textContent = "Suggestions are unavailable right now. You can still add music from Search.";
  } finally {
    if (request === discoveryRequest) $("refresh-picks").disabled = false;
  }
}
$("refresh-picks").onclick = () => {
  discoveryRotation++;
  loadRecommendations(discoveryFocus);
};
init();

/* Focused app screens */
(() => {
function createHubScreens(root,entries,{prefix='',initial=entries[0].id,navLabel='Sections',onSelect=()=>{},routing=true}={}){
 const nav=document.createElement('nav');nav.className='screen-nav';nav.setAttribute('aria-label',navLabel);
 const stack=document.createElement('div');stack.className='screen-stack';root.classList.add('screen-host');
 const panels=new Map(),buttons=new Map();let selected=null;
 for(const entry of entries){
  const panel=document.createElement('section');panel.className='app-screen';panel.id='screen-'+prefix.replaceAll('/','-')+entry.id;panel.setAttribute('aria-label',entry.label);panel.tabIndex=0;
  for(const node of entry.nodes.filter(Boolean))panel.append(node);
  const button=document.createElement('button');button.type='button';button.textContent=entry.label;button.setAttribute('aria-controls',panel.id);
  button.onclick=()=>select(entry.id,true);nav.append(button);stack.append(panel);panels.set(entry.id,panel);buttons.set(entry.id,button);
 }
 root.append(stack,nav);
 function current(){let hash=location.hash.slice(1);if(!prefix){if(['trim','details'].includes(hash))hash='edit';else if(hash==='add'||hash==='discover')hash='search';}return hash.startsWith(prefix)?hash.slice(prefix.length).split('/')[0]:null;}
 function select(id,push=false,settled=false){if(!panels.has(id)||buttons.get(id)?.disabled)id=[...buttons].find(([,b])=>!b.disabled&&!b.hidden)?.[0]||initial;
  if(!settled&&selected!==null&&selected!==id&&window.HubTransitionSwap)return window.HubTransitionSwap(()=>select(id,push,true));
  selected=id;
  for(const [key,panel] of panels){panel.hidden=key!==id;buttons.get(key).setAttribute('aria-current',key===id?'page':'false');}
  if(push&&routing&&location.hash!=='#'+prefix+id)location.hash=prefix+id;
  onSelect(id);window.dispatchEvent(new Event('resize'));
 }
 const hash=()=>select(current());if(routing)window.addEventListener('hashchange',hash);
 select(current()||initial);
 return {select,panels,buttons,dispose(){window.removeEventListener('hashchange',hash)}};
}

 const main=document.querySelector('main'),$=id=>document.getElementById(id),workspace=$('workspace'),editor=workspace.querySelector('.editor'),details=workspace.querySelector('.details'),discover=$('discover');
 const intro=main.querySelector('.intro');intro.classList.add('screen-heading');
 const searchNodes=[$('search-form'),$('youtube-results'),$('youtube-preview'),discover],status=$('status'),error=$('error');intro.after(status,error);
 // One persistent song workspace: sourcing, waveform, cut/fades and metadata.
 workspace.classList.add('music-workspace');
 const saveActions=document.createElement('div');saveActions.className='music-save-actions';saveActions.append($('save'),$('save-only'));$('details-form').append(saveActions);
 const zoomTools=editor.querySelector('.wave-tools'),zoomDisclosure=document.createElement('details'),zoomSummary=document.createElement('summary');zoomDisclosure.className='music-zoom';zoomSummary.textContent='Zoom';zoomTools.before(zoomDisclosure);zoomDisclosure.append(zoomSummary,zoomTools);const zoomMedia=matchMedia('(min-width:701px)');zoomDisclosure.open=zoomMedia.matches;zoomMedia.addEventListener('change',()=>zoomDisclosure.open=zoomMedia.matches);
 const screens=createHubScreens(main,[
  {id:'search',label:'Search',nodes:searchNodes},
  {id:'edit',label:'Edit Song',nodes:[workspace]},
  {id:'saved',label:'Saved',nodes:[$('success')]},
 ],{navLabel:'Music screens',onSelect(id){
  main.dataset.musicScreen=id;
  if(id==='search')openDiscovery();
  $('page-title').textContent=({search:'Search',edit:'Edit Song',saved:'Song saved'})[id];
  if(id!=='search'&&selectedVideo)closeVideoPreview();
  if(id!=='edit'&&!audio.paused)stop();
 }});
 const fades=editor.querySelector('.fade-inputs').parentElement;
 const disclosure=document.createElement('details');disclosure.className='music-fades';
 const summary=document.createElement('summary');summary.textContent='Fades';disclosure.append(summary,fades);editor.querySelector('.edit-controls').append(disclosure);
 // Secondary controls remain inline disclosures, never another page.
 const suggested=$('suggested'), suggestionDisclosure=document.createElement('details');suggestionDisclosure.className='music-suggestion';
 const suggestionSummary=document.createElement('summary');suggestionSummary.textContent='Suggested cut';suggested.before(suggestionDisclosure);suggestionDisclosure.append(suggestionSummary,suggested);editor.querySelector('.edit-controls').insertBefore(suggestionDisclosure,disclosure);
 function sync(){
  const prepared=!workspace.hidden,saved=!$('success').hidden;
  main.classList.toggle('music-loaded',prepared);
  const edit=screens.buttons.get('edit'),done=screens.buttons.get('saved');
  edit.hidden=edit.disabled=!prepared;
  done.hidden=done.disabled=!saved;
  main.querySelector(':scope > .screen-nav').hidden=!prepared&&!saved;
  if (!prepared&&location.hash==='#edit') {
   if (!new URLSearchParams(location.search).has('job')) screens.select('search',true);
  }
 }
 const observer=new MutationObserver(sync);
 observer.observe(workspace,{attributes:true,attributeFilter:['hidden']});
 observer.observe($('success'),{attributes:true,attributeFilter:['hidden']});
 sync();

})();

});

window.HubFeatures.register("finances",function(document,window,fetch,location,history,setInterval,setTimeout,requestAnimationFrame,Finance,MutationObserver,ResizeObserver,IntersectionObserver){
/* One document, explicit page lifetimes, and revision-aware in-memory HTML. */
(() => {
 const tabs=[['/investments/','Investing'],['/','Spending'],['/connections/','Accounts']];
 const keyFor=path=>path.startsWith('/stocks/')?'/investments/':tabs.find(([p])=>p==='/'?path==='/':path.startsWith(p))?.[0];
 const nativeFetch=window.fetch.bind(window),cache=new Map(),states=new Map(),assets=new Map();
 let revision=null,current='',generation=0,scope=null,resetFields=false;
 const nav=document.querySelector('.app-tabs');if(!nav)return;
 // Normalize older cached shells: Stocks belongs inside Investing.
 for(const link of nav.querySelectorAll('a'))if(link.textContent.trim()==='Stocks')link.remove();
 document.querySelectorAll('body style,body link[rel=stylesheet]').forEach(node=>document.head.append(node));
 const host=document.createElement('div');host.id='app-content';
 const refreshSlot=document.createElement('div');refreshSlot.className='finance-refresh-slot';
 const refreshFeedback=document.createElement('div');refreshFeedback.className='finance-refresh-feedback';
 nav.classList.add('finance-tabs');
 const notice=document.createElement('p');notice.className='navigation-status';notice.setAttribute('role','status');
 // The initial response is a lightweight shell, not a second copy of the page.
 document.body.replaceChildren(nav,notice,refreshFeedback,host);
 function invalidate(){cache.clear();resetFields=true;for(const state of states.values())state.fields=[];}
 function acceptRevision(value){if(value&&revision&&value!==revision)invalidate();if(value)revision=value;}
 function lifetime(){
  const controller=new AbortController(),cleanups=[];
  return {signal:controller.signal,
   cleanup(fn){cleanups.push(fn)},
   listen(target,type,fn,options={}){target.addEventListener(type,fn,{...options,signal:controller.signal});},
   timeout(fn,ms){const id=setTimeout(fn,ms);cleanups.push(()=>clearTimeout(id));return id;},
   interval(fn,ms){const id=setInterval(fn,ms);cleanups.push(()=>clearInterval(id));return id;},
   async fetch(url,options={}){
    const response=await nativeFetch(url,{...options,signal:controller.signal});
    acceptRevision(response.headers.get('X-Data-Revision'));
    if(options.method&&options.method.toUpperCase()!=='GET'&&response.ok){invalidate();window.dispatchEvent(new CustomEvent('finance:data-changed'));}
    return response;
   },
   dispose(){controller.abort();cleanups.forEach(fn=>fn());}
  };
 }
 function saveState(){
  if(!current)return;
  if(states.size>12)states.delete(states.keys().next().value);
  states.set(current,{scroll:scrollY,panes:[...host.querySelectorAll('[data-finance-scroll]')].map(e=>({key:e.dataset.financeScroll,top:e.scrollTop,left:e.scrollLeft})),charts:[...host.querySelectorAll('.business-explorer')].map(e=>({selected:e.dataset.selected,pinned:e.dataset.pinned})),details:[...host.querySelectorAll('details')].map(d=>d.open),
   fields:(resetFields?[]:[...host.querySelectorAll('input:not([type=hidden]),select,textarea')].filter(e=>!e.closest('.section-picker'))).map(e=>({value:e.value,checked:e.checked}))});
 }
 function restoreState(state){
  if(!state)return;
  host.querySelectorAll('.business-explorer').forEach((e,i)=>{const c=state.charts?.[i];if(c){e.dataset.selected=c.selected;e.dataset.pinned=c.pinned}});
  host.querySelectorAll('details').forEach((d,i)=>{if(i<state.details.length)d.open=state.details[i]});
  [...host.querySelectorAll('input:not([type=hidden]),select,textarea')].filter(e=>!e.closest('.section-picker')).forEach((e,i)=>{const f=state.fields[i];if(f){e.value=f.value;e.checked=f.checked}});
 }
 function restoreLocalScroll(state){
  if(!state?.panes)return;
  for(const node of host.querySelectorAll('[data-finance-scroll]')){
   const saved=state.panes.find(p=>p.key===node.dataset.financeScroll);
   if(saved){node.scrollTop=saved.top;node.scrollLeft=saved.left;}
  }
 }
 function reveal(){
  let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}
  const target=document.getElementById(id);if(!target)return;
  let section=target.closest('details');while(section){section.open=true;section=section.parentElement?.closest('details')}
  target.scrollIntoView({block:'start'});
 }
 function loadScript(url){
  if(!assets.has(url))assets.set(url,new Promise((resolve,reject)=>{
   const tag=document.createElement('script'),timer=setTimeout(()=>{tag.remove();assets.delete(url);reject(Error('Connection service took too long to load. Try again.'))},15000);
   tag.src=url;tag.onload=()=>{clearTimeout(timer);resolve()};tag.onerror=()=>{clearTimeout(timer);assets.delete(url);tag.remove();reject(Error('Could not load the connection service. Try again.'))};document.head.append(tag);
  }));
  return assets.get(url);
 }
 async function scriptCode(script){
  if(!script.src)return script.textContent;
  const url=new URL(script.src,location.origin);
  if(url.origin!==location.origin){await loadScript(url.href);return '';}
  if(!assets.has(url.href))assets.set(url.href,nativeFetch(url.href).then(r=>{if(!r.ok)throw Error('Unable to load interface code');return r.text()}));
  return assets.get(url.href);
 }
 async function mount(html,url,id,{push=false}={}){
  const doc=new DOMParser().parseFromString(html,'text/html');
  const scripts=[...doc.querySelectorAll('script')].filter(s=>!s.type||s.type==='text/javascript');
  const code=window.HubFeatureContext?window.HubFeatureContext.pageScripts(html):await Promise.all(scripts.filter(s=>!s.src.includes('/static/tabs.js')).map(scriptCode));
  if(id!==generation)return;
  // Load incoming CSS without applying it to the still-visible current page.
  const styles=[];
  try{
   await Promise.all([...doc.querySelectorAll('style,link[rel=stylesheet]')].filter(style=>!(style.href&&/\/(controls|navigation|ui)\.css/.test(style.href))).map(style=>{
    const node=style.cloneNode(true);node.dataset.pageStyle='';node.media='not all';styles.push(node);
    if(node.tagName!=='LINK'){document.head.append(node);return Promise.resolve();}
    return new Promise((resolve,reject)=>{
     const timer=setTimeout(()=>reject(Error('Page styling took too long to load. Try again.')),15000);
     node.onload=()=>{clearTimeout(timer);resolve()};node.onerror=()=>{clearTimeout(timer);reject(Error('Could not load page styling. Try again.'))};document.head.append(node);
    });
   }));
  }catch(error){styles.forEach(node=>node.remove());throw error;}
  if(id!==generation){styles.forEach(node=>node.remove());return;}
  doc.querySelectorAll('script,style,link[rel=stylesheet],.app-tabs').forEach(e=>e.remove());
  let committed=false;
  const commit=()=>{
  if(id!==generation)return;committed=true;
  saveState();scope?.dispose();scope=lifetime();Finance.page=scope;
  document.querySelectorAll('[data-page-style]').forEach(node=>{if(!styles.includes(node))node.remove();});
  for(const node of styles)node.media='all';
  if(push)history.pushState({},'',url.pathname+url.search+url.hash);
  host.classList.remove('screen-host','finance-screen-host','spending-shell');
  document.title=doc.title;
  window.HubFinanceShell.mount(host,{refreshSlot,refreshFeedback,content:doc.body});
  current=url.pathname+url.search;
  host.querySelectorAll('details details').forEach(d=>d.open=d.hasAttribute('data-default-open'));
  restoreState(states.get(current));resetFields=false;
  for(const source of code){
   if(typeof source==='function'){source(document,window,Finance.page.fetch,location,history,Finance,window.setInterval,window.setTimeout,window.requestAnimationFrame,window.MutationObserver,window.ResizeObserver,window.IntersectionObserver);continue;}
   if(!source.trim())continue;
   const tag=document.createElement('script');
   tag.textContent='(() => { const fetch=window.Finance.page.fetch;\n'+source+'\n})();';
   host.append(tag);tag.remove();
  }
  for(const link of nav.querySelectorAll('a:not(.hub-return)')){
   if(new URL(link.href,location.origin).pathname===keyFor(url.pathname))link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  }
  setupFinanceScreens();
  requestAnimationFrame(()=>{if(id===generation)restoreLocalScroll(states.get(current));});
  notice.textContent='';host.removeAttribute('aria-busy');
  if(url.hash){reveal();window.dispatchEvent(new HashChangeEvent('hashchange'))}
  else scrollTo(0,states.get(current)?.scroll||0);
  window.HubScenes?.refresh();
  window.dispatchEvent(new CustomEvent('finance:page-ready'));
  };
  const changing=current&&current!==url.pathname+url.search;
  try{if(changing)await window.HubFamilyNavigation.swap(host,commit);else commit();}
  finally{if(!committed&&id!==generation)styles.forEach(node=>node.remove());}
 }
 async function open(path,{push=true,fresh=false,response=null}={}){
  const url=new URL(path,location.origin);if(url.origin!==location.origin){location.assign(url.href);return}
  const id=++generation;host.setAttribute('aria-busy','true');notice.dataset.state='loading';notice.textContent='Loading…';
  try{
   const key=url.pathname+url.search;
   let html;
   if(!fresh&&!response&&cache.has(key)){
    const stamp=await nativeFetch('/data-revision');
    const version=stamp.ok?(await stamp.json()).revision:null;
    if(id!==generation)return;
    acceptRevision(version);
    if(version)html=cache.get(key);
   }
   if(!html){
    const result=response||await nativeFetch(key);
    if(!result.ok)throw Error('Could not load this page. Please try again.');
    const version=result.headers.get('X-Data-Revision');
    if(id!==generation)return;
    acceptRevision(version);
    html=await result.text();
    if(id!==generation)return;
    if(version&&version===revision){
     cache.set(key,html);
     if(cache.size>12)cache.delete(cache.keys().next().value);
    }
   }
   await mount(html,url,id,{push});
  }catch(e){if(id===generation){notice.dataset.state='error';notice.textContent=e.message;host.removeAttribute('aria-busy');window.dispatchEvent(new CustomEvent('finance:page-error',{detail:e.message}))}}
 }
 Finance=window.Finance={page:null,open,invalidate,loadScript,reload(){invalidate();return open(location.href,{push:false,fresh:true})}};
 document.addEventListener('click',event=>{
  const a=event.target.closest('a');if(event.defaultPrevented||!a||event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.target||a.hasAttribute('download'))return;
  const url=new URL(a.href,location.href);if(url.origin!==location.origin||!keyFor(url.pathname))return;
  if(url.pathname+url.search===current&&url.hash)return;
  event.preventDefault();open(url.href);
 });
 document.addEventListener('submit',async event=>{
  if(event.defaultPrevented)return;
  const form=event.target;if(form.target)return;
  const url=new URL(form.action||location.href,location.href);if(url.origin!==location.origin)return;
  event.preventDefault();
  const data=new FormData(form);if(event.submitter?.name)data.append(event.submitter.name,event.submitter.value);
  if(form.method.toLowerCase()==='get'){url.search=new URLSearchParams(data);if(form.id==='spending-month-form')url.hash=location.hash;return open(url.href)}
  const button=event.submitter;if(button)button.disabled=true;
  try{
   const result=await scope.fetch(url.href,{method:'POST',body:data});
   if(!result.ok)throw Error((await result.text()).slice(0,150)||'Save failed');
   if(result.headers.get('Content-Type')?.includes('text/html'))await open(result.url,{response:result,fresh:true});
   else await Finance.reload();
  }catch(e){if(e.name!=='AbortError')notice.textContent='Could not save. '+e.message;}
  finally{if(button)button.disabled=false}
 });
 window.addEventListener('popstate',()=>open(location.href,{push:false}));
 window.addEventListener('hashchange',reveal);
 open(location.href,{push:false});
const oldInvestmentSections={
 'account-breakdown':'exposures',news:'investment-insights',
 recommendations:'investment-insights','portfolio-tools':'investment-insights',helper:'investment-insights',
};
function createHubScreens(root,entries,{prefix='',initial=entries[0].id,navLabel='Sections',onSelect=()=>{},routing=true}={}){
 const nav=document.createElement('nav');nav.className='screen-nav';nav.setAttribute('aria-label',navLabel);
 const stack=document.createElement('div');stack.className='screen-stack';root.classList.add('screen-host');
 const panels=new Map(),buttons=new Map();let selected=null;
 for(const entry of entries){
  const panel=document.createElement('section');panel.className='app-screen';panel.id='screen-'+prefix.replaceAll('/','-')+entry.id;panel.setAttribute('aria-label',entry.label);panel.tabIndex=0;
  for(const node of entry.nodes.filter(Boolean))panel.append(node);
  const button=document.createElement('button');button.type='button';button.textContent=entry.label;button.setAttribute('aria-controls',panel.id);
  button.onclick=()=>select(entry.id,true);nav.append(button);stack.append(panel);panels.set(entry.id,panel);buttons.set(entry.id,button);
 }
 nav.hidden=entries.length<2;root.append(stack,nav);
 function current(){const hash=location.hash.slice(1);let id=hash.startsWith(prefix)?hash.slice(prefix.length).split('/')[0]:null;if(location.pathname==='/'){if(['section-0','section-1','monthly-progress','spending-guide'].includes(id))id='spending-overview';if(id==='section-4')id='spending-excluded';}if(location.pathname.startsWith('/investments/')&&Object.hasOwn(oldInvestmentSections,id))id=oldInvestmentSections[id];return id;}
 function select(id,push=false,settled=false){
  const destination=entries.find(entry=>entry.id===id)?.path;if(destination)return Finance.open(destination);
  if(!panels.has(id)||buttons.get(id)?.disabled)id=[...buttons].find(([,b])=>!b.disabled&&!b.hidden)?.[0]||initial;
  if(!settled&&selected!==null&&selected!==id&&window.HubTransitionSwap)return window.HubTransitionSwap(()=>select(id,push,true));
  selected=id;
  for(const [key,panel] of panels){panel.hidden=key!==id;buttons.get(key).setAttribute('aria-current',key===id?'page':'false');}
  if(push&&routing&&location.hash!=='#'+prefix+id)location.hash=prefix+id;
  onSelect(id);window.dispatchEvent(new Event('resize'));
 }
 const hash=()=>select(current());if(routing)window.addEventListener('hashchange',hash);
 select(current()||initial);
 return {select,panels,buttons,dispose(){window.removeEventListener('hashchange',hash)}};
}
function setupFinanceScreens(){
 const root=host.querySelector(':scope > .finance-body');
 const children=[...root.children].filter(e=>!e.matches('script,style,link'));
 const groups=[],lead=[];let active=null;
 for(const child of children){
  const title=child.matches('details')?child.querySelector(':scope > summary'):child.matches('section,.card')?child.querySelector('h2,h3'):null;
  if(title){
   const label=(title.childNodes[0]?.textContent||title.textContent).trim();
   const shortLabels={overview:'Portfolio',exposures:'Allocation','investment-insights':'Insights',helper:'Questions','spending-overview':'Overview','spending-excluded':'Excluded','spending-patterns':'Patterns',transactions:'Payments','account-review':'Fixes',backups:'Backups'};
   active={id:child.id||title.id||'section-'+groups.length,label:shortLabels[child.id||title.id]||({'Spending guide':'Categories','Excluded this month':'Excluded','Spending institutions':'Spending','Investment institutions':'Investing'}[label])||label||'Details',nodes:[child]};groups.push(active);
  }else if(active)active.nodes.push(child);else lead.push(child);
 }
 if(!groups.length){groups.push({id:'overview',label:'Overview',nodes:lead});}else groups[0].nodes.unshift(...lead);
 // Investing subjects share one section row, even when a subject has its own data route.
 const stockRoute=location.pathname.startsWith('/stocks/');
 if(stockRoute){
  const stock=groups.find(g=>g.id==='stock-lookup');
  groups.splice(0,groups.length,...[['overview','Portfolio'],['exposures','Allocation'],['investment-insights','Insights']].map(([id,label])=>({id,label,nodes:[],path:'/investments/#screen/'+id})),stock);
 }else if(location.pathname.startsWith('/investments/'))groups.push({id:'stock-lookup',label:'Stocks',nodes:[],path:'/stocks/'});
 const screens=createHubScreens(root,groups,{prefix:'screen/',initial:stockRoute?'stock-lookup':groups[0].id,navLabel:'Finance sections',onSelect(id){const p=root.querySelector('#screen-screen-'+id);p?.querySelectorAll(':scope > details').forEach(d=>d.open=true)}});
 root.classList.add('finance-screen-host');
 for(const panel of screens.panels.values())for(const region of panel.querySelectorAll(':scope > details')){region.classList.add('finance-panel');region.setAttribute('aria-label',panel.getAttribute('aria-label'));}
 // Separate long stacked subjects into focused views without discarding their state.
 const topicRoutes=[];
 function subjectTabs(container,labels){
  if(!container)return;const panels=[...container.children];if(panels.length!==labels.length)return;
  const tabs=document.createElement('div');tabs.className='finance-subtabs';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Topics');
  const buttons=labels.map((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.className='hub-compact';b.id='topic-'+container.parentElement.id+'-'+i;b.setAttribute('role','tab');const panel=panels[i];panel.id ||= b.id+'-panel';panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);b.setAttribute('aria-controls',panel.id);b.addEventListener('click',()=>select(i));b.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;select(n);buttons[n].focus();}});tabs.append(b);return b;});
  function select(index){panels.forEach((p,i)=>{p.hidden=i!==index;if(p.tagName==='DETAILS'&&i===index)p.open=true;buttons[i].setAttribute('aria-selected',String(i===index));buttons[i].tabIndex=i===index?0:-1;});window.dispatchEvent(new Event('resize'));}
  container.before(tabs);container.classList.add('finance-topic-panels');
  topicRoutes.push(target=>{
   const index=panels.findIndex(panel=>panel.contains(target));
   if(index>=0)select(index);
  });
  select(0);
 }
 subjectTabs(root.querySelector('#exposures>.exposure-grid'),['Business areas','Asset types','Regions','By account']);
 subjectTabs(root.querySelector('#investment-insights>.investment-insights-topics'),['News','Actions','Explore','Questions']);
 subjectTabs(root.querySelector('#news>div'),['Headlines','Earnings & events']);
 subjectTabs(root.querySelector('#transactions>div'),['Reimbursements','Edit transactions','Category rules','Income']);
 subjectTabs(root.querySelector('#portfolio-tools>div'),['Fund overlap','Holdings','Allocation examples','Performance','Follow-up']);

 const nav=root.querySelector(':scope > .screen-nav');
 const label=document.createElement('label');label.className='section-picker';label.textContent='View';
 const select=document.createElement('select');select.setAttribute('aria-label','Finance section');
 for(const g of groups){const o=document.createElement('option');o.value=g.id;o.textContent=g.label;select.append(o)}
 label.append(select);nav.prepend(label);
 const originalSelect=screens.select;
 const update=()=>{const visible=[...screens.panels].find(([,p])=>!p.hidden);if(visible)select.value=visible[0]};
 select.onchange=()=>{screens.select(select.value,true);update()};
 function deepLink(){
  let id;
  try{id=decodeURIComponent(location.hash.slice(1))}catch{return}
  const legacy=id.startsWith('screen/')&&location.pathname.startsWith('/investments/')
   &&Object.hasOwn(oldInvestmentSections,id.slice(7));
  const target=(!id.startsWith('screen/')||legacy)?document.getElementById(legacy?id.slice(7):id):null;
  if(target){
   const group=groups.find(g=>screens.panels.get(g.id).contains(target));
   if(group){
    if(!legacy)originalSelect(group.id);
    for(const route of topicRoutes)route(target);
    if(!legacy)reveal();
   }
  }
  update();
 }
 Finance.page.listen(window,'hashchange',deepLink);Finance.page.cleanup(()=>screens.dispose());deepLink();
}
})();

});

window.HubFeatures.register("chat",function(document,window,fetch,location,history,setInterval,setTimeout,requestAnimationFrame,Finance,MutationObserver,ResizeObserver,IntersectionObserver){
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

});
