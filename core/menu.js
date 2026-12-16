let token;
const viewOrigins={};


const $=id=>document.getElementById(id);
async function refresh(){try{const r=await fetch('/api/status');if(!r.ok)throw Error('Server unavailable');const s=await r.json();token=s.token;for(const view of hubViews)if(view.originKey&&s[view.originKey])viewOrigins[view.id]=new URL(s[view.originKey]).origin;$('connection').textContent='● Connected';$('hostname').textContent=s.hostname;$('details').textContent=`${(s.memoryTotal/2**30).toFixed(0)} GB memory · Up ${Math.floor(s.uptime/3600)} hours`;$('jobs').replaceChildren();if(!s.jobs.length){const p=document.createElement('p');p.className='empty';p.textContent='No runs yet. Start with a system check.';$('jobs').append(p);}for(const j of s.jobs){const d=document.createElement('details');d.className='job';const summary=document.createElement('summary');const name=document.createElement('span');name.textContent=`✓ ${j.name} · ${j.status}`;const time=document.createElement('time');time.textContent=new Date(j.startedAt).toLocaleString();summary.append(name,time);const pre=document.createElement('pre');pre.textContent=j.output;d.append(summary,pre);$('jobs').append(d);}}catch(e){$('connection').textContent='Offline';$('error').textContent='Cannot reach your Mac. Check its power and connection.';}}

$('run').onclick=async()=>{$('run').disabled=true;$('error').textContent='';try{const r=await fetch('/api/jobs/diagnostics',{method:'POST',headers:{'X-Hub-Token':token}});if(!r.ok)throw Error('Unable to run check. Refresh and try again.');await refresh();$('jobs').firstElementChild.open=true;if(['#computer','#computer/status'].includes(location.hash))location.hash='computer/activity';}catch(e){$('error').textContent=e.message;}finally{$('run').disabled=false;}};
$('refresh').onclick=refresh;refresh();setInterval(refresh,30000);

// Keep the home screen focused; initialize each tool when first opened.
const loadedViews=new Set();
function showView(){

 const aliases={chat:'codex',...Object.fromEntries(hubViews.flatMap(v=>(v.aliases||[]).map(a=>[a,'app'])))};
 const requested=location.hash.slice(1).split('/')[0]||'home';
 const view=aliases[requested]||(['home','codex','computer','style','app'].includes(requested)?requested:'home');

 for(const element of document.querySelectorAll('[data-view]'))element.hidden=element.dataset.view!==view&&!(element.dataset.view==='detail'&&view!=='home');
 document.body.classList.toggle('codex-view',view==='codex');
 document.body.dataset.activeView=view;
 document.title=`${{home:'Home',codex:'Codex',computer:'Computer',style:'Style',app:'Home Hub'}[view]} · Home Hub`;

 if(!loadedViews.has(view)&&view==='codex'){
  loadedViews.add(view);const script=document.createElement('script');script.src='/chat.js';
  script.onerror=()=>{loadedViews.delete(view);document.getElementById('chat-error').textContent='Unable to load this tool. Return home and try again.';};document.head.append(script);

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
 document.querySelectorAll('.preview-art > g').forEach((art,i)=>art.classList.toggle('selected-art',i===menuCards.indexOf(card)));
 const title=document.getElementById('preview-title'),links=document.getElementById('preview-links');
 const preview=document.querySelector('.menu-preview');if(preview&&preview.dataset.feature!==String(menuCards.indexOf(card))){preview.dataset.feature=menuCards.indexOf(card);preview.classList.remove('changing');void preview.offsetWidth;preview.classList.add('changing');}
 if(title&&links){title.textContent=card.querySelector('h2').textContent;

 const shortcuts=[[['Open Codex','#codex']],...hubViews.map(v=>v.shortcuts),[['Library','#style/library'],['Skills','#style/skills'],['Theme','#style/theme'],['Rules','#style/rules']]][menuCards.indexOf(card)]||[];
 links.replaceChildren(...shortcuts.map(([name,url])=>{const a=document.createElement('a');a.textContent=name;a.href=url;return a;}));}

 menuCards.forEach(item=>item.classList.toggle('is-selected',item===card));
 document.getElementById('menu-description').textContent=card.querySelector('p').textContent;
}
menuCards.forEach(card=>{card.addEventListener('pointerenter',()=>{selectMenu(card);if(document.activeElement?.classList.contains('feature-card'))card.focus({preventScroll:true});});card.addEventListener('focus',()=>selectMenu(card));});
selectMenu(menuCards[0]);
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
