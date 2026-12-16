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
