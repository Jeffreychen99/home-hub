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
