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
